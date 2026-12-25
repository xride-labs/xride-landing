# XRide Labs design system: "Milestone"

The company site for XRide Labs (makers of Revvie). This system is deliberately
separate from Revvie's identity (dark graphite instrument cluster, racing red,
Chakra Petch + Atkinson Hyperlegible Next). Nothing here should be reused in
Revvie, and nothing from Revvie should be pulled in here.

## Direction

**Thesis.** The Indian highway kilometre stone: a white stone with a painted
yellow cap and black lettering that tells you where the road goes next. Every
rider in India has passed thousands of them. The site is built like one: a
yellow arched cap that carries the big statement, a plain face below that
carries the practical information, and black lettering that is confident and
legible from a distance. It refuses both category defaults: the dark, neon,
"speed" motorcycle site, and the cream-paper editorial studio site.

**Physical scene.** Read on a phone in daylight, at a fuel stop or a desk, by
riders, partners and press. That scene asks for a light, high-contrast ground,
so the site is light.

### Directions explored (2026-12-25)

| | A. Milestone (chosen) | B. Survey sheet | C. Service manual |
|---|---|---|---|
| Source | NH kilometre stone | Survey of India topo sheet | Workshop manual, parts plates |
| Palette | chalk white, cap yellow, ink, asphalt | sage paper, contour oxide, water blue | paper white, one cobalt field |
| Type | Hubot Sans (wide) + Mona Sans | Familjen Grotesk + Commissioner | Funnel Display + Funnel Sans |
| Layout | arched cap over a plain face; route-sheet rows | map margins, grid refs, title block | figure numbers, callouts, spec tables |
| Why not | — | maps read as Revvie's own product UI (live tracking) | cobalt field drifted toward generic "tech blue" |

A was chosen because it is rooted in Indian road culture, carries the company's
"what comes next" story literally (Revvie is a painted stone, XRide Shop is a
stone that is only marked out), and is the furthest from Revvie's look.

## Colour

Strategy: committed. Cap yellow owns whole regions (hero cap, page title bands,
the "How we work" band, the mobile menu). It is never used for text on light
grounds and never scattered as small accents.

| Token | Value | Use | Contrast |
|---|---|---|---|
| `chalk` | `#F2F2ED` | page ground | — |
| `stone` | `#FFFFFF` | stone face, inputs, notices | — |
| `ink` | `#141412` | text, rules, borders, primary buttons | 16.4:1 on chalk, 11.1:1 on cap |
| `ink-soft` | `#4B4B45` | secondary text | 7.8:1 on chalk, 5.3:1 on cap |
| `ink-faint` | `#64645D` | metadata, optional labels | 5.3:1 on chalk |
| `rule` | `#CFCFC6` | non-text hairlines only | — |
| `cap` | `#F5C200` | milestone yellow fields; link colour on asphalt | 10.3:1 on asphalt |
| `cap-deep` | `#DCAE00` | reserved for pressed states on yellow | — |
| `asphalt` | `#1B1C1A` | footer and closing band | — |
| `asphalt-line` | `#3A3B37` | rules on asphalt | — |
| `asphalt-text` | `#B4B5AD` | secondary text on asphalt | 8.3:1 |
| error | `#B3261E` | form errors only | 5.8:1 on chalk |

Selection uses cap on ink text. Focus rings are 3px ink (cap on asphalt).

## Type

Both faces are SIL OFL 1.1, self-hosted through `@fontsource-variable`.

- **Display: Hubot Sans Variable** (`wdth` 75–125, `wght` 200–900). Headlines
  at `font-stretch: 125%`, weight 850, tracking -0.025em (108% width below
  48rem so long words fit). Subheads (`type-wide`) at 118% width, weight 720.
- **Text: Mona Sans Variable** (`wght` 200–900). Body at 430 weight, 1.0625rem,
  line-height 1.6, tabular figures.

| Role | Size | Line height |
|---|---|---|
| `text-display` (page H1) | clamp(2.6rem, 7.4vw, 6rem) | 0.92 |
| `text-title` (section H2) | clamp(2.1rem, 4.6vw, 4rem) | 0.98 |
| `text-heading` (H3, long-form H2) | clamp(1.6rem, 2.6vw, 2.25rem) | 1.05 |
| `text-lede` | clamp(1.15rem, 1.5vw, 1.375rem) | 1.5 |
| body | 1.0625rem | 1.6 |
| `type-meta` (dates, status, footer column titles) | 0.8125rem, uppercase, +0.06em | — |

Measure: prose capped at 68ch, ledes at 40–52ch. Headings use `text-wrap: balance`.
`type-meta` is for metadata next to content, never an eyebrow above a heading.

## Spacing and layout

- 4px base. Page container `.shell`: max 84rem, side padding clamp(1rem, 4vw, 3rem).
- `.section`: vertical padding clamp(4.5rem, 10vw, 8.5rem). `.section-follow`
  for content directly under a title band (top clamp(3rem, 6vw, 5rem)).
- Long-form pages use a two-column row: heading left (min 12rem, 1fr), prose
  right (2fr), each row opened by a 2px ink rule.
- Lists of capabilities, beliefs, notes and contact topics are **route-sheet
  rows**: full-width 2px ink rules between rows, name and text side by side.
  Never cards in a grid.

## Shape

- Radii are 0 everywhere except the milestone arch.
- The arch: `border-radius: 50% 50% 0 0 / var(--arch)`, with `--arch` =
  clamp(9rem, 22vw, 17rem) on the hero and clamp(2.5rem, 6vw, 5.5rem) on title bands.
- Borders are 2px ink. One border per region: no box inside a box.
- No shadows.

## Components

- **Milestone hero** (`.stone`): arched stone with a 2px ink outline, a cap
  holding the H1, a 2px ink paint line, and a white face split into the
  company paragraph and the Revvie destination link (the whole panel is the
  link; it fills with cap yellow on hover).
- **Title band** (`PageHeader`): the cap at page scale with a shallow arch.
- **Milestone glyph** (`Icons.Milestone`): the brand mark next to the wordmark,
  and the bullet shape in prose lists.
- **Bench milestones** (`BenchMilestones`): drawn SVG; Revvie painted, Shop dashed.
- **Buttons** (`components/buttons.ts`): primary = ink fill, chalk text;
  secondary = 2px ink outline, fills ink on hover; on asphalt = cap fill.
  Square corners, Hubot at 115% width, weight 680, arrow icon nudges 4px on hover.
- **Links**: underlined, 2px thickness, offset 0.22em growing to 0.32em on hover.
  `link-quiet` (1px, 40% opacity line) for navigation lists.
- **Forms**: 2px ink border on white, labels in Hubot, inline errors with
  `aria-invalid` and `aria-describedby`, focus moves to the first invalid field.
  The contact form composes a `mailto:` and says plainly that nothing is sent
  until the visitor presses send in their own email app. A "Copy message"
  fallback is offered.
- **Icons**: authored SVG, 24px grid, 2.2 stroke, square caps. No emoji or
  Unicode arrows.

## Motion

- One authored moment: on first load the hero stone rises out of a clip
  (1100ms), the three headline lines slide up in sequence (900ms, 90ms stagger),
  and the face fades in at 620ms. Easing `cubic-bezier(0.16, 1, 0.3, 1)`.
- Route-sheet rows draw their top rule as they scroll into view, using CSS
  scroll-driven animation where supported (no JS).
- Hovers: 180–300ms colour and underline-offset changes.
- `prefers-reduced-motion: reduce` turns all of it off, including smooth
  anchor scrolling. No animation library ships: no GSAP, Framer Motion or Lenis.

## Accessibility

- WCAG 2.1 AA contrast for every text pairing above.
- Skip link, visible focus on every control, focus moves to `<main>` after
  client-side navigation, Escape closes the mobile menu, `aria-current` on the
  active nav item.
- One H1 per page, headings in order, landmarks labelled.

## Anti-patterns (do not ship)

- Icon-in-a-coloured-circle feature grids; equal cards in rows.
- Pill chips, tag soup, eyebrows/kickers above headings, section numbers.
- Boxes inside boxes; soft rounded cards; drop shadows.
- Purple or blue gradients, glassmorphism, glows, neon, gradient text.
- Dark mode by default, racing red, Chakra Petch, Atkinson (Revvie's identity).
- Inter, Space Grotesk, Sora, Outfit, Plus Jakarta, General Sans, Josefin, Poppins, Montserrat.
- Invented metrics, testimonials, logos, investor or funding claims, countdowns.
- Buttons or forms that pretend to do something they do not.
