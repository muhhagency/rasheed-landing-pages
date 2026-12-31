# Rasheed — Marketing Site

Rebuild of rasheedapp.com. A full-screen hub that routes to two audience pages (individuals, retailers) plus a News and events page. The Corporates page is archived for now.

The current design is **Redesign 2026**: dark "stage" surfaces, ported from the approved Claude Design canvas. Its code lives under `components/v2/` and `content/v2/`. The older light-theme components (`components/sections/`, `components/ui/PersonaBand`, `content/*.tsx`) are retired.

## Stack

- Next.js (App Router), TypeScript
- Tailwind v4 — consumes CSS custom properties from `app/styles/tokens.css` directly
- Static export (`output: 'export'`) — no server runtime needed
- No CMS. Content lives in typed TS objects under `content/`.

## Routes

| Route | Page | Primary CTA |
|---|---|---|
| `/` | Hub: full-screen background video under a v2 purple overlay (`HUB_LAYOUT` in the page switches to the rounded video panel, `HUB_STRIP` picks stats, one line per audience, or nothing above the footer; `/preview/hub-no-stats` and `/preview/hub-audiences` are review-only copies, noindexed and kept out of the sitemap), routes to the two audiences | For individuals, For retailers |
| `/app` | Individuals (the code still says `shoppers`: `content/v2/shoppers.tsx`, `components/v2/shoppers/`) | Get the app |
| `/for-retailers` | Retailers (`content/v2/retailersNew.tsx`; the page it replaced is archived in `app/_retailers`, because the Arabic page still uses its sections) | Book a demo (header shows this only), Get a quote, WhatsApp, call |
| `/for-corporates` (archived, not built) | Corporates: kept in `app/_corporates` (a private, unrouted folder). The note in its `page.tsx` says how to bring it back | - |
| `/news` | News and events | Get the app |

Contact links (demo and quote mailto, WhatsApp, phone placeholder, app link) live in `components/v2/layout/contact.ts`. Use those constants, never inline the URLs.

`/signup` and the retailer/corporate portals are **out of scope for this repo**.

## Source of truth

- **Copy**: the typed objects in `content/v2/`, ported verbatim from the approved canvas. `docs/content-brief.md` (Brief v3) has the page outlines, rules and open placeholders. Do not paraphrase, rewrite, or "improve" copy. If a string is missing, stop and flag it rather than inventing one.
- **Design tokens** — `app/styles/tokens.css`, extracted from the Figma design system (file `3hcXxu77vHXA0NU5OAP9Mq`). Do not edit values here; they mirror Figma.

## Token rules

Three tiers: `--brand-*` primitives → `--primary-*` / `--neutral-*` etc. aliases → `--text-*` / `--surface-*` / `--icon-*` / `--border-*` role tokens.

- **Use role tokens in components.** `var(--text-headings)`, not `var(--neutral-800)`, and never `#18161d`.
- Fall back to an alias only when no role token fits.
- Never hardcode a hex, spacing value, or radius. Everything has a token.
- If a needed token genuinely doesn't exist, add it to the `MAPPED` section of `tokens.css` and note it in the PR description so it can be pushed back to Figma.
- **Tone scopes rebind role tokens; they never set `color` directly.** A dark or brand surface (`.ui-section--dark`, `.ui-section--brand`, `.site-footer`, `.persona-band--dark`, `PlaceholderMedia tone="dark"`, and any future dark region) redefines the role tokens — `--surface-page`, `--border-primary`, plus the full text set below — inside its own scope. Every descendant then resolves the right value with no per-element overrides, even against base rules like `.body-md { color: var(--text-body) }`. Never fix a tone with more-specific `color` selectors; rebind the token instead.
- **A tone scope must rebind the COMPLETE text role set, not just the tokens visibly in use today:**

  ```css
  --text-headings
  --text-body
  --text-action
  --text-action-hover
  --text-disabled
  ```

  Rebind all five even when the scope currently renders no link, no hover state, and no disabled text. A partial rebind is a latent bug, not a smaller one: the unbound tokens keep their light-surface values and silently resolve to dark-on-dark the moment any component that reads them is placed in that scope — or the moment an existing component changes which role it reads.

  **This was the root cause of all 37 contrast failures found in Phase 7.** Every one traced to a scope that rebound the roles it was using at the time and stopped there. Concrete cases:

  - `.site-footer` rebound `--text-body`/`--text-headings` but not `--text-action`, so `LangToggle`'s active "EN" rendered dark purple on near-black — **1.26:1**.
  - `.ui-placeholder--dark` rebound only `--text-disabled`. When `PlaceholderMedia`'s label was moved from `--text-disabled` to `--text-body` for AA, that scope had no `--text-body` binding and the label went dark-on-dark.

  A component switching which role token it reads is a routine, correct change. It must never be able to break a tone scope — which it can only do if the scope's rebinding is incomplete.

  Surface, border, and icon roles follow the same rule when the scope contains, or could contain, elements that read them.

### Stage tokens and Design System v2

- `tokens.css` ends with a `V2 ADDITIONS` block that mirrors the Design System v2 Figma file (`u2QVrJusUpAHpuls7TFhsy`): stage surfaces, on-stage text, points colours, radii (`--radius-card` 16, `--radius-card-lg` 24, `--radius-panel` 32), the fluid type and section scale and elevations.
- The `STAGE TOKENS` block after it keeps the `--stage-*` names the page CSS uses, but every value points at a v2 role or alias (stage purples 700/600/500, lavender secondary text, mint accent). Change the look there, not in page CSS.
- Icons are Phosphor Regular, the v2 icon set. `components/v2/ui/iconPaths.ts` is generated by `node scripts/generate-v2-icons.mjs` from `@phosphor-icons/core`; add a name to its map, never hand-draw a path.
- `.tone-stage` (in `components/v2/v2.css`) is the redesign's tone scope. It rebinds the complete text, surface, border and icon role sets. Every page wrapper carries it.
- Alpha colours are written as `color-mix(in srgb, var(--token) N%, transparent)`, never as `rgba()` or hex.
- Page CSS lives in `components/v2/<page>/<page>.css` with a page class prefix (`hub-`, `sh-`, `rt-`, `co-`, `nw-`).

### Known token gaps

These are unresolved in the Figma system. Do not silently invent values.

- `--font-secondary` is Inter, same as `--font-primary`. The system has no display face. Headings currently render in Inter.
- Four brand ramps are unmapped: `softlavender`, `warmpeach`, `deepgreen`, `electricblue`. **`deepgreen` is the intended Green Score palette** — use `--brand-deepgreen-*` directly for that section and flag it.
- The type scale tops out at 60px (h1) with zero letter-spacing. That's a product-UI ramp, not a marketing ramp. Hero headlines may need larger sizes and negative tracking; if so, define them as `--font-size-display-*` in a clearly marked `MARKETING EXTENSIONS` block at the bottom of `tokens.css`.

## Product terminology — non-negotiable

These are product names. Never substitute, pluralize creatively, or paraphrase.

- **TapCeipt** — NFC hardware at point of sale. Capital T, capital C, one word. Never "TapCeit," "TAPCEIPT," "digital printer," or "scanner."
- **Pockets** — money containers. Three types:
  - **Personal**
  - **Business** — Corporates only
  - **Shared** — two subtypes: **Regular Shared** (permanent, fixed budget + cycle) and **Fallah** (accumulate → settle → close, cannot convert to permanent)
  - Never "Buckets." Never "accounts."
- **Slices** — budget allocations by category *inside* a pocket. Slices are the budget; categories are where spending happened. Never conflate.
- **Cabinet** — stores warranty cards, vouchers, medicine notes captured from receipts.
- **Green Score** — four tiers only: **Leaf → Plant → Tree → Forest**. No Seed.
- **Offers Hub** — curated partner deals redeemable in-app.

### Hard content rules

- **Never mention any country, city, nationality or national programme.** Rasheed launches in more than one market. One exception, approved by the owner: the ZATCA and Ministry of Commerce compliance lines on the Retailers page.
- **No currency names or symbols** (no SAR, no riyal sign). Amounts are plain numbers.
- **No real brands or trademarks** in copy or imagery. The placeholder store name is "Rasheed Store". Never mention Amazon; use "gifts," "rewards," or "partner deals."
- **Never use em dashes** in copy.
- No avatars or imagery implying demographic targeting.
- Imagery always shows the real TapCeipt device.
- **Corporates do not get TapCeipt hardware.** The corporate offer is app + portal only. The owner approved the TapCeipt news and expo cards in the Corporates news section; nothing else on `/for-corporates` may imply hardware.
- Placeholders awaiting real data stay visibly bracketed (`[000K+]`). Do not replace them with invented numbers.

## TapCeipt wordmark

The name is always set in **Michroma**, everywhere it appears — headings, body, nav, buttons, footers.

```tsx
// components/TapCeipt.tsx
export function TapCeipt() {
  return <span className="tapceipt">TapCeipt</span>;
}
```

The `.tapceipt` class is defined in `tokens.css`. Michroma runs wide and heavy, so it's set to `0.9em` relative to surrounding text. Import from Google Fonts via `next/font`. Use the `<TapCeipt />` component rather than typing the string inline — that way the styling can never be missed.

## Language

English only for now. The Arabic pages are kept but not built until the Arabic pass: they live in `app/_ar` (a private, unrouted folder) and `content/v2/ar`, both excluded from `tsconfig.json`, and `ARABIC_LIVE` in `components/v2/i18n.ts` is `false`, which hides the EN/AR switch and the Arabic sitemap entries. That file says how to bring Arabic back. Do not write new Arabic copy. Arabic is a post-launch pass with full RTL — keep layouts logical-property-based (`margin-inline-start`, not `margin-left`) so the RTL pass isn't a rewrite.

## Conventions

- Server Components by default. `'use client'` only where interactivity requires it (header scroll state and mobile menu, video pause button).
- One component per file, colocated under `components/`.
- Section components take content as props; content objects live in `content/`.
- No component libraries. No shadcn. Build the primitives.
- No `localStorage`, no browser storage.
- Accessibility: semantic landmarks, visible focus states using `--border-focus`, alt text on every image, WCAG AA contrast minimum.
- Motion: CSS keyframes only, every animation capped to a finite iteration count, and a resting state under `prefers-reduced-motion: reduce`. Exceptions that run continuously must have a visible pause control (WCAG 2.2.2): the hub background video and the testimonial rows (`components/v2/ui/Marquee.tsx`, which also pauses on hover and keyboard focus).
- Scroll-linked motion uses CSS `animation-timeline` (`view()` / `scroll()`) inside `@supports`, so browsers without it show the page at rest. The Individuals page motion lives in the `MOTION` block at the end of `shoppers.css`: expressive in the hero (entrance, fan-out, a 3-time float, scroll depth), subtle in the sections (reveals, phones sliding in, staggered lists, hover lift), all inside `prefers-reduced-motion: no-preference`.
- Logical properties only (`inset-inline-start`, `padding-block`, `inline-size`), never left/right.

## Assets

Redesign assets live in `public/v2/` (webp, mp4, svg). `public/v2/_manifest.json` maps each canvas blob id to its file, so a canvas change can be re-exported to the same path. Imagery is generated or composited from the real TapCeipt device and real app screens with neutral (brand-free) data. Do not generate decorative filler illustrations.

The points coin and the gift box are 3D renders (`public/v2/3d-*.webp`). Place them with `components/v2/ui/Reward3D.tsx`. The coin carries the Rasheed mark, never a currency symbol.

## Building locally

`npm run build` (static export to `out/`). `next/font/google` downloads Inter and Michroma at build time, so the build machine needs access to fonts.googleapis.com.

See `docs/build-plan.md` for the ordered task list.
