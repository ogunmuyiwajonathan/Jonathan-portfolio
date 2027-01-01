# Mobile-first redesign — design spec

Date: 2027-01-01
Scope: Phones only (`<md`, i.e. below 768px). Desktop (`md:`/`lg:`) must remain pixel-identical. Works/project pages untouched.

## Problem (measured at 390×844, before)

- Home hero is a desktop side-by-side card stacked vertically on mobile: 190px logo, `p-10`, `gap-10` — the first screen is one giant flat box; name/role/pills only become visible after long scroll.
- Every card below is full-width with equal weight/spacing (`mb-24` grid margin, `p-8` cards, `mb-8` icons in mini cards) — flat, endless, mostly empty space.
- Stats stack one per line (4+ / 14+) instead of side by side.
- Moon is sized in vw (4.5vw ≈ 17px at 390px) with a 26vw orbit — renders as a tiny dot; Earth limb crowds the nav wordmark.
- About page: 320px photo slab before the name; page also overflows horizontally ~14px (scrollWidth 404 > 390).
- Labels at 0.65rem; some interactive heights < 44px.

## Design

### Layout.tsx (space scene + mobile menu)
- Moon: `clamp(40px, 4.5vw, …)` minimum 40px on mobile; orbit radius ~120px on mobile via responsive positioning (desktop keeps 26vw orbit). Keep glow filter.
- Earth: on mobile, shift up/left slightly (e.g. `top-[-22vw] left-[-16vw]`) so the limb frames the corner without crowding the wordmark; desktop values unchanged (apply via `md:` overrides or keep base vw values that behave on desktop — base classes are mobile-first, so mobile gets new values, `md:` restores current desktop values).
- Particles: particleCount 80 when `window.innerWidth < 768`, else 200 (Particles accepts the prop already).
- Mobile menu: full-screen fixed overlay (below md only): large nav links (≥48px rows), active state, socials row at bottom, close (X) button; body scroll locked while open (existing `useScrollLock` hook).

### Home.tsx (mobile structure)
- Container: `px-4 py-6 md:py-10` (tighter top), grid `gap-4 md:gap-6`, grid bottom margin `mb-10 md:mb-24`.
- Hero card (mobile): padding `p-6 md:p-14`; inner layout column on mobile with logo 112px (`w-28 h-28 md:w-[190px] md:h-[190px]`), `gap-5 md:gap-10`; title clamp floor lowered (`clamp(2rem, 10vw, 3.4rem)` mobile via existing clamp already yields ~39px at 390 — keep, but reduce mb); paragraph `text-[0.95rem]` keep; pills row `mt-5 md:mt-7`, single row wrap allowed.
  - Desktop: all `md:` classes unchanged → identical.
- About Me + My Works: on mobile they form a 2-column row. Implementation: wrap the two ScrollReveal blocks in a `grid grid-cols-2 gap-4 md:contents` wrapper so at md+ they participate in the outer grid exactly as today. Mobile card content: icon 32px, label, title only (description `hidden md:block`), padding `p-5 md:p-8`, `mb-0 md:mb-8` on icon wrapper.
- Marquee card: `px-5 md:px-8` (keep full width; it reads well).
- Core Arsenal: icon grid `grid-cols-3 md:grid-cols-6` with visible labels under icons on mobile (`flex flex-col items-center gap-2`, label `text-[0.65rem] md:hidden`); card padding `p-6 md:p-8`; heading row unchanged.
- Profiles card: padding `p-6 md:p-8`; social buttons already 48px.
- Stats: single card band on mobile containing both stats side-by-side (`grid-cols-2`), dividers via border-l. Desktop: keep current two separate cards (hide mobile band at md+, hide the two desktop cards below md). Simpler and safer than restructuring the grid: render a mobile-only stats band (`md:hidden`) and add `hidden md:block` to the two existing ScrollReveal stat blocks.
- System Architecture card: padding `p-6 md:p-8`, inner grid stays `grid-cols-2`, gaps `gap-5 md:gap-6`.
- Mastery card: padding `p-6 md:p-8`; bars unchanged.
- CTA card: padding `p-8 md:p-16`; heading clamp keep; arrow button ≥48px.

### About.tsx (mobile)
- Photo card: mobile height `h-[220px] sm:h-[280px] md:h-[400px] lg:h-auto` (currently 320px base).
- Summary card: title clamp floor ok; ensure first screen shows name + start of summary (comes free with shorter photo).
- Fix horizontal overflow: find the element exceeding 390px (candidates: marquee/min-w content, `max-w-[550px]` blocks, spotlight decorations) and clamp with `max-w-full overflow-x-hidden` on the grid container or reduce widths at base breakpoint. Diagnose via measured scrollWidth owner in browser, then patch precisely (no global `overflow-x:hidden` blanket unless needed as last resort on the page wrapper).

### Guardrails
- Only base (mobile) classes change; every `md:`/`lg:` class untouched.
- No content, color, font, or animation changes. No new dependencies.
- Works.tsx, ProjectDetail.tsx, NaijaPrep.tsx untouched.

## Verification
1. `npm run build` clean (tsc strict).
2. Playwright at 390×844 and 360×640: Home (top + full), About (top), mobile menu open — compare against before captures (mobile-home-before.png etc.). Check: no horizontal overflow (`scrollWidth <= innerWidth`), hero name visible on first screen, moon ≥40px rendered, stats side-by-side, menu full-screen.
3. Desktop 1280×900 Home screenshot diff-checked against desktop-home-before.png (visually identical).
4. Commit with explicit paths + push.
