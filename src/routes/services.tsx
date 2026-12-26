import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { COMPANY_INFO } from "@/lib/company-info";
import { MarketingFlyerCard, type FlyerOffering } from "@/components/MarketingFlyerCard";
import { CheckCircle2, ArrowRight, Sparkles, Printer, X, Users, Zap } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      {
        title: "Transactional Platform Pricing (MYR) — SKAND Technologies",
      },
      {
        name: "description",
        content:
          "Fixed MYR pricing: RM9,800 Launch Platform Sprint (3 weeks), MVP platforms from RM24,800, RM1,500/month retainer and RM2,800 platform audit. Paid RM1,500 5-day prototype credited toward the sprint. FPX, DuitNow & Stripe payments included.",
      },
      {
        property: "og:title",
        content: "Transactional Platform Pricing (MYR) — SKAND Technologies",
      },
      {
        property: "og:description",
        content:
          "Launch Platform Sprint RM9,800 fixed · MVP from RM24,800 · retainer RM1,500/mo · audit RM2,800 · 50% upfront.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://skand.systems/services" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Transactional Platform Pricing (MYR) — SKAND Technologies",
      },
      {
        name: "twitter:description",
        content:
          "Fixed-price transactional platforms for MY/SEA e-commerce, subscription, booking and SaaS-lite. Start with a RM1,500 paid prototype.",
      },
    ],
    links: [{ rel: "canonical", href: "https://skand.systems/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const [selectedFlyer, setSelectedFlyer] = useState<FlyerOffering | null>(null);

  const allOfferings: FlyerOffering[] = [
    COMPANY_INFO.pricing.prototype,
    ...COMPANY_INFO.pricing.offers.map((item) => ({
      ...item,
      tierLabel: "Fixed Price • MYR",
    })),
  ];

  return (
    <div className="relative min-h-screen py-16 sm:py-24 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 grid-bg" />
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-96 w-full max-w-7xl hero-glow" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Header — one buyer, one outcome */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3.5 py-1 text-xs font-mono text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-foreground" />
            <span>For MY/SEA businesses that need customers to pay online</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Transactional Platforms, Fixed Pricing
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            We build e-commerce, subscription, booking and SaaS-lite platforms with FPX, DuitNow and
            Stripe payments, secure authentication and a working dashboard — for a fixed price,
            quoted in <strong>Malaysian Ringgit (MYR)</strong>. No percentage discounts, no tiers:
            the price below is the price.
          </p>
        </div>

        {/* ── Start here: paid prototype ── */}
        <section className="rounded-2xl border-2 border-border/90 bg-card p-6 sm:p-10 space-y-6 shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-border/80 pb-6">
            <div className="space-y-2 max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground block">
                Start here
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                {COMPANY_INFO.pricing.prototype.title} — RM{" "}
                {COMPANY_INFO.pricing.prototype.startingPriceMYR}
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {COMPANY_INFO.pricing.prototype.description}
              </p>
            </div>
            <Link to="/contact" className="shrink-0">
              <Button
                size="lg"
                className="text-xs font-semibold tracking-wider uppercase h-11 px-6"
              >
                Start with a prototype <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-muted-foreground">
            {COMPANY_INFO.pricing.prototype.deliverables.map((d) => (
              <li key={d} className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-foreground shrink-0 mt-0.5" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs font-mono text-muted-foreground">
            {COMPANY_INFO.pricing.terms.upfront} · {COMPANY_INFO.pricing.terms.note}
          </p>
        </section>

        {/* ── Fixed price ladder ── */}
        <section className="space-y-8">
          <div className="border-b border-border/80 pb-4">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground block mb-1">
              Fixed MYR pricing
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">The price ladder</h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Every engagement starts with {COMPANY_INFO.pricing.terms.upfront.toLowerCase()}.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COMPANY_INFO.pricing.offers.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-border bg-card p-6 flex flex-col justify-between card-hover"
              >
                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground block mb-1">
                      {item.unit}
                    </span>
                    <div className="flex items-baseline gap-1.5">
                      {item.pricePrefix && (
                        <span className="text-xs text-muted-foreground">{item.pricePrefix}</span>
                      )}
                      <span className="text-3xl font-bold font-mono text-foreground">
                        RM {item.startingPriceMYR}
                      </span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-foreground">{item.title}</h3>
                    <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                    {item.flyerBadges && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {item.flyerBadges.map((badge) => (
                          <span
                            key={badge}
                            className="rounded-full border border-border bg-secondary px-2 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-foreground"
                          >
                            {badge}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-border/60 space-y-2">
                  <span className="text-[10px] font-mono uppercase text-muted-foreground block">
                    Included:
                  </span>
                  <ul className="space-y-1.5 text-xs text-muted-foreground">
                    {item.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-foreground shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Secondary: agencies ── */}
        <section className="rounded-2xl border border-border bg-card/60 p-6 sm:p-10 space-y-4">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground block">
            For agencies (secondary offer)
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
            White-Label &amp; Overflow Development for MY/SG Agencies
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-3xl">
            Short on capacity? We build under your brand as a white-label/overflow partner —
            transactional builds, checkout integrations, dashboards and rescue work delivered to
            your standards, on your timeline. Fixed-scope sprints above apply; agency rates are
            agreed per engagement.
          </p>
          <Link to="/contact">
            <Button variant="outline" size="sm" className="text-xs">
              Talk about overflow capacity <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
            </Button>
          </Link>
        </section>

        {/* ── AI middleware as implementation services ── */}
        <section className="rounded-2xl border border-border bg-secondary/30 p-6 sm:p-10 space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-foreground flex items-center gap-2">
            <Zap className="h-5 w-5 text-foreground" />
            AI Middleware — Implementation Services
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-3xl">
            “AI middleware” (aimiddleware.io) is not sold as a standalone product here. We offer
            implementation services around multi-model AI: connecting your existing product to LLM
            providers, adding retrieval (RAG) over your own documents, and wiring tool/MCP
            integrations into your dashboard — scoped and priced as part of a sprint or MVP above.
          </p>
        </section>

        {/* ── Marketing Flyers ── */}
        <section id="marketing-flyers" className="space-y-8">
          <div className="border-b border-border/80 pb-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-mono text-muted-foreground mb-1">
              <Users className="h-3.5 w-3.5 text-foreground" />
              <span>Printable offer flyers</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Offer Flyers</h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Click <strong>Flyer</strong> on any card to open a clean printable summary. Persona
              photos are illustrative stock imagery with team-role captions — not identified staff
              members.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allOfferings.map((offering) => (
              <MarketingFlyerCard
                key={offering.id}
                offering={offering}
                onPrint={(item) => setSelectedFlyer(item)}
              />
            ))}
          </div>
        </section>

        {/* Printable Flyer Modal */}
        {selectedFlyer && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-orange-950/35 p-4 backdrop-blur-sm">
            <div className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl">
              <div className="no-print mb-3 flex items-center justify-between border-b border-orange-100 pb-2">
                <span className="font-mono text-xs font-semibold text-orange-700">
                  Printable Marketing Flyer — {selectedFlyer.title}
                </span>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => window.print()}
                    className="text-xs"
                  >
                    <Printer className="mr-1.5 h-3.5 w-3.5" />
                    Print / Save PDF
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => setSelectedFlyer(null)}
                    aria-label="Close flyer preview"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <MarketingFlyerCard offering={selectedFlyer} />
            </div>
          </div>
        )}

        {/* ── Engagement CTA ── */}
        <section className="rounded-2xl border border-border bg-card p-8 sm:p-12 text-center space-y-6">
          <div className="max-w-2xl mx-auto space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
              Next step
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Start with the RM1,500 prototype
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Five days, one core flow working, credited toward your RM9,800 Launch Platform Sprint.{" "}
              {COMPANY_INFO.pricing.terms.upfront} to begin.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link to="/contact">
              <Button
                size="lg"
                className="text-xs font-semibold tracking-wider uppercase h-11 px-6"
              >
                Contact us <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <a href={COMPANY_INFO.contact.whatsappUrl} target="_blank" rel="noreferrer">
              <Button
                size="lg"
                variant="outline"
                className="text-xs font-semibold tracking-wider uppercase h-11 px-6"
              >
                WhatsApp ({COMPANY_INFO.contact.whatsappMalaysia})
              </Button>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
