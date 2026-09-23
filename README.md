# Knights Deserve Better

Nhyira Mante

## What AI did you use?

Claude Code (the Code tab in the Claude desktop app). I used Claude Sonnet 5 for the first
conversation about the SLOs and the site's content, then switched to Claude Opus 5.5 for planning
and building. Claude Code's plan mode was used to agree on a plan before any code was written.

## How did it do?

Mostly well. It treated the SLOs as acceptance criteria and mapped each one to something a
grader can check. It read my personal site's stylesheet to match my aesthetic, and it asked me
about taste decisions instead of guessing. For the hero it built both layouts so I could compare
screenshots before choosing. It also validated the HTML and CSS, tested edge cases (invalid email,
blocked `localStorage`, markup typed into the form), and documented the results in `TESTING.md`.

It wasn't perfect:

- It left an invalid attribute on the form tag and had to remove it.
- It first launched the wrong dev server, another project's config.
- It hit a CSS validator error it had to rework.
- Early mobile screenshots were misleading because headless Edge has a minimum window width, so
  it had to re-check them another way.
- The placeholder illustrations it drew are simple, and it couldn't test in Safari, Firefox, or
  with a screen reader.

It caught and fixed its own mistakes, but its work still needed checking.

## When you studied the HTML, CSS, and JavaScript, what did you learn?

### Design tokens and `:root`

When I went back through the code for this project, one of the first things I started to
understand better was how the CSS was actually organized. In `tokens.css`, I saw `:root` with a
lot of values such as `--font-sans`, `--text-lg`, `--space-6`, and the different radius and color
values. At first I knew that these were being used across the site, but I did not completely
understand the syntax. I learned that the double hyphen means that I am defining a CSS custom
property, or variable. For example, instead of writing `2rem` in several different places, I can
define that value once as something like `--space-6` and then use `var(--space-6)` anywhere I need
it. This helped me understand why the code has a consistent spacing and typography system instead
of just having random numbers throughout the stylesheets.

I also learned what `:root` is doing. It is a pseudo-class that targets the root element of the
document, and in my project I am using it mainly as a place to define global design tokens. I also
noticed that the font variable contains several fonts separated by commas. I learned that this is
a fallback stack: the browser tries the first font, and if that is unavailable, it moves through
the others. That made the purpose of something like `--font-sans` much clearer to me, because
elsewhere in the CSS I only need to reference the variable instead of rewriting the whole font
stack.

### The dark theme and attribute selectors

The dark theme helped me understand selectors better as well. I saw a selector like
`:root[data-theme="dark"]`. I originally thought of this as another pseudo-class, but I learned
that it is actually `:root` combined with an attribute selector. It means that those styles apply
when the root element has `data-theme="dark"`. I also noticed that I did not redefine everything
for dark mode. Things such as spacing, typography, and shape stay the same, while mostly the color
variables are overridden. That showed me that the theme can change without duplicating the entire
design system.

### Modular CSS files and the cascade

Looking through the separate CSS files also helped me understand modularization. Instead of having
one very large stylesheet, I have files such as `base.css`, `tokens.css`, `cards.css`, `form.css`,
`header.css`, `hero.css`, `layout.css`, `footer.css`, `asks.css`, and `voices.css`. I now
understand this as separating CSS by responsibility. `tokens.css` contains the shared design
values, `base.css` contains broad defaults, and the component files contain the styles for
particular parts of the page. This is how my project demonstrates Q2. It also made more sense to
me why good class naming is important, because the browser does not really care which file a class
came from. It loads all the linked stylesheets and matches all applicable selectors. If the same
class is styled in multiple files, the cascade, specificity, and stylesheet order determine which
conflicting rules win. That made me see why it is better to keep component styles focused instead
of constantly overriding the same class in different files.

### Classes, pseudo-classes, and descendant selectors

I also understood the difference between a normal class and a pseudo-class more clearly. A class
such as `.problem-card` is a name that I explicitly assign to an HTML element. Something like
`.problem-card:hover` uses the `:hover` pseudo-class to describe a state of that element, in this
case when the pointer is over the card. I also saw selectors such as `.problem-card p`, which
target paragraph elements inside the problem card. Before reviewing this, I could recognize some
of these patterns, but I understand much better now what each selector is actually asking the
browser to find.

### Grid vs. Flexbox (C4)

For C4, the biggest thing I noticed was the difference between when I used Grid and when I used
Flexbox. For example, `.problem-grid` uses `display: grid`, while the individual `.problem-card`
uses `display: flex`. I understand the reasoning better now: Grid works well for arranging the
larger two-dimensional layout, while Flexbox works well for arranging content in one direction
inside a component. In the problem grid I also saw:

```css
grid-template-columns: repeat(auto-fit, minmax(min(16rem, 100%), 1fr));
```

I already understood that `repeat()` avoids manually writing something such as `1fr 1fr 1fr`, but
I learned more about what the rest is doing. `auto-fit` lets the browser create as many columns as
can fit in the available space. `minmax()` gives each column a minimum and maximum size, and `1fr`
means one fraction of the available space. Together, this allows the cards to reflow naturally as
the screen changes instead of requiring a separate media query for every possible screen width.

### Media queries and units (C2)

Media queries were another area that became clearer to me. In `form.css`, I saw something like
`@media (min-width: 56rem)`. I learned that this does not connect to a special HTML element. The
browser automatically checks the viewport width, and the rules inside that media query only apply
when the viewport is at least `56rem` wide. Inside it, I saw a `.join` rule using
`grid-template-columns: 1.4fr 1fr`. I now understand that this creates two columns, with the first
receiving 1.4 fractions of the available space and the second receiving one fraction. This also
helped me understand C2 better because units such as `rem`, percentages, `fr`, and other relative
measurements are being chosen for a reason rather than everything being fixed in pixels.

### Semantic HTML (H2)

Reviewing the HTML helped me see semantic HTML more clearly as well. I noticed that the document is
not just made from generic `div` elements. I used elements such as `header`, `main`, `section`,
`form`, headings, paragraphs, and an ordered list for the five changes being requested. Each item
in that ordered list contains its own heading and explanatory paragraph. I also used more specific
semantic elements in places such as quotes and form structure. This helped me understand H2 as more
than simply making the page look correct. The HTML should also communicate what the content
actually represents. A browser, accessibility technology, or another developer should be able to
understand that something is the main content, a section, a form, a list, a heading, or a quote
instead of having to infer everything from class names.

### How HTML and CSS connect

Another thing I understood better was how the HTML and CSS connect. When I write something such as
`class="join"` in the HTML, the browser can match that to `.join` in any stylesheet that has been
linked in the `<head>`. The HTML does not tell the browser which individual CSS file to search. All
of those stylesheets are loaded, and the cascade combines their rules. That was important for me
because before reviewing the code I understood how to write a class, but I had not really thought
through how the browser finds and resolves styles across multiple CSS files.

### Seeing the SLOs as connected

Finally, the review helped me see the learning objectives as connected rather than as completely
separate requirements. Q1 appears in the meaningful names, design tokens, and comments that make
the code understandable. Q2 appears in the way the code is separated into focused files instead of
one large stylesheet or script. H2 appears in the semantic structure of the HTML. C2 appears in my
deliberate use of units and sizing. C4 appears in my use of Grid, Flexbox, responsive reflow, and
media queries. Q3 is supported by the testing documentation, where the site can be checked at
specific widths, validated, and tested for edge cases rather than simply saying that I looked at it
and it seemed to work.

The main difference for me after going through the project this way is that I can now explain more
of the code instead of only recognizing that it works. I can look at something like
`var(--space-4)`, `:hover`, `1fr`, `auto-fit`, `minmax()`, or `@media (min-width: 56rem)` and
explain what the browser is doing and why that choice was made. That was probably the most useful
part of studying the finished project against the learning objectives.

## Prompts

**1 · Frame**

```text
I'm building a Web Development assignment graded on these SLOs: [paste]. Treat each SLO as an
acceptance criterion: for each one, tell me the specific, visible evidence a grader would
look for. Constraints: plain HTML/CSS/JS, no frameworks or build step, max 2 hours of build time.
```

**2 · Content**

```text
Topic: a static site advocating for better food at Calvin's dining hall. Audience: students
and dining staff. Tone: constructive, not complaining. Propose a single-page outline that
persuades (problem → evidence → specific asks → call to action). Any quotes or stats must be
clearly labelled placeholders, and every external link must be verified, not guessed.
```

**3 · Aesthetic**

```text
Match my style from github.com/nhyiramante1/nhyira-os. Read frontend/src/styles/globals.css
and pull out the actual tokens (colors, fonts, grid background, radii, card tones). Rebuild
them as hand-written CSS custom properties, not Tailwind, so the box-model work is visible.
```

**4 · Architecture**

```text
Plan the file structure: one CSS file per component (tokens → base → layout → components),
one JS file per behavior. For each SLO, name which file(s) will show it off.
```

**5 · Decisions**

```text
Ask me about anything that's a matter of taste (tone, image source, hero layout, dark mode,
call to action). Where two options are close, build both and show me screenshots at desktop
and mobile before deleting the loser.
```

**6 · Verify**

```text
When done: W3C HTML + CSS validators to 0 errors, check for horizontal scroll at
375/768/1280/1600px, keyboard tab order, and edge cases (invalid form input, blocked
localStorage). Record everything in TESTING.md and map SLOs to evidence in the README.
```

**7 · Illustrations (used with ChatGPT image generation)**

```text
Create a set of 3 illustrations for a student campaign website about better dining-hall food.
They must look like one cohesive series: same style, palette, line quality, and lighting.

STYLE (apply to all 3):
Flat editorial illustration with soft, rounded shapes and minimal detail. Subtle paper-grain
texture. Calm, warm, optimistic mood. Palette: muted sage green (#5f7d5c, #9fb68f), warm cream
(#f6efe2, #fdfaf3), soft peach (#f2b99a, #e88e6d), periwinkle (#cbd2ed, #7b86b8), and a touch
of butter yellow (#e4d7ae). No harsh blacks, no gradients, no photorealism.
NO text, letters, numbers, logos, signage, or school branding anywhere.

IMAGE 1 (hero), landscape 1600×1000 (16:10):
A bright dining table seen from directly above, set with colorful fresh food: a sectioned grain
bowl, a plate of greens with cherry tomatoes, warm bread on a wooden board, a cup of coffee, and a
few scattered herb leaves. Keep all the important objects inside the central 75% of the width,
because the edges will be cropped on some screens. Generous cream tabletop space around the dishes.

IMAGE 2 (table), portrait 1200×1500 (4:5):
Three or four college students of different backgrounds sharing a meal together at a long
dining-hall table, seen from slightly above, relaxed and talking. Simple faceless or minimal-feature
figures. Plates of varied, colorful food on the table. Soft periwinkle wall with arched windows in
the background.

IMAGE 3 (join), landscape 1200×900 (4:3):
A hand dropping a small handwritten comment card into a sage-green suggestion box, beside a cafeteria
tray holding a bowl and a plate of food. Soft peach background. The card has scribble lines only,
with no readable words.
```

## About the site

A single-page static site for a constructive, student-led campaign for better food at the Calvin
University dining hall. It has a header with a light/dark toggle, a hero, a problem card grid,
student voices, five concrete asks, a sign-up form with real Calvin links, and a footer.

Plain HTML, CSS, and JavaScript with no build step and no frameworks.

## Running it

Serve the folder and open http://localhost:8336:

```bash
python -m http.server 8336
```

Opening `index.html` directly also works.

## Structure

```
index.html
css/
  tokens.css    colors (light + dark), type scale, spacing, radii
  base.css      reset, element defaults, focus styles
  layout.css    container, section rhythm, buttons, image frames
  header.css    sticky header, nav, theme toggle
  hero.css      hero
  cards.css     "The Problem" cards
  voices.css    quotes + stat strip
  asks.css      numbered asks + sticky image
  form.css      join form + links
  footer.css    footer
js/
  theme.js      light/dark theme (saved choice, system default)
  join-form.js  demo form confirmation
images/         illustrations + favicon
TESTING.md      validator results and test checklist
```

## How the site meets the SLOs

| SLO | Where to look |
|---|---|
| **Q1**: readable code | Consistent 2-space indent. BEM-style class names (`.problem-card__icon`, `.hero__media`). All colors and sizes are named tokens in `tokens.css`. Comments only explain *why* (e.g. the header's transparent border, `column-reverse` on stats). |
| **Q2**: modularization | One stylesheet per component, loaded in cascade order (tokens → base → layout → components). One JS file per behavior, each in its own scope. Shared building blocks (`.button`, `.media-frame`, `.section-label`) are reused rather than repeated. |
| **Q3**: testing | `TESTING.md`: W3C HTML and CSS validators (0 errors), a layout matrix at 4 widths, and a 15-item interaction checklist including edge cases (blocked storage, invalid email, markup in input). |
| **H2**: correct HTML | Landmarks (`header`, `nav`, `main`, `section`, `aside`, `footer`), one `h1` with an ordered heading hierarchy, `aria-labelledby` on sections, `figure`/`blockquote`/`figcaption` for quotes, `dl` for stats, `fieldset` and a `label` for every form control, alt text on every image, and a skip link. |
| **C2**: box model + units | `box-sizing: border-box` everywhere. Padding inside components, `gap` between them. `rem` for type and spacing, `clamp()` + `vw` for fluid headings and gutters, `ch` for line length, `fr`/`%` for tracks, `em` for button padding, `aspect-ratio` for image frames, `px` only for hairlines and the 28px grid-paper background. |
| **C4**: grid + flexbox | Grid for page layouts: `auto-fit`/`minmax` card grids that reflow with no media queries, `grid-template-areas` to flip the asks layout, a counter-numbered list grid. Flexbox for one-dimensional rows (header, nav, buttons, form footer, stat items). |

## Content notes

- Student quotes and statistics are **illustrative placeholders**, labelled on the page.
- Illustrations were generated with ChatGPT (prompt 7 above) and converted to WebP.
- Not affiliated with or endorsed by Calvin University or Calvin Dining Services.
- Visual style follows my personal site
  ([nhyira-os](https://github.com/nhyiramante1/nhyira-os)): cream and sage palette, Geist type.
