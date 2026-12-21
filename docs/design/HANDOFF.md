# Handoff & Progress

## Current state
- Branch: `feat/setup`
- Skills installed in `.agents/skills/`: `caveman`, `ponytail`, `design-taste-frontend`, `taste-copywriting`, `frontend-design`. Global `impeccable` available.
- Installed package: `lenis`.
- Design docs written: `DESIGN.md`, `docs/design/CONTENT.md`, `DECISIONS.md`, `HANDOFF.md`.
- Redesign components under `components/portfolio/redesign/`; `app/page.tsx` renders the chosen photo hero. The `app/with-photo` preview route and variant prop were removed.
- Footer no longer repeats the oversized name wordmark.
- Visible copy cleaned of em dashes, dashed date ranges, and generic AI phrasing.
- All facts replaced from the LaTeX resume (2026-12-21), then extended 2026-12-22 with the PRISM and netdiag repos, the GSoC final report link, the official GSoC logo, and an AI and ML skills group (LangChain, LangGraph, RAG). See `docs/design/CONTENT.md`.
- Old components in `components/portfolio/` are unused and can be cleaned up later.

## Implementation status
- Foundation: `app/globals.css`, `tailwind.config.ts`, `app/layout.tsx` (Bricolage Grotesque for name/brand + Instrument Sans for headings/body/UI via `next/font/google`), `SmoothScroll`, `Reveal`, `SocialLinks`.
- `next.config.js` enables `dangerouslyAllowSVG` for the local GSoC logo SVG only, with `contentDispositionType: attachment`.
- Typography lives in `.type-display`, `.type-head`, `.type-title`, `.type-statement`, `.type-lead`, `.type-body`, `.type-small`, `.type-figure` utilities backed by CSS custom properties in `app/globals.css`. Edit tokens there rather than scattering sizes in components.
- `next.config.js` sets `swcMinify: false` to keep Lenis smooth scrolling working in production builds. Retest wheel + anchor scrolling after any config change.
- Sections in `components/portfolio/redesign/`: `Navigation`, `Hero`, `Work`, `MoreProjects`, `About`, `Experience`, `Education`, `Capabilities`, `Contact`, `Footer`, plus `PortfolioPage` shell.
- Preview route: `/` renders the chosen portrait hero and all shared sections.
- Page order: Hero → Selected work → More projects → About → Experience → Education → Capabilities → Contact → Footer.
- Contact form keeps identical fields (all four required, as in the original), `/api/contact` POST, toasts, loading state, and reset. API route untouched.
- QA completed after typography/responsive polish: `npm run typecheck`, `npx next lint` (only pre-existing `<img>` warnings in unused legacy components), `npm run build`; 320/390/768/1024/1440 screenshots reviewed; 320px overflow audit clean; Lenis wheel and anchor scrolling verified smooth in production; mobile sheet menu verified. Production server runs on `localhost:3000` from the latest build.
- Look artifacts live under `.taste-skill/` and `/tmp/opencode/mobile/` (local only).

## Next steps for another model
1. Read `DESIGN.md` before editing any UI; follow anti-slop rules there.
2. Check preview: `http://localhost:3000/` (`npm run build && npm run start`, or `npm run dev`).
3. Run QA after changes: `npm run typecheck`, `npx next lint`, `npm run build`, then taste-skill `look.mjs` on the production build.
4. Remaining content items are listed in `docs/design/CONTENT.md` (résumé link, social check, optional KVStore capture).
5. Keep type sizes on the `.type-*` utilities in `app/globals.css`; avoid new ad hoc `text-[clamp(...)]` values.
6. Contact form: do not alter `app/api/contact/route.ts` behavior.

## Open questions
- Updated experience/projects/resume links for final deployment.
