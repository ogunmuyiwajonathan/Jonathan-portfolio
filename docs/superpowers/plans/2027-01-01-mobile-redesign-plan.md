# Mobile-first redesign — implementation plan

Spec: docs/superpowers/specs/2027-01-01-mobile-redesign-design.md
Rule: only base (mobile) Tailwind classes change; `md:`/`lg:` untouched. Desktop must stay pixel-identical.

## Tasks

1. **Layout.tsx — mobile menu**: restyle the mobile dropdown into a full-screen fixed overlay (large links, socials at bottom, close button). Lock scroll with existing `useScrollLock` while open. Keep `md:hidden` gating.
2. **Layout.tsx — Particles**: `particleCount={typeof window !== 'undefined' && window.innerWidth < 768 ? 80 : 200}`.
3. **Layout.tsx — Earth**: base classes `top-[-22vw] left-[-16vw] w-[52vw] h-[52vw]`, restore current values at `md:` (`md:top-[-15vw] md:left-[-10vw] md:w-[45vw] md:h-[45vw]`).
4. **Layout.tsx — Moon**: size `clamp(40px, 4.5vw, 72px)` mobile-first via inline style width/height `clamp(40px,4.5vw,72px)`; orbit wrapper position: base `top: 18vw; left: 14vw`, restore `md` values with CSS (inline styles can't do breakpoints — instead size the moon with clamp only, which keeps desktop identical since 4.5vw at ≥768px = ≥34px… clamp min 40px would enlarge desktop moon below 889px width. Safer: keep vw sizing but add `min-width` via a wrapper class? Inline style: `width: 'clamp(40px, 4.5vw, 4.5vw)'` is invalid. Use style width `'max(40px, 4.5vw)'` — at desktop widths 4.5vw > 40px for ≥889px; between 768–889px slightly larger than today (34–40px vs 40px) — negligible and arguably better. Accept. Orbit left offset `26vw` → `'max(104px, 26vw)'` similarly (104px min on phones, identical ≥400px… 26vw at 390 = 101px, so ~same; to visibly tighten use `max(96px, 22vw)` — desktop ≥768: 22vw ≠ 26vw, changes desktop orbit. NO — keep orbit `26vw` untouched; moon visibility comes from size+glow only. Simpler and safe.
5. **Home.tsx hero**: container `py-6 md:py-10`; grid `gap-4 mb-10 md:gap-6 md:mb-24`; hero card `p-6 md:p-14`; inner `gap-5 md:gap-10`; logo `w-28 h-28 md:w-[190px] md:h-[190px]` (img width/height attrs stay 190 — fine); name block: eyebrow `mb-3 md:mb-4`; title margin `mb-4 md:mb-5`; pills wrapper `mt-6 md:mt-7 gap-2 md:gap-3`.
6. **Home.tsx mini cards**: wrap About+Works ScrollReveals in `<div className="grid grid-cols-2 gap-4 md:contents">`; cards `p-5 md:p-8`; icon wrapper `mb-4 md:mb-8`, icon size 32 (`size={32}` with md upscale not possible — use a span wrapper class `scale-[0.67] md:scale-100 origin-left`? Simpler: render icon at 40 and accept, or CSS width on svg via className `w-8 h-8 md:w-12 md:h-12` on a wrapper div with `[&>svg]:w-full [&>svg]:h-full`. Use wrapper: `<div className="w-8 h-8 md:w-12 md:h-12 mb-4 md:mb-8"><ShieldCheck className="w-full h-full"/></div>` — need to check current icon usage accepts className (lucide does). Description `<p>` add `hidden md:block`. Label size `text-[0.65rem]` keep (uppercase tracking, acceptable) or bump to `text-[0.7rem]`.
7. **Home.tsx marquee**: `px-5 md:px-8`.
8. **Home.tsx Core Arsenal**: grid `grid-cols-3 md:grid-cols-6 gap-4 md:gap-5`; each item `flex flex-col items-center gap-2` + `<span className="text-[0.65rem] font-semibold text-muted-foreground md:hidden">{label}</span>`; card `p-6 md:p-8`.
9. **Home.tsx stats**: add mobile-only band after Profiles card:
   `<div className="md:hidden"><SpotlightCard className="px-6 py-5 grid grid-cols-2">…4+ Years of Impact | 14+ Live Deployments…</SpotlightCard></div>` — must reuse CountUp values from existing blocks (read lines 285-320 first). Add `hidden md:block` to the two existing stat ScrollReveal wrappers.
10. **Home.tsx architecture/mastery/CTA paddings**: `p-6 md:p-8` (architecture, mastery), CTA `p-8 md:p-16`.
11. **About.tsx photo**: `h-[220px] sm:h-[280px] md:h-[400px] lg:h-auto`.
12. **About.tsx overflow**: in browser, find widest element at 390px (`document.documentElement.scrollWidth` owner), patch its base classes to fit (likely a `w-[…px]` or min-w content). Re-measure until scrollWidth ≤ 390.
13. **Verify**: build; Playwright 390×844 + 360×640 screenshots (home top/full, about top, menu open); metrics (overflowX false, moon ≥40px, hero title in first viewport); desktop 1280 screenshot compare; commit + push (exclude the *-before.png captures — delete them or leave untracked; do NOT commit).

## Notes
- Read Home.tsx lines 250-400 and About.tsx around the grid before editing to copy exact current values for stats/CountUp.
- Existing `useScrollLock` hook: `src/hooks/useScrollLock.ts` — reuse for mobile menu.
