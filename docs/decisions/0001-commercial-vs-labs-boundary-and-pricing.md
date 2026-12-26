# ADR-0001: Separate the Commercial Transactional Platform Offer from Labs/R&D, and Replace Discount Pricing with a Fixed Price Ladder

## Status

Accepted — Gate-2 round-2 approval 2026-12-21 ("Approve revised plan"); Stage 3 implemented (Slices 1–11).
Gate-2 round-1 record (2026-12-21): user approval = **"Revise plan first" (NOT approved yet)**.
**Q-B decided** (`contact@skand.systems`), **Q-E decided** (Demo 1 checkout/subscription +
Demo 2 booking/SaaS-lite dashboard, existing UI patterns only), **Q-A reframed** (portfolio/
"what's possible" framing reconciled with Decision 4, below); Q-C (team), Q-D (guarantee) and
Q-F (legal owner/deadline) remain open. Same-day clarifications: Stratoforge is a **separate
company** (not a SKAND client, not a sibling-brand case study), held in a separate
`separateCompanies[]` array as a portfolio-example candidate gated on builder-claim/exact-
wording/permission/preview verification; GeoHy and Swarn Capital are **external `Client`
websites — not SKAND internal offerings, not Labs-owned** (see Context/Decision). This ADR
moves to Accepted only on Gate-2 re-approval; it is never deleted — a future change
supersedes it with a new ADR.

## Date

2026-12-21

## Context

The site currently presents one undifferentiated offer mixing:

- defence / sovereign-finance work (Skhy AI, Swarn Capital, SecureShieldPQ,
  `src/lib/company-info.ts:84-119,142+`; defence copy `src/routes/index.tsx:574`,
  `src/routes/work.tsx:32-73,204,423,453-550,792`, sovereign copy
  `src/routes/apps.tsx:91,692`, "defense agencies, sovereign institutions…"
  `src/routes/contact.tsx:436`, keywords/JSON-LD in `src/routes/__root.tsx:111,131,159-197,358`);
- a deep-tech simulator as a front-door feature (GeoHy, `src/routes/apps.tsx:41-186`);
- seasonal discount pricing (Christmas 25% staircase — Tier 1 RM5,400 was RM7,200;
  Tier 2 RM18,375+; Tier 3 RM25,275+ — `company-info.ts:423-496`, duplicated hard-coded in
  `src/routes/index.tsx:508-540` and `src/routes/services.tsx:88-212`);
- fragmented low-ticket pricing (`pricing.core` web-dev RM3,000 / Stripe RM1,200 /
  database RM1,800 / auth RM1,200, `company-info.ts:260-399`) plus sovereign enterprise
  addons (`company-info.ts:400-421`) and a defence/Vidur enterprise notice
  (`company-info.ts:499-504`);
- a contact identity on legacy domains (`contact@skhy.systems`, `company-info.ts:51`).

Graph evidence: `src/lib/company-info.ts` is the SSOT (in = 7 routes; 10-module impact
including MarketingFlyerCard, `__root`, apps, contact, index, services, work,
routeTree.gen, router, app-routing.test). A buyer cannot tell what is for sale, to whom,
or at what price; discount framing undermines any fixed-price claim; and defence/sovereign
surfaces create legal/reputational exposure on a commercial sales site.

On 2026-12-21 the user also directed: add `stratoforge.space` as one of the portfolios,
and clarified the same day: **Stratoforge is a separate, independent company — not a
SKAND client and not a SKAND sibling-brand case study.** It was verified live the same
day: ABEP-powered spaceplane, ≤50 kg compact (T/D > 8) and ≤250 kg endurance
(T/D > 12), multi-year VLEO, missions remote sensing / debris removal / satellite life
extension, status in development / coming soon ("IN DEVELOPMENT — COMING SOON"),
`contact@stratoforge.space`, wireframe gated by email. **Remaining verification (narrowed):**
builder claim for the *website*, SKAND's exact publishable separate-company wording,
permission to list it, and a permitted `previewImage` asset.

Gate-2 round 1 (2026-12-21) reframed the portfolio intent in the user's words: *"the idea
is to portray that we have website development boutique company offering and we are using
our existing websites as portfolio to show what's possible."* That framing must be reconciled
with Decision 4 (separate defence/sovereign subject matter from the commercial offer): the
offer, pricing, hero and contact audience stay purely boutique-transactional, while existing
*websites* may be shown — honestly labelled, legally separated, web-outcome captions only —
as capability proof. Residual risk: portfolio breadth (aerospace/defence-looking sites) could
dilute the one-buyer message; mitigation is below-offer placement and capability captions.

Also clarified 2026-12-21: **geohy.com and swarncapital.com are not part of SKAND's internal
offering.** GeoHy and Swarn Capital are **external client websites** (SSOT
`relationship: "Client"`, `company-info.ts:122-139` GeoHy, `:104-119` Swarn) — not SKAND
internal products, not Labs-owned offerings, not sibling brands. aimiddleware.io, Skhy AI and
SecureShieldPQ carry SSOT `SKAND Sibling Company` labels. Any Labs/R&D section is therefore
only for genuinely internal/sibling R&D (e.g. Skhy AI/Vidur, SecureShieldPQ) subject to legal
disposition — GeoHy/Swarn must not be swept into Labs ownership.

## Decision

1. **Primary commercial offer:** transactional platforms for MY/SEA e-commerce,
   subscription, booking & SaaS-lite — payments incl. FPX/DuitNow/Stripe + auth +
   dashboard. One buyer, one outcome, one price, one CTA on commercial pages.
2. **Secondary offer:** white-label / overflow development for MY/SG agencies.
3. **Fixed price ladder (replaces all prior pricing):**
   - Launch Platform Sprint: **RM9,800 fixed, 3 weeks**
   - MVP build: **from RM24,800**
   - Retainer: **RM1,500/month**
   - Audit add-on: **RM2,800**
   - Entry motion: **RM1,500 paid 5-day prototype, credited toward the sprint**;
     **50% upfront** on engagements.
   The 25% Christmas discount and its Tier 1/2/3 staircase are deleted from the SSOT
   (`company-info.ts:423-496`) and every consuming route; no percentage-discount framing
   remains on commercial surfaces.
4. **Boundary (Decision 4 intact):** defence/sovereign/deep-tech **subject matter, offers,
   pricing and audiences** are removed from the commercial front door — homepage hero,
   Services pricing/addons, Contact audience copy, commercial SEO. Genuinely internal/sibling
   R&D (SSOT `SKAND Sibling Company`: Skhy AI/Vidur, SecureShieldPQ, aimiddleware.io) may be
   held in a clearly separated **Labs/R&D section** on the existing Work page, or removed,
   per a named legal owner's per-entry disposition. **GeoHy and Swarn Capital are external
   `Client` websites (SSOT `company-info.ts:122-139`, `:104-119`) — not SKAND internal
   offerings and never Labs-owned**; their subject matter (geological hydrogen;
   sovereign/central-bank financing) stays out of the commercial offer, and appearing as a
   portfolio website piece does not make SKAND a hydrogen/defence/sovereign-finance vendor.
   AI middleware is framed as **implementation services, not a product**.
5. **Identity & trust (14-day fix):** primary contact is **`contact@skand.systems`
   (DECIDED Gate-2 round 1)** — provisioned and DNS-verified (SPF/DKIM/DMARC) before
   publishing; old `contact@skhy.systems`/`contact@skhysignal.com` removed/replaced as
   primary (any redirect is a non-code ops task). Named team, process, guarantee and case
   studies are published only from user-supplied, verifiable content; exactly 2 demos are
   fronted on Apps — **DECIDED: Demo 1 checkout/subscription + Demo 2 booking/SaaS-lite
   dashboard, existing UI patterns only**.
6. **Stratoforge (Separate Company, portfolio-example candidate):** held in a **new separate
   `separateCompanies[]` array** — not in `clients[]` — using the standard entry shape
   (`id, name, relationship, url, domain, tagline, category, summary, highlights, image,
   previewImage`, `company-info.ts:62-160`) with `relationship: "Separate Company" as const`
   (never `"Client"` or `"SKAND Sibling Company"`; typed independently rather than widening
   `clients[]`), and shown only in the separated portfolio strip (Decision 7) **only after**
   written confirmation of: builder claim for the *website* (never implying SKAND delivered
   the spaceplane), exact separate-company wording, listing permission, permitted
   `previewImage` (`/images/websites/stratoforge-preview.png` pattern), and legal's display
   label. Not a commercial case study/testimonial. If any gate fails, omitted until clears.
7. **Portfolio concept ("what's possible"):** a separated **"Selected websites — examples of
   what's possible"** gallery/strip on `/work` (compact homepage strip only below the
   commercial offer), presenting existing websites as boutique web-build capability proof:
   e.g. aimiddleware.io (Sibling), stratoforge.space (Separate Company), and — subject to
   legal disposition — external-client geohy.com/swarncapital.com (`Client`) and sibling
   skhy.systems/shieldpq.com. **Honest labelling (hard rule):** every entry displays its SSOT
   relationship truthfully (`Client` / `SKAND Sibling Company` / `Separate Company` / internal
   demo; GeoHy/Swarn always external `Client`, never internal/Labs-owned/Sibling); captions
   cover **web outcomes only** (site/dashboard/booking/conversion capability, sourced metrics
   only); "website designed/built by SKAND" only after builder-claim + permission + preview
   verification per entry. Each entry's display disposition is legal-assigned:
   `commercial-case | portfolio-example | Labs-only (Sibling/internal R&D only) |
   remove-pending-legal`; unverified entries are omitted until legal clears. The strip is
   visually/legally separated from transactional offer + pricing + CTA — it is not an offer
   to buy the underlying systems and not testimonials unless verified.

Implementation is the 14-day vertical-slice plan in `tasks/plan.md` (SSOT-first:
`company-info.ts` → index/services → work/apps → contact/`__root` → tests → cleanup).

## Alternatives Considered

### Keep defence/sovereign work on the homepage and Work front door
- Pros: shows breadth; no legal-review dependency.
- Rejected: dilutes the single-buyer/single-CTA offer, mixes regulated/sensitive buyers
  with commercial buyers, and carries the legal/reputational exposure noted in Context.
  Defence/sovereign **offers and subject matter** therefore stay out of hero/pricing/contact
  (Decision 4). This does not forbid the narrower Decision-7 portfolio strip: existing
  *websites* (including external-client GeoHy/Swarn sites) may be shown below the offer as
  labelled web-capability examples — that is evidence of web-build capability, not a
  defence/sovereign offer. Likewise rejected: a hero/front-door portfolio strip — any
  homepage strip sits below the commercial offer only.

### Keep the 25% Christmas bundle / Tier staircase alongside the new ladder
- Pros: preserves an existing promotion; familiar copy.
- Rejected: a permanent-looking 25% staircase contradicts "RM9,800 fixed", trains buyers
  to wait for discounts, and its Tier prices (RM5,400 / RM18,375+ / RM25,275+)
  are incompatible with the approved ladder. Deleted per Decision 3.

### Keep fragmented micro-pricing (RM3,000 / RM1,200 / RM1,800 …) as the front offer
- Pros: granular; matches component builds.
- Rejected: forces buyers to assemble a platform from line items instead of buying one
  outcome at one price; replaced by sprint/MVP/retainer/audit ladder.

### Create a new `/labs` route now
- Pros: cleanest URL boundary; Labs gets its own SEO/meta.
- Rejected for the 14-day window: new route churns `routeTree.gen.ts`/`router.tsx`/
  routing tests and competes with the deadline. Default is a Labs section on the existing
  Work page; promotion to a route is a follow-up after legal clearance. (If legal requires
  full removal, the section is deleted instead — no route needed either way.)

### List Stratoforge as a front-door commercial case study / in `clients[]` as a client or sibling
- Pros: satisfies "add as one of the portfolios" fastest; strong-looking deep-tech proof.
- Rejected: Stratoforge is a separate, independent company — not a SKAND client and not a
  sibling-brand case study — so any front-door client/sibling claim would be false, and an
  aerospace programme contradicts the Decision-4 boundary for a transactional-platforms
  sales site. Decision: separate `separateCompanies[]` array, separated portfolio strip only
  (Decision 7), after builder-claim/exact-wording/permission/asset confirmation. Putting it
  in `clients[]` (even with a widened `"Separate Company"` literal) was also rejected as the
  default because it blurs commercial client work with the separate-company portfolio; a
  widened shared type is only a fallback if a separate array is explicitly refused.
- Likewise rejected for GeoHy/Swarn: reclassifying them as SKAND internal/Labs-owned or
  sibling offerings, or leading with their hydrogen/sovereign subject matter. They are
  external `Client` websites; the only permitted presentation is a labelled portfolio-example
  card with web-outcome captions (subject to legal gates), never SKAND-as-vendor claims.

### Publish Stratoforge inside `clients[]` with a widened relationship union (fallback considered)
- Pros: one array to render; reuses existing portfolio rendering unchanged.
- Rejected as the default (kept only as fallback): mixing a separate company into the
  commercial `clients[]` array invites it to be counted/filtered/rendered as a client
  testimonial. The separate `separateCompanies[]` array keeps the boundary structural.

### Build two new bespoke demo applications
- Pros: purpose-built demos.
- Rejected: no new heavy apps fit a 14-day repositioning; reuse existing transactional-relevant
  UI patterns in `apps.tsx:41-186`. **Gate-2 round 1 decided the demos: Demo 1
  checkout/subscription + Demo 2 booking/SaaS-lite dashboard (Q-E resolved).**

### Publish any `@skand.systems` address without verification (incl. `hello@`)
- Pros: friendlier sales address (`hello@`).
- Rejected: no mailbox is confirmed to exist; publishing an unverified address risks lost
  buyer mail. **Gate-2 round 1 decided `contact@skand.systems` (Q-B resolved)** — it must be
  provisioned and DNS-verified (SPF/DKIM/DMARC, test send/receive) before it is published;
  old-address redirects, if any, are non-code ops, never a published fallback address.

## Consequences

- `company-info.ts` changes propagate to 10 modules (7 routes + MarketingFlyerCard +
  routeTree/router + routing test); pricing/email/Labs classification must live only in
  the SSOT — route-hardcoded prices or emails are defects.
- `christmasOffer` deletion breaks any test or copy expecting Tier prices; tests are
  rewritten deliberately (new ladder, no-25%, `@skand.systems`, Labs separation,
  Stratoforge iff verified).
- Commercial pages gain one buyer/one outcome/one price/one CTA; defence/sovereign subject
  matter leaving the offer surfaces may reduce "breadth" signalling until/unless legal clears
  Labs retention — an accepted trade-off. **Residual dilution risk:** the portfolio strip
  (aerospace/defence-looking client/sibling/separate-company sites) could dilute the one-buyer
  message — mitigated by below-offer placement, separated headings, truthful relationship
  labels, and web-outcome-only captions (Slice 4/10); if it still dilutes, legal/user can
  demote entries to Labs-only/omitted without touching the commercial offer.
- SEO/structured data (`__root.tsx:111,131,159-197,358`) must drop defence/sovereign subjects
  as *offered services* from the commercial schema; any keyword/visibility loss is intentional.
  Portfolio websites, if mentioned at all in metadata, are capability examples only.
- Stratoforge publishing is blocked on the narrowed gates (builder claim for the website,
  exact separate-company wording, permission, permitted `previewImage`, legal label); if they
  do not arrive by Day 10 of the plan, it is omitted until legal clears — the site deadline
  does not depend on it, and it never enters `clients[]`. The same builder/permission/preview/
  label gates apply per existing site, including external-client GeoHy/Swarn (fixed `Client`
  label, web-outcome captions only, never internal/Labs-owned).
- Guarantee, team and case-study surfaces publish only user-supplied content; placeholders
  are role-only. Follow-up after legal review: decide Labs section vs `/labs` route vs
  removal per entry, and revisit Stratoforge placement.
- The `.output`/dist modules in the graph (115-module baseline) are build artefacts and
  are out of scope; this ADR does not authorise deleting them.

## Open Questions Blocking Acceptance (Gate 2)

> Round-1 record (2026-12-21): approval = "Revise plan first" (**not** approval; ADR stays
> Proposed, Stage 3 not authorised). B and E below are decided/resolved; A is narrowed;
> C, D, F remain open and block Acceptance.

- **A. (OPEN, narrowed)** Stratoforge + each existing site: builder claim for the *website*?
  Exact separate-company wording agreed (Stratoforge)? Listing permission? Permitted
  `previewImage` (`/images/websites/stratoforge-preview.png` pattern for Stratoforge)?
  Legal display label per site? Fixed relationships: aimiddleware.io/Skhy AI/SecureShieldPQ =
  `SKAND Sibling Company`; GeoHy/Swarn Capital = `Client` (external, never internal/Labs-owned);
  Stratoforge = `Separate Company` (`separateCompanies[]`, not `clients[]`). Publish only in
  the separated portfolio strip (captioned by web outcomes); otherwise omit until legal clears.
- **B. (DECIDED round 1)** Mailbox = `contact@skand.systems`. Remaining non-question tasks:
  provision + DNS-verify (SPF/DKIM/DMARC) before publishing; old `contact@skhy.systems`/
  `contact@skhysignal.com` removed as primary (redirects = non-code ops only).
- **C. (OPEN)** Named team members/photos supplied, or role-only fallback approved?
- **D. (OPEN)** Guarantee: exact approved wording (recommended narrow fixed-scope sprint
  guarantee; no money-back promise without explicit approval).
- **E. (DECIDED round 1)** Demos = Demo 1 checkout/subscription + Demo 2 booking/SaaS-lite
  dashboard, reusing existing `apps.tsx` patterns. Resolved; Slice 6/T6 stands.
- **F. (OPEN)** Legal review owner + per-entry deadline (by Day 5) assigning each site its
  display label `commercial-case | portfolio-example | Labs-only | remove-pending-legal` —
  where `Labs-only` is Sibling/internal R&D only (never GeoHy/Swarn, who are external
  `Client` sites: portfolio-example or omit) — covering Skhy AI, GeoHy, Swarn Capital,
  SecureShieldPQ, aimiddleware.io, Stratoforge and the Vidur/enterprise notice.
