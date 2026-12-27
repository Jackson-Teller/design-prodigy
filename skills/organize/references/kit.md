# The Organize kit

File key `ZtqIIQLalTKFem6oegpNkA`, page "Components". Read from the file on 2026-12-28.

Import with `figma.importComponentSetByKeyAsync(key)` for sets and `figma.importComponentByKeyAsync(key)` for single components. The Figma account in use must have access to the library. If an import fails, say so, and offer to continue once access is fixed; do not draw look-alikes.

| Component | Type | Key | Variants |
|---|---|---|---|
| Design Section Header | set | `ba74e5689ab858988fa332f491eeb6db787a6e8f` | Status, Size (Large, Medium, Small), Theme |
| Title | set | `c7e8843f862651796d0f1d72142f05b6b848765d` | Level (Primary, Secondary, Tertiary), Theme |
| Status Bar | set | `3e65f2d815c2ba75007dab455c2b77ab438f740c` | Status, Theme |
| Status | set | `afb1adbc519a8ef4ffcc4d63c5ea31943fba0321` | Status |
| Sticky Note | set | `4f96b62994e4e8b27bf7e0306af62bb77196a56f` | Type (Note, Idea, Question, Decision, Reference, To-do), Size, Theme |
| Designer | single | `105a3a337c425406e0200457c274ead3e8103be1` | |
| Documentation | single, 1080x1440 | `a98cd0f0a126d3218dee010a7df5c3d63972624b` | |
| Color Component | single, 216x308 | `b61808d376ffecab723f65bafda57c6c39d30bf4` | |
| Cover | set, 1920x1080 | `02fcdf1a135d5f5e2d58879c51afc086bc8d4f5a` | Not published on that date |
| Readme | single, 1920x1080 | `161ac67fa7999b4e42fc9e372c66f0f156d1578f` | Not published on that date |

Status is one of: Idea, Exploring, In Progress, Paused, Done, Shipped. Theme is Light or Dark.

## Text properties

Names end in an ID that can change when the kit is edited. Find the property by the part before `#` on the instance's `componentProperties`, not by the full string.

- **Design Section Header**: set on nested instances. "title" has `Title`; "status bar" has `Version`, `Date`, `Show designer`, `Collaborator`.
- **Title**: `Title`
- **Status Bar**: `Version`, `Date`, `Show designer`, `Collaborator`
- **Sticky Note**: `Title`, `Paragraph`, `Date`, `Signed by`, `Initials`; on/off: `Show header`, `Show title`, `Show paragraph`, `Show signature`, `Show photo`
- **Designer**: `Name`, `Initials`, `Show photo`
- **Documentation**: `Project`, `Page title`, `Heading 1` to `Heading 3`, `Text 1` to `Text 3`
- **Color Component**: `Color Name`, `Color Code`; recolour its layer "Rectangle 1"
- **Cover**: `Project name`, `Description`, `Type`, `Version`, `Timeline`, `Project logo`, `Collaborator`
- **Readme**: `What it is`, `Why I am making it`, `Who it is for`, `Done when`, `Timeline`, `Design`, `Build`, `Type`, `Hosting`, `Live site`, `Repository`, `Case study`, `Name`, `Role`

```js
const prop = (inst, name) => Object.keys(inst.componentProperties).find(k => k.split('#')[0] === name);
const title = header.findOne(n => n.type === 'INSTANCE' && n.name === 'title');
title.setProperties({ [prop(title, 'Title')]: 'Wireframes' });
```

## Known problems

- **Cover and Readme**: try the import first. If it fails, tell the user to publish them from the kit file, or build a plain frame with the same layout and say that is what it is.
- **Width**: headers and titles are 12000 px wide. Resize each one to the width of its content.
- **Indent**: title text sits inside a 192 px side padding. Set a Title's left and right padding to 0 when it must line up with content in a panel.
- **Theme**: use Theme=Light on a light canvas; it draws dark bars with white text. A single Status or Designer on a white surface needs the kit's Dark mode set on that instance.
- **Fonts**: some fonts cannot be loaded over the connection. Moving frames works; editing their text does not.
- **Thumbnail**: it cannot be set from here. Ask the user to right-click the cover and choose "Set as thumbnail".
