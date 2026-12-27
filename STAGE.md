# Stages

## Active
- Stage: NaijaPrep v1.2.0 portfolio refresh
- Goal: portfolio presents shipped NaijaPrep v1.2.0 (badge, APK link, copy)
- Files in play: src/pages/NaijaPrep.tsx, src/data/projects.ts
- Evidence: `npm run build` → `tsc -b` OK, vite build OK (built in 19.76s); release URL `releases/latest/download/NaijaPrep-v1.2.0.apk` HTTP 200 → redirects to NaijaPrep-v1.2.0.apk (31,000,055 bytes)
- Next step: verified — live https://jonworld.vercel.app serves bundle index-CwdLwj3j.js containing `v1.2.0` and `NaijaPrep-v1.2.0.apk` link (no v1.1.3 APK link). Stage complete; nothing pending.
- Blockers: None.
- Last update: 2026-12-27
- History: #4 SEO/GEO/geo pass (done 2026-12-27), #3 NaijaPrep v1.2.0 refresh (active), #2 NaijaPrep v1.1.3 refresh (done 2026-12-27), #1 NaijaPrep v1.1.2 refresh (done 2026-12-26)

## Notes
- CV files still describe NaijaPrep without a version string — no CV change required for v1.2.0 unless the owner asks.
