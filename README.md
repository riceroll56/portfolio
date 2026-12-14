# Lizzy Collins — Portfolio Website

A complete, production-ready static portfolio built from `Portfolio.figcraft`,
refined against the FigCraft file as the source of truth (Dec 11, 2026
refinement pass; Dec 12, 2026 round-2 fixes). Editorial / museum direction: ivory, brown, and coral;
Montserrat headings, Plus Jakarta Sans text; asymmetric layouts with room
to breathe.

## Run it
Open `index.html` in any browser (works from `file://`, no build step).
Or serve the folder: `python3 -m http.server` then visit `http://localhost:8000`.
`../portfolio-review.html` is a single-file build (CSS/JS/images inlined)
for preview panels that don't load relative files.

## Deploy it
Upload the whole `portfolio-site/` folder to any static host
(Netlify, Vercel, GitHub Pages, Cloudflare Pages). No configuration needed;
routing is hash-based (`#/work`, `#/project/dewy`, `#/about`), so no
redirect rules are required. Google Fonts load when online; system-font
fallbacks keep it looking right offline.

## Structure
- `index.html` — homepage as one vertical scroll (Introduction → Work →
  About) plus four dedicated project views (Local Grown Salads, A Touch of
  Warmth, dewy., Westwood Robotics). About lives on the homepage only and
  never appears inside a project view.
- Work is four large rounded overlay panels (reference composition):
  imagery fills the lower portion, title/company overlaid top-left,
  role + timeline/description overlaid top-right, no divider lines,
  unnumbered. Filters: all (4) / uxui (Local Grown Salads, A Touch of
  Warmth, dewy.) / graphic (Local Grown Salads, dewy., Westwood
  Robotics) — no Game filter, no numbers. Filter tabs replicate the
  FigCraft Tab/Filter Button (pill, 1px Brown 700 stroke, 6px/16px
  padding, active Brown 700 fill with Brown 100 text).
- Top navigation is fixed while scrolling and replicates the FigCraft
  NavBar + Tab/Nav Button: Brown 100 bar, 1px Brown 700 bottom stroke,
  name/role stacked left, tabs with 16px/8px padding, 14/16 bold Brown
  700 text, 32px tab gap, 1px Coral 400 underline on the active tab.
- Each project view has a persistent side navigation (sticky, stays
  fixed to the side while the case study scrolls) (section links based
  on that project's actual content, scrollspy active indicator, collapsible
  on tablet/mobile) and a visible "← all works" close control that returns
  to the homepage at the previous Work scroll position.
- Carousels are horizontal swipe tracks (smooth slide transition, touch
  swipe, keyboard arrows, dots, counter) with prev/next buttons
  overlaying the content: A Touch of Warmth final game screenshots (10,
  the real FigCraft screenshots), dewy. final app screens grouped
  4 / 4 / 2 / 2 across 4 slides, dewy. brand slides (6), Westwood
  Robotics branding artwork (4). `object-fit: contain` throughout.
- About restores Lizzy's original lanyard design (FigCraft Lanyard Badge
  component, recreated as inline SVG from the source vector geometry:
  strap trapezoids, connector, ring, clasp, layered card, photo, Inter
  12 card text) in About only — removed from the homepage introduction.
  To use Lizzy's own exported lanyard SVG instead: save it as
  `assets/lanyard.svg` and replace the inline `<svg class="lanyard-svg">`
  block in `index.html` (marked with a LANYARD comment) with
  `<img class="lanyard-svg" src="assets/lanyard.svg" alt="...">`.
  Her original app icons (17) use the exact FigCraft framing: 48×48px
  frame, 16px radius (Apps/Radius), 16px gap (Apps/Gap), per-icon
  background (white/black/none) and inner image sizing (e.g. Figma 30px
  on black, Unity 36px on white, full-bleed Adobe/Canva/GitHub), with
  name tooltips on hover, keyboard focus, and touch tap.
- `styles.css` — design system mirroring the FigCraft token architecture:
  **1-Brand** raw scales → **2-Alias** semantic → **3-Mapped** component,
  as CSS custom properties. Exact page padding: **60px desktop /
  40px tablet (≤1024px) / 20px mobile (≤640px)**.
- `app.js` — hash routing, filters, side-nav jumps + scrollspy, carousels,
  tooltips, scroll restore. No dependencies.
- `assets/` — real images extracted from the FigCraft file, optimized
  WebP (LGS case-study images max 1600px wide; app icons 240px).

## Design-system decisions
- Fonts unchanged: Montserrat headings, Plus Jakarta Sans text, original
  weights and type hierarchy (display 64/68 → caption 12/16, fluid via
  `clamp()`).
- Preserved exactly: Brown scale (`#F9F6F4` → `#14100D`) and Coral scale
  (`#FFF0F0` → `#310002`, accent Coral 600 `#D7001D`).
- Placeholder grey `#8A8A8A` replaced with warm taupe (Brown 500 `#8D7C6B`);
  placeholder blue `#4E54CA` replaced with muted sage (`#6B7250`, dark
  `#48513A` for text). No new color direction.
- `prefers-reduced-motion` respected; visible focus rings; skip link.

## Content restoration notes
- A Touch of Warmth: full Iterations restored (onboarding, inventory,
  navigation, labor/regions, top-down → isometric art shift, art
  development) plus research, relationship design, playtesting findings,
  baking verbs + Google Sheets prototype, impact, and lessons. Final
  section uses the 10 actual final-game screenshots from FigCraft; no
  fabricated imagery.
- dewy.: competitive analysis table, personas, iteration board,
  wireframes, information architecture, flow wireframe, 12 final screens,
  original logo with rationale, and brand slides all restored.
- Westwood Robotics: branding section (with artwork carousel), apparel,
  and networking live inside the Robotics case study, not About. Note: the
  FigCraft file contains no separate Robotics brandbook page images — the
  carousel is built from the original branding artwork in the frame
  (identity graphic, shirts, business cards). If brandbook pages exist
  elsewhere, drop them in and they can join the carousel.
- Local Grown Salads: imagery is exactly the 21 pictures Lizzy placed in
  the FigCraft LGS frame, in frame order — horizontal logo (hero),
  square logo, three brandbook collages, the nine inherited "before"
  system boards (Buttons/Text Fields are her two crops of one board),
  Priority 1–4 boards, and her v5 Recalls / Alerts (Supervisor) /
  Worker Performance screens. Earlier substitutes (four selected
  brandbook spreads, uploaded Recalls/Alerts/Task Reports screens) were
  removed so her inserted pictures are preserved as placed/cropped.
  Before/after arrangement also matches her frame: the nine before boards
  sit in her white rounded 1098×634 grouping (4 + 3 + 2 centered rows,
  % positions from the frame), and each Priority board is a row with her
  303px text column, 32px gap, and 763px board, text vertically centered.
- Degree corrected to BFA Design & Technology; Super Auto Cats removed
  entirely; contact email lizzy.collins0817@gmail.com and LinkedIn live.

## Placeholders Lizzy must fill before public launch
1. **Resume** — "Resume — coming soon" (About + footer). Resumes come
   after the site has its final link. To wire: add `resume.pdf` here and
   replace `href="#" data-resume-placeholder` with `href="resume.pdf"`.
2. **LGS component count** — unresolved (28+ vs 50+); site states no
   count; an HTML comment marks where to add the verified number.
3. **Barn screens cleanup** — the v5 screens shown are Lizzy's inserted
   FigCraft pictures (incl. Worker Performance, as she cropped/placed
   it). They still contain placeholder text ("Step name", "Value"),
   wrong "All Equipment" heading, "Resolved" in severity/priority
   columns, duplicate IDs, real-looking IP/MAC/location identifiers,
   and worker-level data. Clean, re-export, and confirm LGS permission
   before public launch.
4. **LGS brandbook** — her three inserted brandbook collages are shown;
   don't link the full 47-page PDF until placeholder/blank/title-only
   pages are finished.
5. **Regional logo audit / exploded 3-layer Canada diagram** — not in the
   source file; would strengthen LGS Branding.
6. **Robotics brandbook pages** — see note above; supply page images if
   they exist outside FigCraft.

## Accessibility notes
Semantic landmarks, skip link, visible focus rings, `aria-pressed` filters
with live status, `aria-current` nav state, alt text on all images,
keyboard-operable carousels and tooltips, lazy loading below the fold,
text/background token pairs checked for WCAG AA contrast.
