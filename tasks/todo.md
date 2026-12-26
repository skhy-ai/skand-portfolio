# Task Checklist: Commercial Repositioning (14-Day Site Fix)

Plan: `tasks/plan.md` · ADR: `docs/decisions/0001-commercial-vs-labs-boundary-and-pricing.md`
**Gate-2 revision 2026-12-21 (round 1): approval = "Revise plan first" — NOT approved yet, Stage 3 NOT authorised, ADR stays Proposed. Q-B decided (`contact@skand.systems`), Q-E decided (2 demos), Q-A reframed (portfolio/"what's possible", Decision 4 intact), Q-C/Q-D/Q-F open.**
Verification commands (from `package.json:9-16`): `npm test` · `npm run build` · `npm run lint`
Effort: S = 1–2 files · M = 3–5 files · L = 5–8 files. Each task records exact `file:start-end` slices.
Read rule for implementer: read edited regions in ≤150-line segments (`read-segment`), never whole files >150 lines.

## Sprint A — Days 1–4

- [ ] **T1 / Slice 1 — SSOT foundation** (Days 1–2, M) · Depends: none
  - `src/lib/company-info.ts:1-60` — primary email → **`contact@skand.systems` (Q-B DECIDED)**; old `contact@skhy.systems`/`contact@skhysignal.com` removed/replaced as primary; provision+DNS-verify (SPF/DKIM/DMARC + test) before publishing to routes; any redirect = non-code G6
  - `src/lib/company-info.ts:260-399` — add Decision-3 ladder (RM9,800 fixed/3wks · MVP from RM24,800 · retainer RM1,500/mo · audit RM2,800 · RM1,500/5-day prototype credited); preserve existing field names/types this slice
  - `src/lib/company-info.ts:62-160` — per-entry portfolio-display classification `commercial-case | portfolio-example | Labs-only (Sibling/internal only) | remove-pending-legal` (default `remove-pending-legal` until legal Q-F labels each) for aimiddleware.io L66-81 (Sibling), Skhy AI L84-101 (Sibling), Swarn L104-119 (**Client, external**), GeoHy L122-139 (**Client, external**), SecureShieldPQ L142+ (Sibling); add separate `separateCompanies[]` array shell here (adjacent to `clients[]`, same entry fields + classification — Stratoforge goes here in T5, NOT into `clients[]`)
  - `src/lib/company-info.ts:499-504` — enterpriseNotice reframed to Labs/legal-pending
  - Verify: `npm test` · `npm run build` (additive — old consumers untouched)

- [ ] **T2 / Slice 2 — Homepage one offer** (Days 2–3, M) · Depends: T1
  - `src/routes/index.tsx:508-540` — delete hardcoded 25%/Tier/"From RM8,500+"; single RM9,800 + one CTA
  - `src/routes/index.tsx:450` — `pricing.core.slice(0,3)` remapped/removed (no price menu); compact "what's possible" portfolio strip ONLY below the commercial offer, legal-cleared `portfolio-example` entries only (omit strip if none cleared)
  - `src/routes/index.tsx:574` — defence copy removed from homepage hero/offer (Decision 4); no GeoHy/Swarn subject matter in hero/pricing/CTA
  - Verify: `npm test` · `npm run build` · grep no `25%|RM8,500|Tier` in index.tsx · manual `/`

- [ ] **T3 / Slice 3 — Services rebuild + delete Christmas SSOT** (Days 3–4, M) · Depends: T1, T2
  - `src/routes/services.tsx:88-212` — Christmas block deleted → prototype/sprint offer
  - `src/routes/services.tsx:239` — core map → Decision-3 ladder; agency white-label/overflow section (Decision 2)
  - `src/routes/services.tsx:301-371` — enterprise/addons maps removed/reframed; AI middleware = implementation services only
  - `src/lib/company-info.ts:423-496` — `christmasOffer` deleted (consumers gone)
  - `src/lib/company-info.ts:400-421` — `enterpriseAddons` reframed/deleted per Decision 4/legal
  - `src/lib/company-info.ts:260-399` — old `pricing.enterprise` finally replaced
  - Verify: `npm test` · `npm run build` · `npm run lint` · grep no `christmasOffer|18,375|25,275|RM5,400`

### ✅ Checkpoint A (end Day 4)
- [ ] Tests pass, build + lint clean · grep sweep clean · human reviews `/` + `/services`

## Sprint B — Days 5–9

- [ ] **T4 / Slice 4 — Work: commercial cases + "What's possible" portfolio strip + Labs (sibling/internal only)** (Days 5–6, L) · Depends: T1, Checkpoint A, legal disposition (Q-F)
  - `src/routes/work.tsx:32-73` — render by SSOT display classification into 3 separated bands: `commercial-case` front / `portfolio-example` strip / `Labs-only` (Sibling/internal R&D only)
  - `src/routes/work.tsx:204`, `:423`, `:453-550`, `:792` — blocks redistributed per legal label; portfolio cards = preview + truthful relationship + web-outcome caption + link, separated from pricing/CTA; commercial CTA close only
  - Relationship truth (fixed): aimiddleware.io/Skhy AI/SecureShieldPQ = `SKAND Sibling Company`; **GeoHy + Swarn = `Client` (external — NOT internal/Labs-owned; portfolio-example or omit only, never Labs)**; Stratoforge = `Separate Company` (T5)
  - `src/lib/company-info.ts:62-160` — classification consumed; `src/lib/company-info.ts:499-504` — final notice wording
  - Verify: `npm test` · `npm run build` · manual `/work` · per-entry disposition recorded for every site (aimiddleware, Skhy/skhy.systems, GeoHy/geohy.com, Swarn/swarncapital.com, SecureShieldPQ/shieldpq.com, Vidur, Stratoforge)

- [ ] **T5 / Slice 5 — Stratoforge (Separate Company, portfolio-example candidate) hard gate + `separateCompanies[]` entry** (Days 5–6, gated) · Depends: T1, T4 ⚠️ HARD GATE
  - Category DECIDED: separate independent company — NOT a SKAND client, NOT sibling-brand case study. NON-CODE first (all four): (1) **builder claim** — SKAND designed/built the *website* (never imply SKAND delivered the spaceplane; no builder claim → no SKAND-work portfolio entry), (2) exact separate-company wording, (3) listing/link permission, (4) permitted `previewImage` (`/images/websites/stratoforge-preview.png` pattern; wireframe email-gated, no scraping) + legal display label. Any missing → omit until legal clears (Day-10 fallback)
  - `src/lib/company-info.ts:62-160` — one entry in NEW separate `separateCompanies[]` array (T1 shell; NOT `clients[]`), exact shape `id,name,relationship,url,domain,tagline,category,summary,highlights,image,previewImage`; `relationship: "Separate Company" as const` (never `Client`/`SKAND Sibling Company`; type array independently instead of widening `clients[]`); display = legal-assigned (expected `portfolio-example`); caption web-outcome only; verified facts only (ABEP spaceplane, ≤50kg compact T/D>8, ≤250kg endurance T/D>12, multi-year VLEO, remote sensing/debris/life-extension, in development/coming soon, contact@stratoforge.space)
  - `src/routes/work.tsx:32-73` + `:423` — renders ONLY in separated "What's possible" portfolio strip, labelled Separate Company; NEVER commercial case study/testimonial. `src/routes/index.tsx:450` region only inside compact below-offer strip, if used
  - Verify: `npm test` · `npm run build` · manual `/work` portfolio strip + link · grep: no Client/Sibling relationship for Stratoforge

- [ ] **T6 / Slice 6 — Apps: 2 decided demos front, GeoHy simulator de-featured** (Days 7–8, M) · Depends: T1, T4 · **Q-E DECIDED**
  - `src/routes/apps.tsx:41-186` — featured GeoHy simulator removed from front (NOT a SKAND Labs-owned product feature; GeoHy = external `Client` website — at most a link to its legal-labelled `/work` portfolio-example card); **Demo 1 checkout/subscription + Demo 2 booking/SaaS-lite dashboard (decided)**, existing patterns only, no new apps
  - `src/routes/apps.tsx:91`, `:692` — sovereign copy removed/reframed
  - `src/lib/company-info.ts:62-160` — classification consumed
  - Verify: `npm test` · `npm run build` · manual `/apps`

- [ ] **T7 / Slice 7 — Contact retarget + terms** (Day 9, M) · Depends: T1, T3 · Q-B decided (`contact@skand.systems`, publish only after T1 verification)
  - `src/routes/contact.tsx:436` — defence/sovereign audience → MY/SEA transactional + agency buyers
  - `src/routes/contact.tsx` CTA/form region (locate via grep; ≤150-line segments only) — RM1,500/5-day prototype credited, 50% upfront, email from SSOT
  - `src/lib/company-info.ts:1-60` — consumed, not hardcoded; `src/lib/interest.ts` only if form contract changes (then T9 updates its test)
  - Verify: `npm test` (interest-form) · `npm run build` · manual `/contact`

### ✅ Checkpoint B (end Day 9)
- [ ] Tests/build/lint clean · manual `/work` `/apps` `/contact` · legal labels (incl. GeoHy/Swarn external-Client) + Stratoforge builder-claim status reported, gaps explicit

## Sprint C — Days 10–14

- [ ] **T8 / Slice 8 — SEO/JSON-LD alignment** (Days 10–11, S) · Depends: T1, T4, T7
  - `src/routes/__root.tsx:111`, `:131` — keywords/meta → commercial intent; Labs terms only if legal-approved
  - `src/routes/__root.tsx:159-197` — JSON-LD: transactional services + decided `contact@skand.systems`; no 25%/RM8,500+; portfolio/Labs entities only if legal-approved and never as offered services
  - `src/routes/__root.tsx:358` — canonical/secondary mention aligned
  - Verify: `npm test` · `npm run build` · JSON-LD parse check · grep review

- [ ] **T9 / Slice 9 — Tests** (Days 11–12, M) · Depends: T1–T8 (assert shipped state)
  - `src/test/app-routing.test.tsx` (45 lines) — routes resolve; new price present; no 25%/Christmas/Tier; no defence audience copy where renderable
  - `src/test/interest-form.test.ts` — prototype/50% terms + exact `contact@skand.systems` (Q-B decided) if contract changed
  - `src/lib/company-info.ts:1-60`, `:260-399`, `:423-496`, `:62-160` — data assertions: RM9,800/RM24,800/RM2,800/RM1,500 contexts, no `christmasOffer`, primary email exactly `contact@skand.systems`; Stratoforge iff gates cleared AND in `separateCompanies[]` (`"Separate Company"`, absent from `clients[]`); **GeoHy+Swarn `relationship === "Client"` and in NO internal/Labs-owned list**; aimiddleware/Skhy/SecureShieldPQ = `SKAND Sibling Company`; display classifications = legal-approved set with `Labs-only` = Sibling/internal only
  - Verify: `npm test` · `npm run build` · spot-check a deliberate revert fails

- [ ] **T10 / Slice 10 — Trust polish (content-gated)** (Days 12–13, S) · Depends: T2, T4, Q-C, Q-D
  - `src/routes/index.tsx:450` region — team/process/guarantee from SSOT (user-supplied only; role-only fallback, no invented people)
  - `src/routes/work.tsx:453-550` — honest case studies (sourced metrics only) + portfolio captions = web outcomes only (conversion/booking/subscription/dashboard; GeoHy/Swarn captions never hydrogen/sovereign subject claims, never imply SKAND is that vendor)
  - `src/lib/company-info.ts:1-60` — new fields only for verbatim user-supplied content
  - Verify: `npm test` · `npm run build` · claim-by-claim manual read

- [ ] **T11 / Slice 11 — Final cleanup + sweep** (Days 13–14, S) · Depends: T1–T10
  - `src/lib/company-info.ts:260-399`, `:400-421`, `:499-504` — deprecated remnants deleted/finalised
  - Sweep `index.tsx:508-540`, `services.tsx:88-212`, `contact.tsx:436`, `__root.tsx:111,131,159-197,358` + full `src/`
  - Verify: `grep -rn "25%|christmasOffer|RM8,500|RM5,400|18,375|25,275|contact@skhy.systems|contact@skhysignal.com|defense agencies, sovereign" src/` → zero live published matches (old `skhy.systems` as legal-cleared portfolio *website name* is distinct from old email) · labelling sweep: displayed relationship = SSOT for every entry, **no Client/Sibling label unless SSOT says so, GeoHy/Swarn = external `Client` only (never internal/Labs-owned), Stratoforge = Separate Company only** · `npm test` · `npm run build` · `npm run lint` · manual pass all 5 routes

### ✅ Checkpoint C / Ship gate (Day 14)
- [ ] All criteria met or deferred with sign-off · ADR-0001 stays Proposed until Gate-2 **re-approval** (round-1 = "revise first", not approval) · hand off to arch-graph-review (Stage 3) only after re-approval

## NON-CODE Go-To-Market (Decision 6) — clearly non-code, parallel Days 1–14

- [ ] **G1** Prototype offer copy approved (RM1,500/5-day, credited, 50% upfront) — blocks T3/T7 copy finalisation
- [ ] **G2** Warm-network list built (named contacts, last-touch, per-contact angle) — Days 1–5
- [ ] **G3** LinkedIn outbound sequence outlined (connect → problem-led → prototype → call) — Days 3–7
- [ ] **G4** Agency criteria + outreach tracker: 10–20 MY/SG agencies (overflow/white-label appetite) — Days 3–10
- [ ] **G5** Contract/CTA terms legal-checked (50% upfront, RM9,800 scope-change rule, retainer/audit scope) — draft Day 2
- [ ] **G6** Chases started Day 1 (NON-CODE): provision+DNS-verify decided `contact@skand.systems` before publishing + decide old-address redirects (non-code ops) · Stratoforge builder claim + exact wording + permission + preview asset · legal owner + per-site display labels (incl. GeoHy/Swarn external-Client portfolio disposition) (critical path for T1/T4/T5/T7/T8)

## Open Gate-2 Questions (see plan.md for full text + recommendations)

- [ ] **A** *(OPEN, narrowed)* Stratoforge + each existing site: **builder claim?** exact separate-company wording? listing permission? permitted `previewImage` (`/images/websites/stratoforge-preview.png` pattern)? legal display label per site? (GeoHy/Swarn fixed `Client` external; aimiddleware/Skhy/SecureShieldPQ fixed `SKAND Sibling Company`; Stratoforge fixed `Separate Company`) — unverified → omit until legal clears
- [x] **B** *(DECIDED round 1)* Mailbox = **`contact@skand.systems`**; old `contact@skhy.systems`/`contact@skhysignal.com` removed as primary (provision+DNS-verify task remains in T1/G6; redirects non-code)
- [ ] **C** Named team/photos supplied, or role-only fallback approved? (no fabricated people) *(OPEN)*
- [ ] **D** Guarantee exact wording approved? (recommended: narrow fixed-scope sprint guarantee; no money-back unless approved) *(OPEN)*
- [x] **E** *(DECIDED round 1)* 2 demos = **Demo 1 checkout/subscription + Demo 2 booking/SaaS-lite dashboard**, existing UI patterns only (T6 stands)
- [ ] **F** Legal owner named + per-entry deadline (Day 5) assigning each site `commercial-case | portfolio-example | Labs-only (Sibling/internal only) | remove-pending-legal`? *(OPEN)*
