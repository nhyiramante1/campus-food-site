# Testing

Last run: 2026-09-22. Browser: Chromium (in-app browser pane) plus headless Microsoft Edge for
screenshots. Served locally with `python -m http.server 8336`.

## 1. Validators

| Check | Tool | Result |
|---|---|---|
| HTML | [W3C Nu HTML Checker](https://validator.w3.org/nu/) | **0 errors**, 5 info notes (see below) |
| CSS: all 10 stylesheets | [W3C CSS Validator](https://jigsaw.w3.org/css-validator/) (CSS3 + SVG profile) | **0 errors** in every file |

The 5 info notes say `role="list"` is unnecessary on `<ul>`/`<ol>`. It's kept on purpose:
Safari/VoiceOver stops announcing a list as a list once `list-style: none` is applied, and the
explicit role brings that back.

One CSS error turned up during testing and was fixed. The validator couldn't parse
`max(var(--gutter), (100% - var(--container-width)) / 2)`, so that layout was rebuilt as a
math-free breakout grid, and it was later removed along with the unused hero variant.

## 2. Responsive layout

No horizontal scroll at any width (`scrollWidth` ≤ viewport width).

| Grid | 375px | 768px | 1280px | 1600px |
|---|---|---|---|---|
| Hero (text + image) | 1 col | 2 cols | 2 cols | 2 cols |
| Problem cards | 1 | 2 | 4 | 4 |
| Quote cards | 1 | 2 | 3 | 3 |
| Our Asks (list + image) | 1 | 1 | 2 | 2 |
| Join (form + links) | 1 | 1 | 2 | 2 |
| Footer | 1 | 3 | 3 | 3 |

- Container caps at 72rem (1152px) and stays centred on wide screens.
- Under 40rem the nav moves to a second header row. The brand and theme toggle don't overlap.

## 3. Interaction checklist

| # | Test | Expected | Result |
|---|---|---|---|
| 1 | Click each nav link | Section heading lands below the sticky header | Pass (all 4) |
| 2 | Tab from the top of the page | Skip link → brand → 4 nav links → theme toggle → hero buttons | Pass |
| 3 | Keyboard focus | Visible 2px green outline on every focusable element | Pass |
| 4 | Skip link | Hidden until focused, jumps to `<main>` | Pass |
| 5 | Theme toggle click | `data-theme` flips, `aria-pressed` updates, choice saved | Pass |
| 6 | Reload after choosing dark | Page loads dark with no flash of light theme | Pass |
| 7 | First visit, OS in dark mode | Page follows the system theme | Pass |
| 8 | `localStorage` blocked (throws) | Theme still applies and toggles, no console errors | Pass |
| 9 | Submit the empty form | Browser blocks it: email is required | Pass |
| 10 | Submit with `not-an-email` | Browser blocks it: invalid email | Pass |
| 11 | Valid submit | Thanks message appears, form clears, page doesn't reload | Pass |
| 12 | Name containing `<b>` markup | Shown as plain text, not rendered as HTML | Pass |
| 13 | Dark theme, every section | All text readable, cards use dark tones | Pass |
| 14 | Console / network | No errors, no 404s | Pass |
| 15 | External links | All 4 Calvin URLs return HTTP 200 | Pass |

## 4. Not tested

- Real Safari and Firefox (only Chromium-based browsers were available).
- Screen-reader walkthrough.
- Lighthouse: run it from Chrome DevTools → Lighthouse → Accessibility and record the score here.
