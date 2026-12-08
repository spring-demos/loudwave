# Loudwave

Loudwave is a music distribution and analytics app. Artists deliver releases to streaming platforms and read streams, completion, saves, followers, countries, and playlist placements from one dark workspace.

The interface is built only from the design system in `src/design-system`. Pages do not invent their own controls. `npm run lint` fails on any HTML element, `className`, inline style or style sheet in the running app (`src/app`, `src/prototype`).

## Run

```bash
npm install
npm run dev
```

The app serves at [http://127.0.0.1:43123](http://127.0.0.1:43123).

```bash
npm run storybook
```

Storybook serves at [http://127.0.0.1:6007](http://127.0.0.1:6007). Pushes to `main` publish it at [https://spring-demos.github.io/loudwave/](https://spring-demos.github.io/loudwave/).

```bash
npm run typecheck
npm run lint
npm run build
```

## Routes

| Path | Screen |
| --- | --- |
| `/` | Music distribution analytics |
| `/insights` | Insights & growth |
| `/studio` | Release studio |
| `/library` | Music folder |
| `/inbox` | Message center |
| `/track/:trackId` | Track |

Dashboard section visibility, the chart range, inbox read and archive state, studio drafts, and sidebar groups are stored in `localStorage`.

## Atomic structure

```
src/design-system/
  tokens/        foundations, CSS variables and typed exports
  sub-atoms/     non-interactive pieces
  atoms/         buttons, fields, checkbox, badge, cover, logo
  molecules/     metric, search, nav, menu, tabs, rows
  organisms/     sidebar, chart, tables, cards, popover, modal
  templates/     app shell and screen layouts
src/pages/       route entries that pass data into templates
```

Each layer has an `index.ts` barrel. Storybook is grouped as Tokens, Sub-atoms, Atoms, Molecules, Organisms, Templates, and Pages.

Tokens have two layers:

- Dark theme, taken from the prototype: screen `#0b0d12`, grey `#212224`, border `#30343b`, text `#fff` / `#c7cddb`, success `#28bf45`, danger `#ff7666`, icon secondary `#dfe2ed`. The full sheet is `src/styles/tokens.css`, with the base styles in `src/styles/global.css`.
- Semantic names: `bg`, `surface`, `border`, `text`, `textSecondary`, `deltaPositive`, `deltaNegative`, `flag`.

Spacing is a 4px grid. Buttons are 32px (28px small) with an 8px radius. Icon buttons are 32×32. Fields are 36px. Checkboxes are 16px. The workspace mark is a 44px tile. Motion uses `cubic-bezier(0.23, 1, 0.32, 1)` and collapses under `prefers-reduced-motion`.

Icons are Hugeicons stroke-rounded at stroke width 1.5, drawn through the `Icon` sub-atom. Type is Inter 400, 500, and 700. Headings are medium 500. Big numbers use `-0.025em` tracking. Surfaces use borders, not drop shadows.

## Add a component

1. Pick the lowest layer that fits. A control with no nested parts is an atom. A small composition of atoms is a molecule.
2. Add `Name.tsx` and `Name.module.css` in that layer. Style only with the CSS variables in `src/styles/tokens.css`.
3. Export it from the layer `index.ts`.
4. Add `Name.stories.tsx` with the variants and states (default, disabled, empty, error where they exist). Set `title` to `Atoms/Name`, `Molecules/Name`, and so on.
5. Use the component from the next layer up. Do not restyle it in a page.

## Product behavior

- The sidebar marks the current screen, including Analytics and Library sub-items.
- Edit dashboard toggles sections in place. The header stays put, and the choice is saved. Save rate starts off. Reset layout restores that default.
- The streams chart relabels its axes, peak, and hover tooltip when the range changes.
- Studio can save a draft and deliver it. Inbox can archive a note. Both persist locally.

## Icons and licenses

UI icons are the free stroke-rounded set from [Hugeicons](https://hugeicons.com), package `@hugeicons/core-free-icons` (with `@hugeicons/react`). Stroke width is 1.5. That package is MIT licensed:

```
MIT License

Copyright (c) 2025 Hugeicons

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

Nothing in this repo imports `@hugeicons-pro` or a Pro-only style (solid, duotone, bulk, twotone, sharp). Each name below was checked against `@hugeicons/core-free-icons@4.4.0`.

### Product UI (`Ic` in `src/prototype/ui.tsx`)

| Use | Free icon | Source |
| --- | --- | --- |
| Search | `Search01Icon` | `@hugeicons/core-free-icons` |
| Chevron down (nav, sort, menus) | `ArrowDown01Icon` | `@hugeicons/core-free-icons` |
| Chevron up (sort) | `ArrowUp01Icon` | `@hugeicons/core-free-icons` |
| Breadcrumb home | `Home01Icon` | `@hugeicons/core-free-icons` |
| Breadcrumb separator and search page results | `ArrowRight01Icon` | `@hugeicons/core-free-icons` |
| Studio home | `Home01Icon` | `@hugeicons/core-free-icons` |
| Analytics hub | `AnalyticsUpIcon` | `@hugeicons/core-free-icons` |
| Music folder | `Folder01Icon` | `@hugeicons/core-free-icons` |
| Sort and account menu | `ArrowUpDownIcon` | `@hugeicons/core-free-icons` |
| Plus / close | `PlusSignIcon` | `@hugeicons/core-free-icons` |
| Check and dashboard checkbox | `Tick02Icon` | `@hugeicons/core-free-icons` |
| Calendar | `Calendar03Icon` | `@hugeicons/core-free-icons` |
| Duration | `Clock01Icon` | `@hugeicons/core-free-icons` |
| Streams (eye) | `ViewIcon` | `@hugeicons/core-free-icons` |
| Remind | `Calendar03Icon` | `@hugeicons/core-free-icons` |
| Add contact | `UserAdd01Icon` | `@hugeicons/core-free-icons` |
| Archive | `Delete02Icon` | `@hugeicons/core-free-icons` |
| Star | `StarIcon` | `@hugeicons/core-free-icons` |
| More | `MoreHorizontalIcon` | `@hugeicons/core-free-icons` |
| Quick action up / down | `ThumbsUpIcon` / `ThumbsDownIcon` | `@hugeicons/core-free-icons` |
| Reply | `MailReply01Icon` | `@hugeicons/core-free-icons` |
| Bold / italic / align / list | `TextBoldIcon`, `TextItalicIcon`, `TextAlignLeftIcon`, `LeftToRightListBulletIcon` | `@hugeicons/core-free-icons` |
| Attach / image / emoji | `Attachment01Icon`, `Image01Icon`, `SmileIcon` | `@hugeicons/core-free-icons` |
| Play / pause | `PlayIcon` / `PauseIcon` | `@hugeicons/core-free-icons` |
| "Other" followers note | `MusicNote01Icon` | `@hugeicons/core-free-icons` |

The design-system `Icon` sub-atom also renders `@hugeicons/react` at stroke 1.5. Stories and unused screen templates import only names that exist in the free package: `Search01Icon`, `Analytics01Icon`, `Cancel01Icon`, `Menu01Icon`, `Upload01Icon`, `ArrowLeft01Icon`, `ArrowUp01Icon`, `ArrowDown01Icon`, `CommandIcon`. `PlatformLogo` also imports `SpotifyIcon`, `AppleIcon`, `YoutubeIcon`, and `AmazonIcon` from that same free package. Those four are brand drawings shipped inside the MIT set. The live product does not use them: its tiles and avatars use `PlatformLogo tone="brand"`, which shows the trademark files below.

### Trademark brand marks (kept as-is, not Hugeicons)

| Asset | Where |
| --- | --- |
| `public/icons/spotify-icon.svg` | Follower and playlist tiles, inbox avatars |
| `public/icons/spotify.svg` | Unused alternate Spotify mark, kept with the brand files |
| `public/media/appleMusic.png` | Apple Music tiles and inbox |
| `public/icons/youtube-music.svg` | Follower and playlist tiles |

### Not icon-library art

| Asset | What it is |
| --- | --- |
| `public/favicon.svg` and the sidebar `lw-mark` | Loudwave wordmark (five bars) |
| `public/icons/banner-lines.svg` | Decorative banner illustration |
| Online status | A CSS circle, not an SVG |
| Flag stripes and `flagUS.webp` / `flagUK.webp` | Country flags |
| Album covers and heroes in `public/media` | Photography |
