# Design system — Vijay Kovvali portfolio

## Concept

The site treats its own content like a document under a highlighter pen —
a direct nod to **MarkPDF**, the flagship project (a tool for marking up
and retrieving text from PDFs). Section titles get swept with a highlight
bar instead of fading in; projects are laid out as index-card "documents"
(`DOC/01`, `DOC/02`, `DOC/03`) instead of generic rounded cards; a soft
highlighter-colored glow follows the cursor. The metaphor is carried
through consistently rather than used once and dropped.

## Color

Built from the supplied `colour.pdf` palette. The two darkest swatches are
used as shade sources for the background system (a website needs more
depth range than five flat swatches provide); the three brighter greens
are used directly and untouched as accents.

| Token | Hex | Source | Role |
|---|---|---|---|
| `--ink` | `#0D1C15` | shade of `#2A6041` | page background |
| `--ink-2` | `#132920` | shade of `#2A6041` | panel / raised surface |
| `--ink-3` | `#1A352A` | shade of `#2A6041` | tertiary surface |
| `--paper` | `#EAFCF4` | tint of `#7CFEF0` | primary text |
| `--paper-dim` | `#A9C9BA` | desaturated tint | secondary text |
| `--muted` | `#6F8F7D` | desaturated tint | labels, metadata |
| `--mark` | `#2CEAA3` | palette (as given) | highlight sweep, primary accent, buttons |
| `--mark-dim` | `#28965A` | palette (as given) | secondary accent, timeline markers |
| `--teal` | `#7CFEF0` | palette (as given) | tag borders, cursor glow, small ornament |

Unused directly but informed the tint/shade math: `#6BFFB8` (used as the
primary-button hover state, full strength).

Rationale: a pure white/near-black pairing with these saturated greens
as decoration would read as generic dark-mode-with-accent. Deriving the
whole background system as *shades of the darkest given swatch* instead
keeps the entire page inside one consistent hue family — nothing feels
bolted on.

## Type

Two families, three roles:

- **Fraunces** (serif, display) — name, headline, section titles, project
  titles. Carries the "document" personality: it has enough editorial
  weight to feel like a printed heading, not a UI label.
- **IBM Plex Sans** — body copy, navigation, buttons. Plain and legible,
  gets out of the way.
- **IBM Plex Mono** — used sparingly and only for genuine metadata: doc
  IDs (`DOC/01`), dates, tag chips. This is a deliberate "spec sheet"
  convention, not a label style applied everywhere.

## Layout

Single column, left-aligned, max-width ~1040px. Generous vertical rhythm
between sections (88px+), hairline dividers instead of card borders or
shadows. Projects are horizontal rows (`docid | content`), not a grid of
cards — this reads as an index/table of contents rather than a portfolio
grid, which is the point.

```
[ nav: name -------------------- Work Skills Path Contact ]

[ kicker: CS @ LPU                                          ]
[ HEADLINE (serif, marker-swept keyword)                    ]
[ sub copy                                                   ]
[ [primary CTA] [email]                                      ]

[ Selected work ——————————————————— 03 projects ]
[ DOC/01  MarkPDF        title · date            ]
[         description, tech tags, link            ]
[ DOC/02  OneGo          ...                       ]
[ DOC/03  Tiki Topple    ...                       ]

[ Skills ]  2-column tag groups

[ Path so far ]  vertical timeline (real chronology)

[ Certificates & achievements ]  flat list, right-aligned dates

[ footer: contact CTA + links ]
```

## Motion principles

One orchestrated load animation (hero headline reveal + highlighter
sweep), everything else responds to a user action:

- **Scroll-triggered reveal** on project rows and timeline entries —
  progressive enhancement only. Elements are fully visible by default in
  the CSS; JavaScript opts them into the fade/rise animation. If JS is
  disabled or fails, nothing is ever stuck invisible.
- **Hover-triggered highlight sweep** on project titles (mirrors the
  hero's load animation, so the motif repeats intentionally rather than
  introducing a new effect).
- **Cursor-follow glow** — desktop + fine-pointer only, removed entirely
  under `prefers-reduced-motion` and on touch devices.
- All transitions respect `prefers-reduced-motion: reduce` (animation
  durations collapse to ~0 globally).

## Accessibility floor

- Visible focus states (`:focus-visible`, 2px `--mark` outline).
- Color pairs checked for contrast: body text `--paper` on `--ink` is
  well above WCAG AA; `--muted` labels are reserved for non-essential
  metadata only.
- Fully responsive to mobile; content reflows to a single column with no
  loss of information.
- No motion is required to access or understand any content — animation
  is decorative, never load-bearing.
