## Defaults to use

Smaller than most of the library, because the owner finds 52 px buttons and 30 px titles too big. The project's own system wins.

| Element | Default |
|---|---|
| Frame | 390 x 844; check at 360 and 430 wide |
| Status bar and home indicator | Keep 47 at the top and 34 at the bottom free on iOS |
| Side margin | 16, or 20 to 24 for calm screens with one question |
| Spacing | 4, 8, 12, 16, 24, 32, 48 |
| Screen title | 24 / 30, semibold |
| Leading figure | 32 to 48, tabular figures |
| Card or section title | 16 to 17 / 22 |
| Body | 15 / 22 |
| Secondary | 13 / 18 |
| Tab label, caption | 11 / 14, nothing smaller |
| Main button | 44 high, radius 12, label 15 |
| Small button | 36 high, radius 10 |
| Chip | 32 to 34 high |
| Segmented control | 40 high |
| Text field | 48 high |
| List row | 52 for one line, 64 for two |
| Icons | 24 in bars, 20 in rows |
| Cards | radius 16; inner radius is outer radius minus padding |
| Sheet | top radius 24, 16 to 24 padding |

On Android, use the system back gesture area, a top app bar and 48 dp tap areas, and follow Material behaviour for menus and dialogs.

## States

Draw these for every flow:

| State | How the good ones do it |
|---|---|
| First use, empty | One picture, what will appear here, one button: Mozi, Fuse, Zesty |
| Nothing found | Repeat the search term, say why, offer a next step: Mozi |
| Loading | Grey shapes in the real layout: Fresha, Food Advisor. A spinner only for short waits |
| Wrong input | Under the field, what to fix: Popcorn "Invalid code, try again." |
| Failed | What failed and a retry: Steps "We couldn't find route data", with "Retry" |
| Success | Short message that leaves by itself; a full screen only for real milestones |
| Not allowed | Pale row with the reason: Wise "Other countries are not supported" |
| Long content | Long titles, big numbers, many items |

## Check before showing

- One main action, within thumb reach; the purpose is clear at once
- Nothing important under a floating bar, the status bar or the home indicator; lists scroll clear of the bar
- With the keyboard open, the field and its button are both visible
- Long names, large numbers, zero items and larger text fit
- Tap areas 44 px or more; text contrast 4.5:1, also on photos
- No filler cards, no fact shown twice, no decoration without a job
