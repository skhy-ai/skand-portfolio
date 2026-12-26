# Implementation Plan: Commercial Repositioning — Transactional Platforms (14-Day Site Fix)

> **Stage:** arch-graph-planner Stage 2 (User Gate 2) — planning only. No `src/` code is written by this plan.
> **Gate-2 revision (2026-12-21, round 1):** User approval = **"Revise plan first" — NOT approved yet; Stage 3 is NOT authorised** by this revision. Recorded answers: **Q-B decided** (`contact@skand.systems`), **Q-E decided** (Demo 1 checkout/subscription + Demo 2 booking/SaaS-lite dashboard), **Q-A reframed** (portfolio/"what's possible" framing below), **Q-C/Q-D/Q-F remain open**. ADR-0001 stays **Proposed** pending re-approval.
> **Graph baseline:** Modules 115 (incl. `.output` noise), Edges 184, Symbols 1354 (`docs/architecture/ARCHITECTURE.md:3`).
> `src/lib/company-info.ts` is the SSOT (in = 7 routes; 10-module impact incl. tests/router, see Risks).
> **Baseline snapshot:** `.build/graph-before.json` verified present 2026-12-21 (copied from `docs/architecture/graph.json`).
> **ADR:** `docs/decisions/0001-commercial-vs-labs-boundary-and-pricing.md` (Status: Proposed pending Gate-2 answers below).

## Overview

Collapse the site from a mixed defence / sovereign-finance / Christmas-discount pitch to a **boutique web-development company** offer — **one buyer / one outcome / one price / one CTA** — in 14 days: transactional platforms (MY/SEA e-commerce, subscription, booking & SaaS-lite — payments incl. FPX/DuitNow/Stripe + auth + dashboard) as the primary offer, white-label/overflow development for MY/SG agencies as the secondary offer, a fixed repricing (no 25% staircase), with defence/GeoHy/sovereign-finance **subject matter separated from the commercial offer** (Labs/R&D or removed pending legal review, Decision 4 intact), and — per the user's Gate-2 portfolio framing — a separated **"Selected websites — examples of what's possible"** gallery/strip on `/work` (compact strip on the homepage only if below the commercial offer) using **existing websites as capability proof** (e.g. aimiddleware.io [Sibling], `stratoforge.space` [Separate Company], and subject to legal disposition the external-client sites geohy.com + swarncapital.com [SSOT `Client` — not SKAND internal offerings] and sibling sites skhy.systems, shieldpq.com). Stratoforge is a **separate company** (not a SKAND client, not a sibling-brand case study) and a portfolio-example candidate only, gated on builder-claim/exact-wording/permission/preview verification (Slice 5, Question A). Portfolio entries are capability evidence, **not** an offer to buy defence/sovereign/deep-tech systems and **not** client testimonials unless verified.

Each numbered slice below is vertical: an SSOT change in `src/lib/company-info.ts` + its consuming route(s) + meta/SEO where applicable + test assertions. The work is ordered SSOT-first (Slice 1), then homepage/services, then work/apps split, then contact/SEO, then team/process/guarantee polish, then final cleanup. Interim states are kept buildable by adding the new SSOT shape before deleting the old one (deletions land in the slice that removes the last consumer). Verification uses the repo's own scripts (`package.json:9-16`): `npm test` (`vitest run`), `npm run build`, `npm run lint`.

## Approved User Decisions (implemented exactly; conflicts flagged)

1. **Primary:** transactional platforms for MY/SEA e-commerce, subscription, booking & SaaS-lite (payments incl. FPX/DuitNow/Stripe + auth + dashboard).
2. **Secondary:** white-label / overflow development for MY/SG agencies.
3. **Reprice:** Launch Platform Sprint **RM9,800 fixed (3 wks)**; MVP **from RM24,800**; retainer **RM1,500/mo**; audit add-on **RM2,800**. **Remove 25% discount / Christmas bundle staircase.**
4. **Separate defence/sovereign subject matter from the commercial offer** (Labs/R&D section/page for genuinely internal/sibling R&D, or remove pending legal review); AI middleware framed as **implementation services, not a product**. **Clarification 2026-12-21:** GeoHy (geohy.com) and Swarn Capital (swarncapital.com) are **external client websites — NOT SKAND internal offerings, NOT Labs-owned, NOT sibling brands** (SSOT `relationship: "Client"`, `company-info.ts:104-119` Swarn, `:122-139` GeoHy — keep that label). Their *subject matter* (geological hydrogen; sovereign/central-bank financing) stays out of the commercial offer per this decision; the *websites* may only appear as labelled external-client portfolio examples (Decision 7 framing).
5. **14-day fix:** one buyer / one outcome / one price / one CTA, **`contact@skand.systems` email (DECIDED Gate-2 round 1, 2026-12-21)**, named team, process, guarantee, honest case studies, 2 demos (**DECIDED: Demo 1 checkout/subscription + Demo 2 booking/SaaS-lite dashboard, existing UI patterns only**).
6. **Fastest motion:** RM1,500 paid 5-day prototype credited to sprint; warm network + LinkedIn outbound + 10–20 agency partners; 50% upfront. (Non-code GTM list at the end of this plan, marked NON-CODE.)
7. **Stratoforge + portfolio framing (Gate-2 revision 2026-12-21, supersedes plain "Labs strip or omit"):** User wording verbatim in substance: *"the idea is to portray that we have website development boutique company offering and we are using our existing websites as portfolio to show what's possible."* `stratoforge.space` is a **SEPARATE COMPANY** — independent, **not a SKAND client, not a SKAND sibling-brand case study** — and a **portfolio-example candidate** in the separated "Selected websites — examples of what's possible" strip (`separateCompanies[]`, `relationship: "Separate Company"`). Verified live 2026-12-21: ABEP-powered spaceplane; ≤50 kg compact (T/D > 8) and ≤250 kg endurance (T/D > 12); multi-year VLEO; missions remote sensing / debris removal / satellite life extension; status in development / coming soon; `contact@stratoforge.space`; wireframe gated by email. **Remaining verification (T5 hard gate, narrowed): builder claim (SKAND designed/built the *website* — not the spaceplane), exact separate-company wording, listing permission, permitted `previewImage`. Unverified/impermissible → omit until legal clears.**

### Conflicts flagged at Gate 2 (do not silently resolve)

- **Decision 7 (portfolio framing) vs Decision 4 (separation) — reconciled, neither dropped:** Decision 4 stays intact — defence/sovereign/deep-tech **subject matter, offers, pricing and audiences** stay out of the homepage hero, Services pricing/addons, Contact audience copy, and commercial SEO; being a portfolio piece does not make SKAND a hydrogen/defence/sovereign-finance vendor. What the Gate-2 portfolio framing adds is narrower: the *websites themselves* may be shown in a visually/legally separated **"Selected websites — examples of what's possible"** strip (on `/work`; compact homepage strip only below the commercial offer), captioned by **web outcomes only** (site/dashboard/booking/conversion capability), as boutique capability proof — not as an offer to buy the underlying systems, and not as testimonials unless verified. **Per-entry truth (hard labelling):** aimiddleware.io = `SKAND Sibling Company`, Skhy AI = `SKAND Sibling Company`, SecureShieldPQ = `SKAND Sibling Company`, **GeoHy = `Client` (external — not internal/Labs-owned/Sibling)**, **Swarn Capital = `Client` (external — not internal/Labs-owned/Sibling)**, Stratoforge = `Separate Company` (`separateCompanies[]`, not `clients[]`). `Labs-only` disposition is reserved for genuinely internal/sibling R&D (e.g. Skhy AI/Vidur, SecureShieldPQ) subject to legal Q-F — GeoHy/Swarn are never swept into Labs ownership. Every entry carries its legal-owned display disposition (`commercial-case | portfolio-example | Labs-only | remove-pending-legal`) and truthful relationship; unverified entries are omitted until legal clears. **Residual risk (explicit):** portfolio breadth (aerospace/defence-looking sites) could dilute the one-buyer message — mitigation is placement below the offer/fold, separated strip headings, and web-outcome captions that never lead with deep-tech/defence claims (see Slice 4 + Risks).
- **Decision 3 vs existing tests/content:** removing the Christmas staircase (`company-info.ts:423-496`) and old enterprise prices will break any test/content expecting Tier prices — Slice 9 updates those assertions deliberately (see Risks).
- **Decision 5 `@skand.systems` — DECIDED `contact@skand.systems` (Gate-2 round 1):** no mailbox is confirmed to exist yet. Publishing before DNS/mailbox provisioning risks lost mail. Slice 1 includes the provision/verify gate; old `contact@skhy.systems` / `contact@skhysignal.com` are removed/replaced as primary (any redirect is a non-code task, G6).

## Architecture Decisions

- **SSOT-first, additive-then-delete migration** in `company-info.ts` so the build stays green between slices: add new pricing/contact/Labs fields first; delete `christmasOffer` etc. only in the slice that removes its last route consumer.
- **No new route in the 14-day window (default):** Labs/R&D is a filtered section/strip on the existing `work.tsx` (and a demoted subsection on `apps.tsx`), not a new `/labs` route. A new route would churn `routeTree.gen.ts`/`router.tsx`/routing tests and compete with the 14-day deadline; it can be promoted after legal review (ADR alternatives).
- **No new heavy demo apps (Q-E DECIDED 2026-12-21):** Demo 1 checkout/subscription + Demo 2 booking/SaaS-lite dashboard, reusing existing transactional-relevant UI patterns in `apps.tsx`. No new backend, no new simulator.
- **Portfolio strip ≠ commercial offer:** "Selected websites — examples of what's possible" is capability proof for the boutique, placed on `/work` (compact homepage strip only below the commercial offer), visually/legally separated from transactional offer + pricing + CTA. Defence/sovereign/deep-tech subject matter never appears in hero, Services pricing, or Contact audience copy (Decision 4); per-entry `commercial-case | portfolio-example | Labs-only | remove-pending-legal` disposition is legal-owned (Q-F), with `Labs-only` restricted to genuinely internal/sibling R&D.
- **Honest labelling (hard rule):** every portfolio entry displays its SSOT relationship truthfully — aimiddleware.io/Skhy AI/SecureShieldPQ = `SKAND Sibling Company`; GeoHy/Swarn Capital = `Client` (external sites, not SKAND internal offerings); Stratoforge = `Separate Company`; internal demos labelled as demos. "Website designed/built by SKAND" may be claimed only after builder-claim + permission + preview-asset verification per entry (T5 gate for Stratoforge; same rule for every existing site). No entry is labelled Client/Sibling unless SSOT says so; GeoHy/Swarn are never reclassified internal/Labs-owned/Sibling.
- **AI middleware = implementation services:** copy framed as integration/implementation engagements; Visium/Vidur/sovereign enterprise framing (`company-info.ts:400-421`, `:499-504`) is reframed or removed from commercial surfaces, held only in Labs pending legal.
- **No fabricated claims:** team names/photos, guarantee terms, case-study metrics, and the exact Stratoforge separate-company wording are published only when supplied/verified (Open Questions A, C, D, F). Stratoforge is categorised `Separate Company` — never `Client`, never a sibling-brand case study. Placeholders must be visibly role-only, never invented people.

## Task List (vertical slices, SSOT-first)

Effort: **S** = 1–2 files, **M** = 3–5 files, **L** = 5–8 files. Every slice lists exact `file:start-end` slices from the graph/grep evidence. Before editing any file, the implementer reads that slice (≤150 lines) via the arch-graph `read-segment` command — never a whole file >150 lines.

---

### Sprint A — Days 1–4: SSOT foundation + homepage + services

#### Slice 1 — SSOT foundation: decided contact email, new price ladder, portfolio-display classification, Separate Companies array shell (Days 1–2, M)

**Description:** Add the new commercial truth to the SSOT *without* breaking existing consumers: **`contact@skand.systems` primary email (Q-B DECIDED)**, the Decision-3 price ladder as the new canonical pricing content, a per-entry **portfolio-display classification** usable by `work.tsx`/`apps.tsx`/`index.tsx` filters — `commercial-case | portfolio-example | Labs-only | remove-pending-legal` — and a new **`separateCompanies[]` array shell** for Stratoforge (values gated by Slice 5 verification; Stratoforge is **not** added to `clients[]`). Old `christmasOffer`/enterprise content is **not** deleted here — Slice 3 deletes it once consumers are migrated.

**Files / exact slices:**
- `src/lib/company-info.ts:1-60` — `contact.primaryEmail` (currently `contact@skhy.systems`, L51; secondary `contact@skhysignal.com`) → **`contact@skand.systems` (DECIDED, Q-B round 1)**. Old `contact@skhy.systems`/`contact@skhysignal.com` are removed/replaced as primary (no longer published as contact addresses); any mailbox redirect/forward is a **non-code** provisioning task (G6), not a code fallback. Provision + DNS-verify (SPF/DKIM/DMARC + test send/receive) **before** routes publish the new address (Slices 7–9).
- `src/lib/company-info.ts:62-160` — `clients[]` shapes: aimiddleware.io L66-81, Skhy AI (defence) L84-101, Swarn Capital (sovereign finance) L104-119, GeoHy L122-139, SecureShieldPQ L142+. Add/confirm the portfolio-display classification field (new field if the current shape lacks one — implementer confirms from this slice) with values **`commercial-case | portfolio-example | Labs-only | remove-pending-legal`** so routes can filter: commercial case studies front; portfolio-examples only in the separated "what's possible" strip; Labs-only behind the Labs boundary; remove-pending-legal nowhere until legal assigns a label. **Relationship truth per entry (do not change): aimiddleware.io = `SKAND Sibling Company` (L66-81), Skhy AI = `SKAND Sibling Company` (L84-101), SecureShieldPQ = `SKAND Sibling Company` (L142+), GeoHy = `Client` — external, NOT internal/Labs-owned (L122-139), Swarn Capital = `Client` — external, NOT internal/Labs-owned (L104-119).** `Labs-only` may only be assigned to genuinely internal/sibling R&D entries (Sibling-labelled); GeoHy/Swarn must never receive `Labs-only`-as-owned. Default every existing entry's *display* to `remove-pending-legal` until legal (Q-F) assigns otherwise — do not guess display labels (relationships above are fixed SSOT truth, not guesses). **Also in this slice: add the separate `separateCompanies[]` array** (adjacent to `clients[]` in the same 62-160 region, typed with the same entry fields + the same display classification) **so commercial client work vs separate-company portfolio stays clean — Stratoforge must not be inserted into `clients[]`.** Only the array/type shell is added here; the Stratoforge entry itself is drafted/published in Slice 5 after verification.
- `src/lib/company-info.ts:260-399` — `pricing.core` (web-dev RM3,000 L265, Stripe RM1,200, database RM1,800, auth RM1,200) + `pricing.enterprise` (RM8,500+ etc. L323-399): introduce the Decision-3 ladder — Launch Platform Sprint **RM9,800 fixed / 3 weeks**; MVP **from RM24,800**; retainer **RM1,500/mo**; audit add-on **RM2,800**; RM1,500 paid 5-day prototype credited to sprint. Preserve the existing TS field names/types in this slice (read 260-399 in ≤150-line segments first); only values/copy change unless a type change is applied to **all** consumers in the same slice.
- `src/lib/company-info.ts:499-504` — `openSource.enterpriseNotice` (defence/Vidur/sovereign finance): reframe wording to Labs/legal-pending (final disposition in Slice 4/11), remove from commercial framing.

**Acceptance criteria:**
- [ ] `grep -rn "contact@skand.systems" src/lib/company-info.ts` returns the decided primary; old `contact@skhy.systems`/`contact@skhysignal.com` no longer primary/published; DNS/mailbox provision-or-verify step recorded done or explicitly blocking — the address is not published to routes until verified (redirect, if any, tracked as non-code G6).
- [ ] New ladder strings (`RM9,800`, `RM24,800`, `RM1,500/mo` retainer, `RM2,800`) exist in SSOT; 5-day RM1,500 prototype + credited-to-sprint wording exists.
- [ ] Every `clients[]`/`separateCompanies[]` entry carries a portfolio-display value (`commercial-case | portfolio-example | Labs-only | remove-pending-legal`) from SSOT data alone; no entry is guessed into a public label pre-legal.
- [ ] Build/test still green with old consumers untouched (additive migration).

**Verification:** `npm test`; `npm run build`; manual `grep` for old primary email in `company-info.ts` contact block only.
**Dependencies:** None. **Must precede Slices 2–4, 6–8.**

#### Slice 2 — Homepage: one buyer / one outcome / one price / one CTA (Days 2–3, M)

**Description:** Collapse the homepage to the Decision-1/3/5 offer. Remove all hardcoded discount/enterprise pricing and defence copy; the single price shown is the Launch Platform Sprint and the single CTA is the RM1,500-prototype/contact path. A compact "Selected websites — examples of what's possible" strip may appear **only below the commercial offer** (never in hero/proof/CTA flow), rendered from SSOT `portfolio-example` entries in Slice 4/5 — if legal has not cleared any entry by then, the strip is omitted entirely rather than filled with uncleared sites.

**Files / exact slices:**
- `src/routes/index.tsx:508-540` — hardcoded 25% / Tier prices / "From RM8,500+" → replaced by SSOT Launch Sprint price (RM9,800) + prototype CTA. No other price on the homepage.
- `src/routes/index.tsx:450` — `pricing.core.slice(0,3)` map → either removed or remapped to the single-sprint presentation (decide from this slice; do not render a 3-item price menu that reintroduces menu-choice).
- `src/routes/index.tsx:574` — defence copy → removed from homepage (Labs handling in Slice 4).
- `src/lib/company-info.ts:260-399` — consumed new ladder fields from Slice 1 (no new SSOT pricing invented in the route; hardcoded prices in the route are a defect).

**Acceptance criteria:**
- [ ] Homepage hero states one buyer (MY/SEA transactional/E-com/subscription/booking/SaaS-lite operator, incl. FPX/DuitNow/Stripe + auth + dashboard), one outcome, RM9,800 Launch Sprint, one CTA.
- [ ] `grep -n "25%\|RM8,500\|Tier 1\|Tier 2\|Tier 3\|5,400\|7,200" src/routes/index.tsx` → no matches.
- [ ] No defence/sovereign offering copy on the homepage; no defence/GeoHy/sovereign subject matter in hero, pricing, or CTA areas (Decision 4).
- [ ] Any homepage portfolio strip sits below the commercial offer, is headed as website-capability examples, shows truthful SSOT relationship labels, and contains only legal-cleared `portfolio-example` entries (web-outcome captions only).

**Verification:** `npm test`; `npm run build`; manual visual check of `/`.
**Dependencies:** Slice 1.

#### Slice 3 — Services: rebuild around Decisions 1+2+3; delete Christmas/enterprise SSOT (Days 3–4, M)

**Description:** Rebuild Services as: primary transactional platforms → secondary white-label/overflow for agencies → the fixed price ladder (incl. prototype, audit add-on, retainer, 50% upfront) → AI middleware as implementation services only. In this same slice, delete the now-unconsumed Christmas SSOT and reframe/remove the sovereign enterprise addons.

**Files / exact slices:**
- `src/routes/services.tsx:88-212` — Christmas 25% offer block → deleted; replaced by prototype/sprint offer presentation.
- `src/routes/services.tsx:239` — core map → new Decision-3 ladder from SSOT.
- `src/routes/services.tsx:301-371` — enterprise/addons maps → removed from commercial Services; any retained items (e.g. audit add-on RM2,800) presented under the new ladder; sovereign addons move to Labs pending legal (Slice 4) or are deleted per legal owner.
- `src/lib/company-info.ts:423-496` — `christmasOffer` 25% staircase (Tier1 RM5,400 was 7,200; Tier2 RM18,375+; Tier3 RM25,275+) → **deleted** (last consumers removed above).
- `src/lib/company-info.ts:400-421` — `enterpriseAddons` (sovereign AI chatbots, DAST, zero-cloud-egress, 24/7 SLA) → reframed as implementation-services line items or deleted per Decision 4/legal; must not remain as a front-door sovereign menu.
- `src/lib/company-info.ts:260-399` — if Slice 1 kept old `pricing.enterprise` entries for compatibility, remove/replace them here (final Decision-3 shape).

**Acceptance criteria:**
- [ ] `grep -rn "christmasOffer\|25%\|18,375\|25,275\|RM5,400" src/lib/company-info.ts src/routes/services.tsx src/routes/index.tsx` → no matches.
- [ ] Services shows: Launch RM9,800 fixed/3wks, MVP from RM24,800, retainer RM1,500/mo, audit RM2,800, RM1,500/5-day prototype credited, 50% upfront; secondary agency white-label/overflow section present.
- [ ] AI middleware mentioned only as implementation services, not as a product SKU.

**Verification:** `npm test`; `npm run build`; `npm run lint`; manual check of `/services`.
**Dependencies:** Slices 1–2 (homepage consumer removed first or same commit).

> ### ✅ Checkpoint A (end of Day 4, after Slices 1–3)
> - [ ] `npm test` passes; `npm run build` clean; `npm run lint` clean
> - [ ] `grep -rn "25%\|christmasOffer\|RM8,500" src/routes src/lib/company-info.ts` → no live matches (quoted historical test fixtures, if any, are listed explicitly)
> - [ ] Human reviews homepage + services against Decisions 1–3 before Sprint B

---

### Sprint B — Days 5–9: Work/Labs split, Stratoforge, Apps demos, Contact

#### Slice 4 — Work: commercial case studies + "What's possible" portfolio strip + separated Labs section (Days 5–6, L)

**Description:** Rebuild `work.tsx` in three separated bands driven by the Slice-1 SSOT display classification (`commercial-case | portfolio-example | Labs-only | remove-pending-legal`, legal-owned per Q-F): **(1)** verified honest commercial case studies front (the only band that may carry commercial proof/CTA adjacency); **(2)** a "Selected websites — examples of what's possible" portfolio strip/gallery — existing websites shown as **boutique web-build capability proof**, each with its truthful relationship label and web-outcome captions only, visually/legally separated from pricing/CTA, never implying an offer to buy the underlying defence/sovereign/deep-tech systems and never testimonials unless verified. Candidates by relationship truth: sibling sites aimiddleware.io/skhy.systems/shieldpq.com, **external-client sites geohy.com + swarncapital.com (SSOT `Client` — website portfolio examples only; NOT SKAND internal offerings, NOT Labs-owned)**, and `stratoforge.space` (Slice 5, Separate Company) — every candidate still subject to legal label + builder-claim/permission/preview gates; **(3)** a clearly-labelled **Labs/R&D section for genuinely internal/sibling R&D only** (`Labs-only` entries, e.g. Skhy AI/Vidur, SecureShieldPQ per legal) — GeoHy/Swarn subject matter and entries are **never** placed here as SKAND-owned Labs work — or removal where legal so directs. Entries legal has not labelled stay `remove-pending-legal` = omitted. No new route by default; promotion to a `/labs` route is post-14-day follow-up if legal clears it.

**Files / exact slices:**
- `src/routes/work.tsx:32-73` — portfolio data/selection logic → filter/render by SSOT display classification into the three bands above (no per-route hardcoding of labels).
- `src/routes/work.tsx:204` — defence/sovereign mention(s) → Labs-only band or removed per legal disposition; never in commercial-case or portfolio captions as subject-matter claims.
- `src/routes/work.tsx:423` — section boundaries → strip heading/intro ("Selected websites — examples of what's possible" + capability framing) and Labs heading/intro ("Labs / R&D — work undertaken outside our commercial transactional-platform practice; inclusion pending legal review" or legal-approved wording), each visually separated.
- `src/routes/work.tsx:453-550` — defence/GeoHy/Swarn/Skhy blocks → redistributed per label: `commercial-case` blocks front (verified claims/metrics only); `portfolio-example` entries become compact website-example cards (preview, name, truthful relationship — GeoHy/Swarn cards say `Client`, external — web-outcome caption, outbound link — no deep-tech/defence/sovereign subject-claim copy, no testimonial unless verified, no implication SKAND is a hydrogen/sovereign-finance vendor); `Labs-only` blocks (sibling/internal R&D only — never GeoHy/Swarn as owned) under Labs; `remove-pending-legal` omitted.
- `src/routes/work.tsx:792` — closing/CTA copy → single commercial CTA (prototype), not defence/sovereign audience; portfolio/Labs bands carry no competing CTA.
- `src/lib/company-info.ts:62-160` — display-classification + relationship values consumed here (single source; `separateCompanies[]` entries render in the portfolio strip with `Separate Company` label, never as clients).
- `src/lib/company-info.ts:499-504` — enterpriseNotice final Labs/legal wording applied here if referenced.

**Acceptance criteria:**
- [ ] Band 1 shows only user-confirmed honest commercial case studies; no defence/sovereign/GeoHy case study above the portfolio/Labs boundaries.
- [ ] Portfolio strip contains only legal-labelled `portfolio-example` entries, each truthfully labelled (Client / SKAND Sibling Company / Separate Company / internal demo per SSOT), captioned by web outcomes only, separated from pricing/CTA; no entry implies SKAND offers the underlying defence/sovereign/deep-tech system.
- [ ] Labs section (if legal permits any `Labs-only` retention) is visually/textually separate and carries no commercial CTA/pricing.
- [ ] Per-entry legal disposition recorded (`commercial-case | portfolio-example | Labs-only | remove-pending-legal`) for: aimiddleware.io (Sibling), Skhy AI/skhy.systems (Sibling), GeoHy/geohy.com (**Client, external — portfolio-example or remove only, never Labs-owned**), Swarn Capital/swarncapital.com (**Client, external — portfolio-example or remove only, never Labs-owned**), SecureShieldPQ/shieldpq.com (Sibling), Vidur references, and Stratoforge (Slice 5).

**Verification:** `npm test`; `npm run build`; manual check of `/work` top-to-bottom; `grep -n "defence\|sovereign\|GeoHy" src/routes/work.tsx` reviewed line-by-line against the disposition list.
**Dependencies:** Slice 1 (classification), Checkpoint A, legal disposition (Open Question F — start Day 1 in parallel).

#### Slice 5 — Stratoforge (Separate Company, portfolio-example candidate): builder-claim hard gate, then `separateCompanies[]` entry in "What's possible" strip (Days 5–6 content; publish gated, S if clear / blocked otherwise)

**Description:** **Verification first (non-code subtask), publishing second.** Stratoforge is a **separate company** (independent; not a SKAND client, not a sibling-brand case study). Under the Gate-2 portfolio framing it is a candidate for the separated "Selected websites — examples of what's possible" strip as capability proof of boutique web-build work — **not** a commercial case study/testimonial, and never worded to imply SKAND delivered its spaceplane. Hard gate narrowed to four items: **(1) builder claim** — confirmation SKAND designed/built the *website* (only then may copy say so; if SKAND did not build it, the entry may not be presented as SKAND website work at all); **(2) exact separate-company wording** agreed ("Separate Company" relationship + agreed relation phrase); **(3) listing/link permission** for `stratoforge.space`; **(4) permitted `previewImage`** (`/images/websites/stratoforge-preview.png` pattern; live wireframe is email-gated — no scraping/reuse without permission). Legal must also assign its display label (`portfolio-example` vs `Labs-only` vs omit). Only then publish into Slice 4's portfolio strip (homepage only inside its compact separated strip, if used). If any gate item fails/has not returned by Day 10, omit Stratoforge from the site until legal/permission clears — do not fabricate.

**Files / exact slices:**
- `src/lib/company-info.ts:62-160` — **one entry in the separate `separateCompanies[]` array** (Slice 1 shell; do **not** append to `clients[]`), existing entry shape: `id, name, relationship, url, domain, tagline, category, summary, highlights, image, previewImage`, where `relationship: "Separate Company" as const` and Slice-1 display classification set to the legal-assigned value (expected `portfolio-example` if gates clear). *Type note:* type the new array independently (same fields) rather than widening `clients[]` — widening is only a fallback if a separate array is explicitly refused, keeping the entry segregated by classification/route filter; never label it `Client` or `SKAND Sibling Company`. Caption copy is web-outcome only (e.g. site purpose/preview), not spaceplane claims.
- `src/routes/work.tsx:32-73` — selection renders the `separateCompanies[]` entry **only** in the "What's possible" portfolio strip (per its legal label; not in Band-1 commercial case studies); `src/routes/work.tsx:423` section renders that strip.
- `src/routes/index.tsx:450` region — **only if** the compact homepage strip is used: Stratoforge may appear solely inside that separated below-offer strip (same boundary treatment), never in hero, case-study/testimonial flow, or commercial proof sections.

**Verified facts permitted in copy (2026-12-21, stratoforge.space):** ABEP-powered spaceplane; ≤50 kg compact (T/D > 8) and ≤250 kg endurance (T/D > 12); multi-year VLEO; missions: remote sensing, debris removal, satellite life extension; status in development / coming soon ("IN DEVELOPMENT — COMING SOON"); contact `contact@stratoforge.space`; wireframe gated by email. **Not permitted:** any client/sibling/partner claim, any claim SKAND delivered it as client work, delivery claim, metric, or testimonial framing. Frame only as a separate company in the wider portfolio.

**Acceptance criteria:**
- [ ] Written confirmation on file (owner + date in PR/task notes, not invented in code) of all four: builder claim for the *website*, exact separate-company wording, listing/link permission, permitted preview asset (`/images/websites/stratoforge-preview.png` pattern or company-supplied equivalent) — plus legal's display label for the entry.
- [ ] Entry exists in `separateCompanies[]` (not `clients[]`) with `relationship: "Separate Company" as const`; `grep -n "Stratoforge" src/lib/company-info.ts` shows no `Client`/`Sibling` relationship for it.
- [ ] Entry renders only in the separated "What's possible" portfolio strip on `/work` (and, if used, the compact below-offer homepage strip), truthfully labelled Separate Company, web-outcome caption only; no commercial case study/testimonial, no services/pricing claim, no implication SKAND delivered the spaceplane.
- [ ] `url` = `https://stratoforge.space`, `domain` = `stratoforge.space`; `previewImage` uses only the permitted asset (or a text/typographic card if no asset is permitted — no scraped wireframe).

**Verification:** `npm test`; `npm run build`; manual check of `/work` Separate Companies strip (+ homepage strip if used) + outbound link target.
**Dependencies:** Slices 1 (array shell), 4 (Labs strip). Content verification is a hard gate — code slice must not merge/publish before it clears.

#### Slice 6 — Apps: 2 decided transactional demos front; GeoHy simulator de-featured (Days 7–8, M)

**Description:** Apps becomes the demo surface for Decision 5's "2 demos", reusing existing UI patterns — **no new heavy apps in 14 days**. **Q-E DECIDED (Gate-2 round 1, 2026-12-21): Demo 1 = checkout/subscription, Demo 2 = booking/SaaS-lite dashboard.** The GeoHy simulator feature is removed from the front-demo position (GeoHy is an external `Client` website, not a SKAND Labs-owned product — do not present the simulator as SKAND's own deep-tech offering; geohy.com may separately appear as a labelled external-client `portfolio-example` *website* on Work per Slice 4/legal, and the simulator itself is not a front demo), and sovereign front-door copy is removed.

**Files / exact slices:**
- `src/routes/apps.tsx:41-186` — GeoHy simulator featured block → removed from front feature (omit, or at most a text link to the legal-labelled external-client portfolio-example entry on `/work` — never a SKAND-owned Labs feature); the two decided demos are presented front as Demo 1 / Demo 2 with transactional framing (checkout/subscription; booking/SaaS-lite dashboard) using existing components/patterns already in this file's slice.
- `src/routes/apps.tsx:91` — sovereign copy → removed/reframed to implementation-services or Labs wording.
- `src/routes/apps.tsx:692` — sovereign/defence copy near page end → same disposition.
- `src/lib/company-info.ts:62-160` — GeoHy/demo entries' display classification consumed here (single source; GeoHy = external `Client`, never an internal/Labs-owned classification; no route-local duplication of the split).

**Acceptance criteria:**
- [ ] Exactly 2 front-door demos, both transactional-relevant, both clearly labelled demos (not client claims).
- [ ] GeoHy simulator is not the featured/front item and is not presented as a SKAND-owned Labs product; any GeoHy presence is only the labelled external-Client website portfolio-example on `/work` (if legal-cleared) or omitted.
- [ ] No new backend/service code; `grep` shows no new heavy app scaffolding added by this slice.

**Verification:** `npm test`; `npm run build`; manual check of `/apps`; demos still render without the GeoHy feature.
**Dependencies:** Slices 1, 4 (Labs classification + legal disposition).

#### Slice 7 — Contact: retarget buyer, prototype CTA, 50% upfront terms (Day 9, M)

**Description:** Contact becomes the single conversion point: correct buyer, `@skand.systems` address (from SSOT), RM1,500 paid 5-day prototype credited to the sprint as the primary CTA, 50% upfront stated plainly. The interest-form behaviour/tests must not regress.

**Files / exact slices:**
- `src/routes/contact.tsx:436` — "defense agencies, sovereign institutions…" audience copy → MY/SEA transactional buyers + agencies seeking overflow/white-label capacity.
- `src/routes/contact.tsx` (CTA/form region — implementer locates via `grep -n "interest\|submit\|CTA\|prototype" src/routes/contact.tsx` within ≤150-line segments before editing; do not read the whole file) — CTA copy/pricing terms: RM1,500 5-day prototype credited to Launch Sprint RM9,800; 50% upfront; contact email rendered from SSOT `contact.primaryEmail`.
- `src/lib/company-info.ts:1-60` — email value consumed (no hardcoded email added in the route).
- `src/lib/interest.ts` (63 lines per graph; read in segment if the form contract needs it) — only if CTA copy changes the form's offer fields; any contract change must be reflected in `src/test/interest-form.test.ts` in Slice 9.

**Acceptance criteria:**
- [ ] No defence/sovereign audience copy remains on Contact.
- [ ] Displayed email = SSOT `@skand.systems` primary; prototype + 50% upfront terms visible before/at form submission.
- [ ] Existing interest-form submission behaviour unchanged (or contract change + test update landed together).

**Verification:** `npm test` (esp. interest-form tests); `npm run build`; manual submit-path check on `/contact` (no live send assumed — verify handler wiring only).
**Dependencies:** Slices 1, 3 (canonical terms); Q-B decided (`contact@skand.systems`) — publishing gated on Slice-1 mailbox/DNS verification.

> ### ✅ Checkpoint B (end of Day 9, after Slices 4–7)
> - [ ] `npm test`; `npm run build`; `npm run lint` clean
> - [ ] Manual pass over `/work`, `/apps`, `/contact`: Band-1 commercial vs portfolio strip vs Labs boundaries unambiguous; Stratoforge (if published) appears only in the separated "What's possible" strip, labelled Separate Company
> - [ ] Legal disposition list (Slice 4, incl. each site's display label) and Stratoforge builder-claim/permission status (Slice 5) reported to user — missing items are explicit, not silently shipped

---

### Sprint C — Days 10–14: SEO/meta, tests, trust polish, final cleanup

#### Slice 8 — SEO/structured data alignment in root layout (Days 10–11, S)

**Description:** Align keywords, JSON-LD and canonical/metadata with the commercial boundary: transactional-platform + agency-overflow intent on commercial pages; defence/sovereign/deep-tech subject entities removed from front-door structured data (any retained mention only per legal label — Sibling entries in Labs metadata, GeoHy/Swarn only as external-Client portfolio examples if legal-approved, never as SKAND services or Labs-owned offerings — otherwise removed entirely).

**Files / exact slices:**
- `src/routes/__root.tsx:111` — keywords/meta mention → commercial intent (transactional platforms MY/SEA; FPX/DuitNow/Stripe; booking/SaaS-lite; white-label overflow) ; remove/replace GeoHy/Skhy/Swarn/SecureShieldPQ terms per legal disposition.
- `src/routes/__root.tsx:131` — meta/structured-data mention → same disposition.
- `src/routes/__root.tsx:159-197` — JSON-LD block → Organization/service schema describes Decision-1/2 services + decided `contact@skand.systems` contact; Labs/portfolio-example entities included only if legal-approved (portfolio websites are capability examples, not commercial services — do not list defence/sovereign/deep-tech subjects as offered services).
- `src/routes/__root.tsx:358` — canonical/secondary mention → aligned domain + commercial description (implementer confirms exact node from this slice; do not invent a canonical change).

**Acceptance criteria:**
- [ ] `grep -n "GeoHy\|Skhy\|Swarn\|SecureShieldPQ\|sovereign\|defence" src/routes/__root.tsx` → every remaining match is on the legal-approved labelled list (GeoHy/Swarn only as external-Client portfolio mentions if cleared, never as internal/Labs-owned services), or zero matches.
- [ ] JSON-LD validates as JSON (parse check) and contains no 25%/Christmas pricing and no RM8,500+ offer.
- [ ] Decided `contact@skand.systems` appears consistently with SSOT (and only after Slice-1 verification).

**Verification:** `npm test`; `npm run build`; manual view-source/JSON-LD parse check on `/`.
**Dependencies:** Slices 1, 4 (legal disposition), 7 (canonical email).

#### Slice 9 — Tests: new prices, no-25%, email, Stratoforge, Labs separation (Days 11–12, M)

**Description:** Update/add assertions in the two existing test files only (no e2e infra assumed). Tests that encoded the Christmas staircase are rewritten to the Decision-3 ladder — searched for first, not assumed absent.

**Files / exact slices:**
- `src/test/app-routing.test.tsx` (45 lines, whole-file read permitted) — routing still resolves `/`, `/services`, `/work`, `/apps`, `/contact` after homepage/services/work/apps/contact copy changes; add content assertions where the existing harness supports rendering (new sprint price present; no "25%"/"Christmas"/Tier prices; defence audience copy absent from homepage/contact renders if renderable).
- `src/test/interest-form.test.ts` (97 lines, whole-file read permitted) — prototype/50%-upfront terms if the form contract changed in Slice 7; exact `contact@skand.systems` expectation (Q-B decided), old domains absent as primary.
- `src/lib/company-info.ts:1-60` (email), `:260-399` (prices), `:423-496` (deleted block), `:62-160` (clients + `separateCompanies[]` + display classification) — data-level assertions if the existing tests import SSOT data: RM9,800 / RM24,800 / RM2,800 / retainer+prototype RM1,500 contexts present; `christmasOffer` absent; primary email exactly `contact@skand.systems`; Stratoforge present **iff** Slice 5 gates cleared, asserted in `separateCompanies[]` with `relationship === "Separate Company"` and **absent from `clients[]`**; **GeoHy + Swarn Capital asserted `relationship === "Client"` and absent from any internal/Labs-owned list/classification** (external sites — never Sibling/internal); aimiddleware.io/Skhy AI/SecureShieldPQ asserted `SKAND Sibling Company` per SSOT; every entry's display classification is one of `commercial-case | portfolio-example | Labs-only | remove-pending-legal` and matches the legal-approved set, with `Labs-only` containing only Sibling/internal R&D (never GeoHy/Swarn); no entry is labelled Client/Sibling unless its SSOT `relationship` says so.

**Acceptance criteria:**
- [ ] `grep -rn "christmas\|25%\|5,400\|18,375\|25,275\|8,500" src/test/` → no assertion expects the old offers (historical comments, if any, labelled as such).
- [ ] Full suite green with the new expectations; a deliberate revert of any one new price/email makes the relevant test fail (spot-checked during verification).

**Verification:** `npm test`; `npm run build`.
**Dependencies:** Slices 1–8 (assert the shipped state, not the plan).

#### Slice 10 — Trust polish: named team, process, guarantee, honest case studies (Days 12–13, S; content-gated)

**Description:** Add Decision-5 trust elements **only with user-supplied content** (Open Questions C/D still open): named team (real names/photos supplied by user, or role-only cards — never invented people or stock faces presented as staff), a short process (paid 5-day prototype → 3-week Launch Sprint → MVP → retainer), the approved guarantee wording once Q-D is answered, honest commercial case studies (verified claims only), and final **portfolio-strip captions — web outcomes only** (conversion, booking, subscription, dashboard; sourced metrics only), truthfully relationship-labelled. This slice places approved copy; it does not author claims.

**Files / exact slices:**
- `src/routes/index.tsx:450` region (homepage trust/process placement — implementer locates the section boundary from slice reads; ≤150-line segments) — team/process/guarantee presentation from SSOT fields.
- `src/routes/work.tsx:453-550` — honest-case-study presentation (commercial entries only; metrics only if sourced) + portfolio-strip caption pass (web outcomes only; no deep-tech/defence subject claims; `Separate Company` label intact for Stratoforge).
- `src/lib/company-info.ts:1-60` — new team/process/guarantee SSOT fields **only** for content the user has supplied verbatim (names, roles, approved guarantee sentence). No field is filled with invented values to make the UI look complete.

**Acceptance criteria:**
- [ ] Every named person/guarantee/metric on the site traces to a user-supplied source recorded in task notes; anything unsupplied renders as role-only or is omitted.
- [ ] Process copy matches the priced offers exactly (5-day RM1,500 credited prototype; 3-week RM9,800 sprint; 50% upfront).

**Verification:** `npm test`; `npm run build`; manual read-through of homepage + work for unsupported claims.
**Dependencies:** Slices 2, 4; Open Questions C, D answered (or explicitly deferred with role-only fallback approved at Gate 2).

#### Slice 11 — Final cleanup: delete deprecated SSOT, sweep, full verification (Days 13–14, S)

**Description:** Remove any deprecated SSOT remnants left by the additive migration, sweep all routes for forbidden legacy strings, and run the full verification suite. `.output/`/dist build noise in the graph is **out of scope — do not delete** (see Risks).

**Files / exact slices:**
- `src/lib/company-info.ts:260-399` — any remaining old `pricing.enterprise` entries (RM8,500+ etc.) → deleted/replaced with final Decision-3 shape.
- `src/lib/company-info.ts:400-421` — `enterpriseAddons` final disposition applied (reframed implementation-services items only, or deleted).
- `src/lib/company-info.ts:499-504` — `enterpriseNotice` final Labs/legal wording or deletion.
- `src/routes/index.tsx:508-540`, `src/routes/services.tsx:88-212`, `src/routes/contact.tsx:436`, `src/routes/__root.tsx:111,131,159-197,358` — sweep targets (no edits expected if Slices 2,3,7,8 landed; fix any stragglers here).

**Acceptance criteria:**
- [ ] `grep -rn "25%\|christmasOffer\|Christmas\|RM8,500\|RM5,400\|18,375\|25,275\|contact@skhy.systems\|contact@skhysignal.com\|defense agencies, sovereign" src/` → zero live matches as published contact/offer copy (any surviving match is itemised with a reason, e.g. a Labs/legal-approved historical reference; `skhy.systems` as a *portfolio website name* in a legal-cleared strip is a domain, not the old email — keep the sweeps distinct).
- [ ] Labelling sweep: every rendered portfolio/case entry's displayed relationship equals its SSOT `relationship`; **no entry labelled Client/Sibling unless SSOT says so**; Stratoforge never labelled Client/Sibling and never implies SKAND delivered the spaceplane; **GeoHy/Swarn displayed only as external `Client` (if displayed at all) and in no internal/Labs-owned list**; every displayed entry's classification matches its legal-assigned band.
- [ ] `npm test`, `npm run build`, `npm run lint` all pass from a clean state.
- [ ] Manual pass: `/`, `/services`, `/work`, `/apps`, `/contact` — one buyer/outcome/price/CTA on commercial pages; Labs boundary intact; Stratoforge status matches Slice 5 verification.

**Verification:** the three commands above + manual route pass (recorded in PR notes).
**Dependencies:** Slices 1–10.

> ### ✅ Checkpoint C / Ship gate (Day 14)
> - [ ] All acceptance criteria in Slices 1–11 checked or explicitly deferred with user sign-off
> - [ ] ADR-0001 stays Proposed until **re-approval** after this Gate-2 revision (round-1 approval was "revise plan first", NOT approval; Stage 3 not authorised until re-approved); remaining open items (A narrowed, C, D, F) carried as follow-ups, not buried
> - [ ] Post-edit graph sync handed to arch-graph-review (Stage 3) **only after re-approval** — this plan does not rebuild the graph

## Parallelization

- **Day 1 (parallel, non-code):** legal disposition request (Question F — incl. each existing website's display label), Stratoforge builder-claim/wording/permission/asset verification (Question A narrowed), `contact@skand.systems` provisioning + DNS verification + old-address redirect decision (Q-B decided; G6 non-code), team/guarantee content request (Questions C/D) — all run alongside Slice 1 so content gates don't idle Sprint B/C.
- **Safe to parallelize:** Slice 8 (SEO) prep after Slice 4's legal list; Slice 9 test drafting against Slice-1 SSOT shape (final assertions land in Slice 9); GTM list (below) throughout.
- **Must be sequential:** Slice 1 → 2/3 → 4/6/7 → 11; Slice 5 verification → Slice 5 publishing; Slice 3 consumer removal → `christmasOffer` deletion.

## Non-Code Go-To-Market Checklist (Decision 6) — NON-CODE, no `src/` dependency except where noted

1. **Prototype offer copy (Day 1–2, feeds Slice 3/7):** one-paragraph RM1,500 paid 5-day prototype offer — scope, 5-day deliverable, credited-to-sprint credit, 50% upfront (RM750) mechanics, what happens if they don't proceed. Copy approved by user before it is pasted into `services.tsx`/`contact.tsx` slices.
2. **Warm-network list (Days 1–5):** named list of warm contacts (founders/operators/agencies) with last-touch date and a specific next-message angle per contact; no list, no outbound — build the list first.
3. **LinkedIn outbound sequence outline (Days 3–7):** connection note → problem-led message (MY/SEA payments+auth+dashboard build) → prototype offer → 15-min call CTA. Leader: user. No automated scraping/spam tooling in scope.
4. **Agency partner criteria (Days 3–10):** target 10–20 MY/SG agencies — criteria: active e-commerce/booking/SaaS-lite client work, overflow/white-label appetite, no direct transactional-platform build capacity. Track: contacted / replied / call booked / partner terms (white-label confidentiality, 50% upfront, credit terms).
5. **Terms in contract/CTA copy (Day 2 draft, legal-checked before publish):** 50% upfront on sprint + prototype; RM9,800 fixed sprint scope-change rule; retainer RM1,500/mo scope; audit RM2,800 scope. The website CTA must never promise terms the contract doesn't contain.
6. **Mailbox + verification assets (Day 1 start, NON-CODE):** provision/verify decided **`contact@skand.systems`** + DNS (SPF/DKIM/DMARC, test send/receive) before publishing; set/remove redirects for old `contact@skhy.systems`/`contact@skhysignal.com` as decided (redirects are non-code ops, never a code-side fallback address); send Stratoforge builder-claim/exact-wording/permission/preview requests; send per-website legal disposition requests (aimiddleware.io, geohy.com, swarncapital.com, skhy.systems, shieldpq.com) — these chases are the critical path for Slices 1, 4, 5, 7, 8.

## Risks and Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| `.output/`/dist noise already in graph (115 modules) | Med | Out of scope: do not delete `.output`; plan touches only `src/lib/company-info.ts`, the 5 routes, and 2 test files. Graph counts in benchmarks must exclude `.output` manually. |
| Removing Christmas pricing breaks tests/content expecting it | High | Slice 9 searches tests first (`grep christmas/25%/Tier`), rewrites assertions deliberately; Slice 3 deletes SSOT only after route consumers are removed. |
| `company-info.ts` impact = 10 modules (MarketingFlyerCard, `__root`, apps, contact, index, services, work, routeTree.gen, router, app-routing.test) | High | SSOT-first additive migration (Slice 1); no route-local hardcoding of prices/Labs lists; full test+build at every checkpoint. `work.tsx` affects routeTree/router/test only — no new route by default avoids extra churn. |
| Publishing decided `contact@skand.systems` before mailbox/DNS exists → lost mail | High | Slice 1 provision-or-verify gate (address decided Q-B, existence not assumed); do not merge Slice 7/8 published address until verified. Old-address redirects are non-code (G6), never a published fallback. |
| Stratoforge builder claim/wording/permission/preview never confirmed | Med | Slice 5 hard gate (all four + legal label): no entry published without confirmation; Day-10 fallback is omitting it until legal/permission clears. Category decided (`Separate Company`, separate `separateCompanies[]` array) — never fabricate a builder/client/sibling claim, never imply SKAND delivered the spaceplane, never merge into `clients[]`. |
| Portfolio breadth dilutes one-buyer message (aerospace/defence-looking sites) | Med | Portfolio strip below the commercial offer (never hero), separated heading/boundary, web-outcome captions only (conversion/booking/subscription/dashboard — never deep-tech/defence subject claims), truthful relationship labels; Slice 11 sweep verifies no Client/Sibling label unless SSOT says so. |
| Legal review delays per-website display disposition (incl. external-Client GeoHy/Swarn) | High | Day-1 parallel request (Question F); interim default = `remove-pending-legal` (omitted) for unlabelled entries, Labs-labelled retention only for sibling/internal R&D, no commercial CTA — GeoHy/Swarn never defaulted into Labs ownership (they are external `Client` sites). |
| Team/guarantee/case-study fabrication pressure to "look complete" | High | Slice 10 content gate: user-supplied or role-only/omitted. No invented names, photos, metrics, or money-back promises. |
| Demo scope creep (building new apps) | Med | Slice 6 reuses existing patterns only; Q-E decided (checkout/subscription + booking/SaaS-lite dashboard); new-app building is explicitly out of the 14-day scope. |
| Christmas/enterprise strings survive in JSON-LD or flyer card | Med | Slices 8 + 11 grep sweeps include `__root.tsx` JSON-LD and SSOT; MarketingFlyerCard (SSOT consumer) checked in Slice 11 sweep even though not a primary slice target. |

## Open Gate-2 Questions

> **Gate-2 round-1 record (2026-12-21):** Approval = **"Revise plan first" (NOT approved yet — Stage 3 not authorised; ADR stays Proposed)**. **B decided**, **E decided**, **A reframed** (portfolio/"what's possible" framing, Decision 4 intact), C/D/F still open. Remaining open: A (narrowed), C, D, F. Provisioning/verification *tasks* under decided B/E remain in the slices below.

**A. Stratoforge + existing sites — builder claim, exact wording, permission, preview asset, per-entry display label. (OPEN, narrowed)** *(Category decided: Stratoforge = Separate Company, separate `separateCompanies[]` array — never a client/sibling claim.)*
For Stratoforge confirm: (1) **builder claim** — SKAND designed/built the *website* (only then may copy say "website designed/built by SKAND"; never imply SKAND delivered the spaceplane; if SKAND did not build the site, no portfolio-example entry as SKAND web work); (2) exact separate-company wording agreed with the company; (3) permission to list + link `stratoforge.space`; (4) permitted `previewImage` (`/images/websites/stratoforge-preview.png` pattern or company-supplied asset; live wireframe is email-gated). For **each existing site**: aimiddleware.io = Sibling, skhy.systems/Skhy AI = Sibling, shieldpq.com/SecureShieldPQ = Sibling, **geohy.com + swarncapital.com = `Client` (external — fixed SSOT truth, never internal/Labs-owned/Sibling)** — legal assigns each a display label (**`commercial-case | portfolio-example | Labs-only` [Sibling/internal R&D only, so never GeoHy/Swarn] `| remove-pending-legal`**), truthful relationship label to display, builder claim + permission + preview asset where labelled portfolio-example (GeoHy/Swarn portfolio-example = external-client website example, web-outcome caption only). Placement: separated "What's possible" strip on `/work` (compact below-offer strip on homepage only if used); anything unverified/impermissible is omitted until legal clears. *Recommendation: publish each entry only after its four checks + label are confirmed in writing; otherwise defer that entry beyond Day 14 rather than forcing it in.*

**B. Email — DECIDED (round 1, 2026-12-21): `contact@skand.systems`.** *(Resolved; provisioning task remains.)*
Publish **`contact@skand.systems`** as `contact.primaryEmail`; old `contact@skhy.systems`/`contact@skhysignal.com` removed/replaced as primary. **This plan does not claim the mailbox exists.** Remaining task (Slice 1 + non-code G6): provision mailbox + SPF/DKIM/DMARC, test send/receive **before** publishing in routes; decide/set any old-address redirect as non-code ops.

**C. Named team members/photos.**
Supply real names, roles, and photos (with consent) by Day 3, or approve the fallback: role-only cards ("Founder — platform & payments engineering", etc.) with **no invented names and no stock photos presented as team**. *Do not fabricate people.*

**D. Guarantee wording.**
Approve exact publishable wording. *Recommendation:* a narrow, verifiable guarantee tied to the fixed-price sprint (agreed scope + 3-week timeline fixed before kickoff; if agreed sprint scope is not delivered, fixes continue at no extra charge until it is). No money-back/refund promise unless the user/legal owner explicitly approves that wording — Slice 10 publishes only the approved sentence.

**E. The 2 demos — DECIDED (round 1, 2026-12-21).** *(Resolved.)*
Demo 1 = transactional checkout/subscription (FPX/DuitNow/Stripe presentation, auth, order confirmation); Demo 2 = booking / SaaS-lite operations dashboard. Both are relabels/reskins of existing `apps.tsx` UI patterns (`apps.tsx:41-186`), not new builds. Slice 6 stands as written.

**F. Legal review owner + deadline for per-site display labels. (OPEN — not decided this round.)**
Name the owner (user or external counsel) and per-entry deadline (needed by Day 5 for Slice 4). Fixed SSOT relationships (not for legal to reclassify): aimiddleware.io/Skhy AI/SecureShieldPQ = `SKAND Sibling Company`; **GeoHy/geohy.com + Swarn Capital/swarncapital.com = `Client` (external — not SKAND internal offerings, not Labs-owned)**; Stratoforge = `Separate Company`. Legal assigns each site its display label: **`commercial-case | portfolio-example | Labs-only | remove-pending-legal`**, where `Labs-only` is permitted only for Sibling/internal R&D (never GeoHy/Swarn) and `portfolio-example` additionally needs builder claim + permission + preview per site (GeoHy/Swarn as external-client website examples, web-outcome captions only). Until answered, interim default is `remove-pending-legal` (omitted), with Labs-labelled retention only for sibling/internal R&D and no commercial front-door presence/CTA — front-door *offer* removal happens in Sprint A regardless (Decision 4). Portfolio-example is a website-capability label only; it never re-opens defence/sovereign/deep-tech *offers* and never makes SKAND a hydrogen/sovereign-finance vendor.

## Definition of Done (project-wide, per slice)

- [ ] Acceptance criteria for the slice checked; `npm test` and `npm run build` pass (plus `npm run lint` at checkpoints)
- [ ] No hardcoded prices, emails, or Labs lists added to routes — SSOT (`company-info.ts`) remains the only source
- [ ] No fabricated claims (people, guarantee, metrics, builder claims, relationships) introduced; every portfolio entry truthfully labelled per SSOT (never Client/Sibling unless SSOT says so; Stratoforge = Separate Company)
- [ ] Legacy strings (`25%`, Christmas tiers, RM8,500+, old email on commercial surfaces) absent per the slice's grep criteria
