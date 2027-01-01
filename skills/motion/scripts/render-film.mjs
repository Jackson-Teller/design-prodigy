// Renders a page that defines window.seek(seconds) to a contact sheet, GIF or MP4.
// Usage: node render-film.mjs film.html --out out --sheet --gif --mp4
import { spawn, spawnSync } from "node:child_process"
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs"
import { createRequire } from "node:module"
import { tmpdir } from "node:os"
import { join, resolve } from "node:path"
import { pathToFileURL } from "node:url"
import { parseArgs } from "node:util"
import { inflateSync } from "node:zlib"

const text = { type: "string" }, flag = { type: "boolean" }
const { values: o, positionals } = parseArgs({
  allowPositionals: true,
  options: { out: text, fps: text, seconds: text, width: text, height: text, scale: text, times: text, chrome: text, ffmpeg: text, sheet: flag, gif: flag, mp4: flag, reduced: flag },
})
const fail = (message) => { throw new Error(message) }
const number = (name, fallback) => {
  const n = Number(o[name] ?? fallback)
  return n > 0 ? n : fail(`--${name} must be a number above 0`)
}

let chrome, profile, socket
try {
  const page = positionals[0] ?? fail("Give the HTML file to render")
  const url = /^https?:/.test(page) ? new URL(page) : pathToFileURL(existsSync(page) ? resolve(page) : fail(`Not found: ${page}`))
  url.searchParams.set("render", "1")
  const out = resolve(o.out ?? "out")
  const fps = number("fps", 20), width = number("width", 960), height = number("height", 540), scale = number("scale", 1)
  if (!o.gif && !o.mp4) o.sheet = true

  // Find what is missing before spending time on frames.
  let gifenc
  if (o.gif) {
    try { gifenc = createRequire(join(process.cwd(), "x.js"))("gifenc") } catch { fail("Run `npm i gifenc` in this folder first") }
  }
  const ffmpeg = o.ffmpeg ?? "ffmpeg"
  if (o.mp4 && spawnSync(ffmpeg, ["-version"]).status !== 0) fail("ffmpeg not found. Install it or pass --ffmpeg <path>")
  const env = process.env
  const browser = [
    o.chrome, env.CHROME_PATH,
    ...[env.PROGRAMFILES, env["PROGRAMFILES(X86)"], env.LOCALAPPDATA].filter(Boolean).flatMap((d) => [join(d, "Google/Chrome/Application/chrome.exe"), join(d, "Microsoft/Edge/Application/msedge.exe")]),
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser",
  ].find((p) => p && existsSync(p)) ?? fail("Chrome not found. Pass --chrome <path>")

  profile = mkdtempSync(join(tmpdir(), "render-film-"))
  chrome = spawn(browser, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--hide-scrollbars", "--mute-audio", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] })
  const endpoint = await new Promise((done, reject) => {
    let log = ""
    chrome.stderr.on("data", (d) => { log += d; const m = log.match(/ws:\/\/\S+/); if (m) done(m[0]) })
    chrome.on("error", reject)
    chrome.on("exit", () => reject(new Error(`Chrome closed early: ${log.slice(-300)}`)))
    setTimeout(() => reject(new Error("Chrome did not start in 20 s")), 20000).unref()
  })
  const targets = await (await fetch(`http://${new URL(endpoint).host}/json/list`)).json()
  socket = new WebSocket(targets.find((t) => t.type === "page").webSocketDebuggerUrl)
  await new Promise((done, reject) => { socket.onopen = done; socket.onerror = () => reject(new Error("Could not connect to Chrome")) })
  let id = 0
  const waiting = new Map(), problems = []
  socket.onclose = () => { for (const w of waiting.values()) w.reject(new Error("Chrome closed")) }
  socket.onmessage = ({ data }) => {
    const m = JSON.parse(data)
    if (m.method === "Runtime.exceptionThrown") problems.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text)
    const w = waiting.get(m.id)
    if (!w) return
    waiting.delete(m.id)
    m.error ? w.reject(new Error(m.error.message)) : w.resolve(m.result)
  }
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const call = ++id
    const timer = setTimeout(() => { waiting.delete(call); reject(new Error([`Chrome did not answer ${method} in 30 s`, ...problems].join("\n"))) }, 30000)
    const end = (finish) => (value) => { clearTimeout(timer); finish(value) }
    waiting.set(call, { resolve: end(resolve), reject: end(reject) })
    socket.send(JSON.stringify({ id: call, method, params }))
  })
  const run = async (expression) => {
    const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })
    if (r.exceptionDetails) fail(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text)
    return r.result.value
  }
  const until = async (expression, message) => {
    const end = Date.now() + 15000
    while (!(await run(expression))) {
      if (Date.now() > end) fail([message, ...problems].join("\n"))
      await new Promise((r) => setTimeout(r, 50))
    }
  }
  const size = (w, h, s) => send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: s, mobile: false })
  const shoot = async () => Buffer.from((await send("Page.captureScreenshot", { format: "png" })).data, "base64")

  await send("Page.enable")
  await send("Runtime.enable")
  await size(width, height, scale)
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: o.reduced ? "reduce" : "no-preference" }] })
  const opened = await send("Page.navigate", { url: url.href })
  if (opened.errorText) fail(`Could not open ${url.href}: ${opened.errorText}`)
  await until(`location.href !== "about:blank" && document.readyState === "complete" && typeof window.seek === "function"`, "The page must define window.seek(seconds)")
  await run("document.fonts.ready.then(() => true)")
  const seconds = number("seconds", (await run("Number(window.duration) || 0")) || 5)
  // Only real promises are awaited: an anime.js timeline also has then(), which waits for playback to end.
  const frame = async (t) => { await run(`(() => { const r = window.seek(${t}); return r instanceof Promise ? r.then(() => true) : true })()`); return shoot() }
  mkdirSync(out, { recursive: true })
  const made = []

  const total = Math.max(1, Math.round(seconds * fps))
  if (o.gif || o.mp4) {
    const frames = mkdtempSync(join(profile, "frames-"))
    const names = []
    for (let i = 0; i < total; i++) {
      names.push(join(frames, `${String(i).padStart(5, "0")}.png`))
      writeFileSync(names[i], await frame(i / fps))
    }
    if (o.gif) {
      const { GIFEncoder, quantize, applyPalette } = gifenc
      // One palette for the whole film, from frames spread across it, so colours do not flicker.
      const picks = [...new Set(Array.from({ length: 12 }, (_, i) => Math.floor((i * total) / 12)))]
      const sample = Buffer.concat(picks.map((i) => decode(readFileSync(names[i])).data))
      const palette = quantize(sample, 256)
      const gif = GIFEncoder()
      for (const [i, name] of names.entries()) {
        const { data, width: w, height: h } = decode(readFileSync(name))
        // GIF time is in 10 ms steps: round against the running total, so the length stays right.
        const delay = (Math.round(((i + 1) * 100) / fps) - Math.round((i * 100) / fps)) * 10
        gif.writeFrame(applyPalette(data, palette), w, h, { palette: i ? undefined : palette, delay, repeat: 0 })
      }
      gif.finish()
      writeFileSync(join(out, "film.gif"), gif.bytes())
      made.push("film.gif")
    }
    if (o.mp4) {
      const r = spawnSync(ffmpeg, ["-y", "-loglevel", "error", "-framerate", String(fps), "-i", join(frames, "%05d.png"), "-vf", "pad=ceil(iw/2)*2:ceil(ih/2)*2", "-c:v", "libx264", "-crf", "18", "-pix_fmt", "yuv420p", "-movflags", "+faststart", join(out, "film.mp4")], { encoding: "utf8" })
      if (r.status !== 0) fail(`ffmpeg: ${r.stderr}`)
      made.push("film.mp4")
    }
  }

  if (o.sheet) {
    const times = o.times ? o.times.split(",").map(Number) : Array.from({ length: 12 }, (_, i) => (i * seconds) / 11)
    if (times.some(Number.isNaN)) fail("--times must look like 0,1.5,3")
    const cells = []
    for (const t of times) cells.push(`<figure><img src="data:image/png;base64,${(await frame(t)).toString("base64")}"><figcaption>${t.toFixed(2)} s</figcaption></figure>`)
    const columns = Math.min(width > height ? 3 : 6, cells.length), cell = width > height ? 480 : 240
    const rows = Math.ceil(cells.length / columns)
    await size(columns * (cell + 8) + 8, rows * (Math.ceil((cell * height) / width) + 32) + 8, 1)
    await send("Page.navigate", { url: "about:blank" })
    await until(`location.href === "about:blank" && document.readyState === "complete"`, "Could not draw the sheet")
    const html = `<style>body{margin:8px;background:#777;display:grid;grid-template-columns:repeat(${columns},${cell}px);gap:8px;font:14px sans-serif;color:#fff}figure{margin:0}img{width:100%;display:block}figcaption{height:24px;line-height:24px}</style>${cells.join("")}`
    await run(`document.body.innerHTML = ${JSON.stringify(html)}; Promise.all([...document.images].map((i) => i.decode())).then(() => true)`)
    writeFileSync(join(out, "sheet.png"), await shoot())
    made.push("sheet.png")
  }

  if (problems.length) console.error(`Errors in the page:\n${problems.join("\n")}`)
  console.log(`${seconds} s at ${fps} fps`)
  for (const name of made) console.log(`${join(out, name)}  ${Math.ceil(statSync(join(out, name)).size / 1024)} KB`)
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
} finally {
  socket?.close()
  if (chrome && chrome.exitCode === null) {
    const closed = new Promise((r) => chrome.once("exit", r))
    chrome.kill()
    await closed
  }
  // Windows may hold the profile for a moment after Chrome closes.
  if (profile) try { rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }) } catch {}
}

// Chrome screenshots are 8-bit RGB or RGBA without interlacing, so this covers them.
function decode(png) {
  const width = png.readUInt32BE(16), height = png.readUInt32BE(20), channels = png[25] === 6 ? 4 : 3
  const parts = []
  for (let p = 8; p < png.length; ) {
    const length = png.readUInt32BE(p)
    if (png.toString("latin1", p + 4, p + 8) === "IDAT") parts.push(png.subarray(p + 8, p + 8 + length))
    p += length + 12
  }
  const raw = inflateSync(Buffer.concat(parts)), stride = width * channels
  const data = Buffer.alloc(width * height * 4, 255)
  let before = Buffer.alloc(stride)
  for (let y = 0; y < height; y++) {
    const start = y * (stride + 1), filter = raw[start], row = raw.subarray(start + 1, start + 1 + stride)
    for (let x = 0; x < stride; x++) {
      const a = x >= channels ? row[x - channels] : 0, b = before[x], c = x >= channels ? before[x - channels] : 0
      if (filter === 1) row[x] += a
      else if (filter === 2) row[x] += b
      else if (filter === 3) row[x] += (a + b) >> 1
      else if (filter === 4) {
        const pa = Math.abs(b - c), pb = Math.abs(a - c), pc = Math.abs(a + b - 2 * c)
        row[x] += pa <= pb && pa <= pc ? a : pb <= pc ? b : c
      }
    }
    for (let x = 0; x < width; x++) for (let k = 0; k < channels; k++) data[(y * width + x) * 4 + k] = row[x * channels + k]
    before = row
  }
  return { data, width, height }
}
