# NOIR TABLE — Phase F/G QA Report

Date: 2026-12-20 · Tested on the **production build** (`next start`, Chromium via
playwright-core) · Harness kept at `scripts/qa.mjs` (reusable):
`node scripts/qa.mjs` full matrix, `QA_TEMP=1 node scripts/qa.mjs` for the
temporary-data checks. Final state: **108/108 checks passed**, plus **5/5**
temporary-data checks. `npm run build`, `tsc --noEmit` and `eslint` clean on the
final state.

## SRS acceptance criteria (§9, deployment excluded as Phase I)

| # | Criterion | Status | Evidence |
|---|-----------|--------|----------|
| 1 | Every navigation link works | DONE | 30 links crawled; 16 internal anchors all resolve; no `href="#"`; logo returns to top; active-section highlight verified at About/Menu/Gallery/Contact; `/privacy`, `/terms`, `/icon.svg` return 200; tel:/mailto: well-formed; 6 external links https with `noopener` on `_blank` |
| 2 | Menu category filtering works | DONE | All 7 categories clicked: each shows its own 4 items, exactly one `aria-pressed="true"`; empty-category state exercised with temporary data (see below) |
| 3 | Reservation form validation works | DONE | Empty submit → 5 required errors, focus to first error, `aria-invalid`/`aria-describedby` wired; bad email, bad phone, past date, before-opening time, at-closing time and past-time-today all rejected with specific messages; valid `+92…` and `03xx…` numbers accepted; guests constrained 1–20; success states plainly demo-only/not sent/not confirmed; reset restores form |
| 4 | Gallery lightbox works | DONE | Open (labelled "image 1 of 8"), next/prev buttons, ArrowRight/ArrowLeft, Escape, backdrop click, background scroll lock/unlock, focus to close button on open, focus returned to trigger on close, Tab focus trapped inside dialog (fixed in this phase) |
| 5 | Mobile navigation works | DONE | Hamburger below 1024px, full nav at/above; menu opens with `aria-expanded`, closes on Escape and on link selection with smooth scroll |
| 6 | All sections responsive | DONE | 320/375/430/768/1024/1440px: zero horizontal overflow at every width (320px defect found and fixed, see below), hero headline inside viewport, nav mode correct, screenshots inspected at 320/375/768/1440 |
| 7 | No visible broken images | DONE | All 20 `<img>` elements loaded (`naturalWidth > 0`) after realistic scroll; every image has an alt attribute (1 intentionally decorative `alt=""` location-preview background); source images total 2.6 MB, largest hero 544 KB, served optimised via next/image — nothing egregious |
| 8 | No console errors | DONE | Zero console errors, page errors, failed requests and ≥400 responses on `/`, `/privacy`, `/terms`, and at every responsive width |
| 9 | No horizontal scrolling | DONE | `scrollWidth == innerWidth` at all six widths on final build |
| 10 | Deployed public demo URL | NOT DONE | Phase I — separate decision (Vercel connect step vs GitHub Pages). Set `NEXT_PUBLIC_SITE_URL` at deployment so Open Graph URLs use the real domain instead of localhost |

## Additional checks

- **Opening hours at mocked times** (Playwright clock, Asia/Karachi): Mon 11:00
  closed→opens today 12:00 PM; Mon 13:00 open→closes 11:00 PM; Fri 23:30
  open→closes 12:00 AM; Sat 00:30 closed (midnight boundary correct); Sun 23:59
  open; Mon 00:30 closed. Today row highlighted (`aria-current="date"` + Today
  badge) in every case.
- **Temporary-data checks (5/5, then reverted and hash-verified):** Beverages
  category emptied → empty-state message renders; Monday set closed → row shows
  "Closed", badge "Closed now · opens tomorrow at 12:00 PM", reservation on that
  Monday rejected with "We are closed on Mondays". Data files restored
  byte-identical (sha256 checked), rebuilt, full QA re-run on final state.
- **Accessibility basics:** single h1, no heading-level skips, all form controls
  have associated labels, icon-only buttons labelled, star ratings labelled,
  2px gold focus-visible ring confirmed via real keyboard Tab, mobile tap
  targets all ≥44px tall (fixed in this phase), contrast ratios computed:
  white/noir 18.88:1, muted/noir 9.52:1, muted/surface 8.68:1, gold/noir
  8.44:1, gold/surface 7.70:1, noir/gold 8.44:1, noir/gold-dark hover 5.68:1,
  error red/surface 9.08:1 — all ≥ 4.5:1.
- **Hover/motion:** primary button colour changes on hover; signature dish
  image scales to 1.05 on card hover; `prefers-reduced-motion` disables smooth
  scrolling and hero animation.
- **Metadata:** title, description, Open Graph title/image, favicon and
  `lang="en"` present.

## Defects found and fixed (Phase F/H)

1. **320px horizontal overflow** (`scrollWidth` 365): opening-hours table
   (nowrap times + padding) and location grid (min-content children) were too
   wide. Fixed with `table-fixed`, tighter mobile padding/type, `min-w-0` grid
   children and breakable contact text. Final: `scrollWidth == 320`.
2. **Tap targets under 44px** on mobile: logo (42px), footer phone/email
   (23px), Privacy/Terms links (18px), location contact links (28px). All now
   ≥44px; desktop nav links also raised to 44px.
3. **Lightbox did not trap keyboard focus** despite `aria-modal`: Tab could
   reach page content behind the dialog. Added Tab/Shift+Tab cycling within
   the dialog.

Three initial test failures were harness issues, not site defects, verified by
diagnosis: logo smooth-scroll needed longer to arrive from page bottom (works),
hover zoom uses the CSS `scale` property in Tailwind v4 (works, 1.05), and
lazy images need a realistic scroll pace to load (all load).

## Open items (no design decision guessed)

- Phase I deployment route + `NEXT_PUBLIC_SITE_URL` (criterion 10).
- Location section remains a preview panel with real Google Maps links (embed
  was blocked in the build environment) — live embed is a small swap after
  deployment if Basit prefers it.
- Social links point at platform homepages as labelled demo placeholders until
  real handles exist.

## Screenshots

- `docs/screenshots/phase-g-desktop.png` (1440px full page)
- `docs/screenshots/phase-g-mobile.png` (375px full page)
- `docs/screenshots/phase-g-320.png` (320px hero), plus
  `phase-g-{320,768}-{hero,menu,gallery,reservation}.png`

**Verdict: ready for Phase I deployment** once Basit chooses Vercel or
GitHub Pages. No known functional, responsive or accessibility defects remain
in the tested matrix.
