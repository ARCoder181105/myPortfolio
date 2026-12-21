# Design System — Aditya Rana Portfolio

Status: v2 redesign implemented on `/` (photo hero)
Source of truth for visual decisions. Update this file when a token, direction, or pattern changes.

## 1. Direction

**Dealt direction:** `manifest` (taste-skill 2.6, seed 3308575558) — poster-scale type filling one side, open space answered by real work rather than decoration.

**Idea sentence:** A working engineer's proof of output becomes the page's structure — the name is set like a poster, and every claim sits next to evidence (shipped projects, metrics, code links).

**One live thing:** Work section rendered as alternating full-bleed media rows, with compact text rows for smaller builds and hover/focus color feedback.

**Anti-slop rules (enforced):**
- No gradients, glows, glass/blur panels, noise overlays, floating pill nav, orbit/float/shimmer/shimmer backgrounds.
- No purple/indigo/violet accent. No cream + serif + terracotta. No dark + acid green.
- No icon-topped identical card grids. No skill progress bars. No tiny uppercase tracked labels. No 01/02/03 index numbers. No monospace outside code.
- No hairline dividers or 1px outlined boxes as decoration; separate with tone steps and space.
- No accent-colored/italic word inside a headline. No emoji in UI.
- Headlines: max two lines at every width.
- Two typefaces maximum: **Bricolage Grotesque** (name and brand only, 700–800) + **Instrument Sans** (section headings, body, UI, 400–700). The name has its own display face so it never reads like another heading.
- Every section has a heading; equal outer margins; sections are not one-sided.

## 2. Tokens

Defined as CSS custom properties in `app/globals.css`, mapped in `tailwind.config.ts`.

| Token | Value | Role |
| --- | --- | --- |
| `--paper` | `#F7F7F4` | Page ground |
| `--surface` | `#E9EDF2` | Alternate section field / input fill |
| `--ink` | `#0E1A2B` | Primary text, dark section ground |
| `--ink-soft` | `#43536A` | Secondary text on paper (contrast checked) |
| `--accent` | `#1F4BFF` | Primary action, links, one accent per screen |
| `--accent-ink` | `#FFFFFF` | Text on accent |
| `--paper-on-dark` | `#F7F7F4` | Text on ink sections |
| `--soft-on-dark` | `#AEB8C7` | Secondary text on ink sections |

Sections alternate paper → paper → ink → paper → surface → ink → paper for rhythm; no decorative borders.

### Type scale

Five steps plus the hero display, defined as CSS custom properties and `.type-*` utilities in `app/globals.css`. The name uses Bricolage Grotesque via `font-display`; section headings use Instrument Sans 700.

| Role / utility | Face | Token / size | Notes |
| --- | --- | --- | --- |
| Hero h1 `.type-display` | Bricolage Grotesque 800 | mobile `clamp(4.5rem, 21vw, 6.75rem)`; md+ `clamp(5.5rem, 11.5vw, 10.5rem)` | Line-height 0.88, tracking -0.045em |
| Section h2 `.type-head` | Instrument Sans 700 | `--step-head`: `clamp(2.5rem, 6.4vw, 5.75rem)` | Line-height 1.02, tracking -0.038em, ≤ 2 lines, no mid-word breaks |
| Statement `.type-statement` | Instrument Sans 400 | `--step-title` | 1.42 line-height, About intro only |
| Project / role title `.type-title` | Instrument Sans 600 | `--step-title`: `clamp(1.5rem, 1.35rem + 0.65vw, 1.875rem)` | Line-height 1.18, tracking -0.02em |
| Lead / section intro `.type-lead` | Instrument Sans 400 | `--step-lead`: `clamp(1.25rem, 1.1rem + 0.65vw, 1.625rem)` | 1.45 line-height, ≤ 44ch |
| Body `.type-body` | Instrument Sans 400 | `--step-body`: `clamp(1.0625rem, 1rem + 0.25vw, 1.125rem)` | 1.55 line-height |
| Meta / caption `.type-small` | Instrument Sans 400–500 | `--step-small`: `clamp(0.8125rem, 0.79rem + 0.1vw, 0.875rem)` | 1.45 line-height, sentence case, no tracked uppercase |
| Stat figure `.type-figure` | Instrument Sans 700 | `clamp(1.625rem, 2.8vw, 2.5rem)` | Tabular numerals, tracking -0.04em |

Font loading: `next/font/google` in `app/layout.tsx`; Bricolage Grotesque is loaded as a variable font with `opsz` and `wdth` axes exposed as `--font-name` (Tailwind `font-display`), Instrument Sans as a variable font exposed as `--font-sans`. Body enables kerning, common ligatures, and legibility rendering.

### Spacing / frame / radius
- Page shell: `max-w-[1440px]`, horizontal margins `clamp(1.25rem, 4vw, 4rem)`.
- Section vertical rhythm: `clamp(5rem, 10vw, 9rem)`.
- Grid: 12-column; asymmetry lives inside the grid, never in unequal outer margins.
- Radius: **0px** for images, project frames, buttons, inputs, cards. One consistent sharp language.

### Motion
- Lenis smooth scroll (`lenis/react`), disabled for `prefers-reduced-motion`.
- Framer Motion: section entrance (heading → body → media, 60–90ms stagger, 20px rise + opacity, once).
- Feedback on all controls via color/transform (no glow).
- One signature move: hero title lines rise from clipped masks on load; project frame reveal uses a neutral surface wipe.
- All motion has reduced-motion fallback; nothing important starts hidden without JS.

## 3. Section blueprints

1. **Hero** — poster-scale name; supporting sentence states role; one primary action ("See selected work"); secondary link "Email me"; proof row below. Mobile order: title → lead/actions → stats → full-bleed portrait. Desktop: 7-column title/copy/stats left, 5-column greyscale portrait filling the right three rows.
2. **Selected Work** — three featured projects as large asymmetric rows (KVStore uses a type panel on ink in place of a screenshot) alternating media/text (real screenshots in square-cornered frames), each with outcome line, tech tags, live + code links.
3. **More Projects** — compact editorial list/table of remaining projects with hover tone shift; rows link to GitHub/demo; no identical cards.
4. **About / Proof** — two-column: narrative intro left, highlights list right on ink section or surface; numbers set as statement typography.
5. **Experience** — role rows (meta left, description + achievements right); paper field.
6. **Education** — surface field; heading left, degrees + certifications right (plain text, tone step only).
7. **Capabilities** — grouped skill lists (languages, frontend, backend, data, tools) arranged as a dense text grid, no progress bars.
8. **Contact** — dark ink field; email as a large link; social links; existing contact form kept functionally identical (same `/api/contact` POST, same fields, same toasts) restyled to tokens.
9. **Footer** — location, year, social links, back to top (not counted as a content section). No repeated name wordmark.

Navigation: simple bar — wordmark "Aditya Rana" (Bricolage Grotesque 800), plain in-page links, one accent action. Mobile: full-height shadcn `Sheet` menu with Bricolage Grotesque links. No blur/chrome.

## 4. Component / library map

| Need | Use |
| --- | --- |
| Buttons | `components/ui/button.tsx` (restyled variants via Tailwind) |
| Inputs / Textarea / Labels | `components/ui/input.tsx`, `textarea.tsx`, `label.tsx` |
| Mobile menu | `components/ui/sheet.tsx` (Radix Dialog) |
| Accordion (experience/education) | `components/ui/accordion.tsx` |
| Project tags | `components/ui/badge.tsx` (restyled, no pill overload) |
| Tooltips | `components/ui/tooltip.tsx` only if needed |
| Reveal motion | `framer-motion` + shared `Reveal.tsx` |
| Smooth scroll | `lenis` (`lenis/react`) + `SmoothScroll.tsx` |
| Toasts | existing `useToast` + `components/ui/toaster.tsx` |
| Icons | `lucide-react` only, one color, sparse |

Not used: Inspira UI (Vue/Nuxt only), Flowbite, Uiverse, Mobbin as runtime deps; Skiper UI premium/animated pieces only if a specific gap requires it.

## 5. Content rules
- Keep facts in `config/portfolio.ts`. Content was updated from the LaTeX resume on 2026-12-21; see `docs/design/CONTENT.md` for the live copy deck and remaining placeholders.
- Keep contact form API untouched (`app/api/contact/route.ts`).
- Plain language copy; no "passionate", "crafting digital experiences", "building intelligent scalable impactful systems" filler. Show proof.

## 6. Verification checklist
- `npm run typecheck`, `npm run lint`, `npm run build`.
- Screenshot/look pass at 320/390/768/1024/1440; overflow audit clean; mobile sheet and Lenis wheel/anchor scrolling verified.
- Keyboard: nav, mobile sheet, links, form fields + submit, accordions.
- `prefers-reduced-motion`: content visible, no Lenis.
