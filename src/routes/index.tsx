import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { COMPANY_INFO, getPortfolioExamples } from "@/lib/company-info";
import {
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Lock,
  Globe,
  Building2,
  Shield,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "SKAND Technologies — Transactional Web Platforms for MY/SEA",
      },
      {
        name: "description",
        content:
          "Kuala Lumpur web development boutique. We launch e-commerce, subscription, booking and SaaS-lite platforms with FPX/DuitNow/Stripe payments, auth and dashboards — Launch Platform Sprint RM9,800 fixed in 3 weeks. Start with a RM1,500 paid prototype.",
      },
      { property: "og:title", content: "SKAND Technologies — Transactional Web Platforms" },
      {
        property: "og:description",
        content:
          "For MY/SEA businesses that need customers to pay online: payments, auth and dashboard included. RM9,800 fixed Launch Sprint.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://skand.systems" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "SKAND Technologies — Transactional Web Platforms" },
      {
        name: "twitter:description",
        content:
          "E-commerce, subscription, booking and SaaS-lite platforms with FPX/DuitNow/Stripe. Start with a RM1,500 prototype.",
      },
    ],
    links: [{ rel: "canonical", href: "https://skand.systems" }],
  }),
  component: IndexPage,
});

function IndexPage() {
  const portfolioExamples = getPortfolioExamples();

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 grid-bg" />
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-96 w-full max-w-7xl hero-glow" />

      {/* ── 1. Hero: one buyer, one outcome, one price, one CTA ── */}
      <section className="relative mx-auto max-w-7xl px-4 pt-20 pb-16 sm:px-6 lg:px-8 lg:pt-28 lg:pb-24">
        <div className="mx-auto max-w-3xl text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-300/90 bg-teal-50/90 px-3.5 py-1 text-xs font-mono text-teal-800 backdrop-blur-xs shadow-xs">
            <span className="flex h-1.5 w-1.5 rounded-full bg-teal-500 animate-pulse" />
            <span>Web Development Boutique — Kuala Lumpur, for MY/SEA businesses</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl leading-[1.1]">
            Get customers paying online, in 3 weeks
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-muted-foreground max-w-2xl mx-auto">
            We build e-commerce, subscription, booking and SaaS-lite platforms with FPX, DuitNow and
            Stripe payments, secure auth and a working dashboard — for a fixed{" "}
            <strong className="text-foreground">RM9,800 Launch Platform Sprint</strong>.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <Link to="/contact">
              <Button
                size="lg"
                className="text-xs font-semibold tracking-wider uppercase h-11 px-6"
              >
                Start with a RM1,500 prototype <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <p className="text-xs text-muted-foreground">
            Paid 5-day prototype, credited toward your sprint · {COMPANY_INFO.pricing.terms.upfront}{" "}
            to begin ·{" "}
            <Link to="/services" className="text-foreground hover:underline">
              See fixed pricing
            </Link>
          </p>
          <div className="pt-8 flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs font-mono text-muted-foreground/80">
            <span className="flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5 text-foreground" />
              Kuala Lumpur: SKAND TECHNOLOGIES SDN BHD
            </span>
            <span className="hidden sm:inline text-border">•</span>
            <span className="flex items-center gap-1.5">
              <Building2 className="h-3.5 w-3.5 text-foreground" />
              Reg: 202601038169 (1700264-U)
            </span>
            <span className="hidden sm:inline text-border">•</span>
            <span className="flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5 text-foreground" />
              {COMPANY_INFO.contact.primaryEmail}
            </span>
          </div>
        </div>
      </section>

      {/* ── 2. Fixed pricing (the offer) ── */}
      <section className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <h2 className="text-3xl font-bold tracking-tight text-foreground">Fixed pricing</h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            No discounts, no tiers. The Launch Platform Sprint is RM9,800 fixed for 3 weeks,
            payments included.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {[COMPANY_INFO.pricing.prototype, COMPANY_INFO.pricing.offers[0]].map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-border bg-card p-6 space-y-3 card-hover"
              >
                <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground block">
                  {item.unit}
                </span>
                <h3 className="text-base font-bold text-foreground">{item.title}</h3>
                <div className="flex items-baseline gap-1.5">
                  {item.pricePrefix && (
                    <span className="text-xs text-muted-foreground">{item.pricePrefix}</span>
                  )}
                  <span className="text-xs text-muted-foreground">RM</span>
                  <span className="text-2xl font-bold font-mono text-foreground">
                    {item.startingPriceMYR}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
                {item.flyerBadges && (
                  <div className="flex flex-wrap gap-1.5">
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
            ))}
          <div className="rounded-xl border border-border bg-card p-6 space-y-3 card-hover">
            <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground block">
              Full ladder
            </span>
            <h3 className="text-base font-bold text-foreground">MVP, retainer &amp; audit</h3>
            <ul className="space-y-1.5 text-xs text-muted-foreground">
              {COMPANY_INFO.pricing.offers.slice(1).map((item) => (
                <li key={item.id} className="flex items-center justify-between gap-2">
                  <span>{item.title}</span>
                  <span className="font-mono text-foreground">
                    {item.pricePrefix ? `${item.pricePrefix} RM ${item.startingPriceMYR}` : `RM ${item.startingPriceMYR} ${item.unit}`}
                  </span>
                </li>
              ))}
            </ul>
            <Link
              to="/services"
              className="inline-flex items-center gap-1 text-xs font-medium text-foreground hover:underline"
            >
              View full pricing <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── 3. Process (role-only, no invented people/guarantee) ── */}
      <section className="relative border-y border-border bg-card/30 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              How we work
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              A named lead per engagement, quoted in writing before work starts. Roles below — no
              invented testimonials.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-sm">
            {[
              {
                step: "1 · Prototype",
                body: "RM1,500 paid, 5 days. One core flow working (checkout, subscription or booking), credited toward your sprint.",
              },
              {
                step: "2 · Confirm",
                body: "Fixed scope for the Launch Platform Sprint in writing. 50% upfront to book the sprint.",
              },
              {
                step: "3 · Build (3 weeks)",
                body: "Payments (FPX/DuitNow/Stripe), auth, dashboard and admin — demoed to you as it goes.",
              },
              {
                step: "4 · Launch & support",
                body: "Go-live with training and handover, then an optional RM1,500/month retainer.",
              },
            ].map((s) => (
              <div
                key={s.step}
                className="rounded-xl border border-border bg-card p-5 space-y-2 card-hover"
              >
                <h3 className="font-bold text-foreground">{s.step}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-mono text-muted-foreground">
            {[
              "Full-stack web engineering • Kuala Lumpur",
              "Payments & checkout integration",
              "Auth, data & dashboard engineering",
              "Agency white-label / overflow builds",
            ].map((role) => (
              <span key={role} className="rounded-full border border-border bg-secondary px-3 py-1">
                {role}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. Selected websites — below the offer ── */}
      <section className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-teal-700 block mb-1">
              Selected websites — examples of what&apos;s possible
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Selected client &amp; partner websites
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1 max-w-2xl">
              Client, sibling-company and separate-company websites, labelled truthfully. These show
              the kind of website presence we build — they are not offers to buy those businesses.
            </p>
          </div>
          <Link
            to="/work"
            className="text-xs font-medium text-teal-700 hover:text-orange-600 hover:underline inline-flex items-center gap-1"
          >
            See selected websites <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioExamples.map((client) => (
            <a
              key={client.id}
              href={client.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-border bg-card overflow-hidden card-hover block"
            >
              <div className="relative aspect-[16/9] bg-secondary/50 overflow-hidden">
                {client.previewImage ? (
                  <img
                    src={client.previewImage}
                    alt={`${client.name} — ${client.domain} website preview`}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-sm font-mono text-muted-foreground">
                    {client.domain}
                  </div>
                )}
                <span
                  className={`absolute top-3 right-3 rounded-full px-2.5 py-0.5 text-[10px] font-mono font-semibold uppercase shadow-md border ${
                    client.relationship === "Client"
                      ? "bg-orange-600/95 text-white border-orange-500"
                      : "bg-teal-50/95 text-teal-800 border-teal-300"
                  }`}
                >
                  {client.relationship}
                </span>
              </div>
              <div className="p-5 space-y-1">
                <p className="flex items-center gap-1.5 text-[11px] font-mono text-muted-foreground">
                  <Lock className="h-3 w-3 text-orange-500" /> {client.domain}
                </p>
                <h3 className="font-bold text-foreground flex items-center gap-1.5">
                  {client.name} <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
                </h3>
                <p className="text-xs text-muted-foreground">Website portfolio example</p>
              </div>
            </a>
          ))}
        </div>
        <p className="text-xs text-muted-foreground flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-foreground shrink-0" />
          Prefer to click through flows?{" "}
          <Link to="/apps" className="text-foreground hover:underline">
            Try the 2 transactional demos
          </Link>
        </p>
      </section>

      {/* ── 5. Closing CTA ── */}
      <section className="relative mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border bg-card p-8 sm:p-12 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Start with the RM1,500 prototype
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto">
            Five days, one working flow, credited toward your RM9,800 sprint. Email{" "}
            {COMPANY_INFO.contact.primaryEmail} or message us on WhatsApp.
          </p>
          <Link to="/contact">
            <Button size="lg" className="text-xs font-semibold tracking-wider uppercase h-11 px-6">
              Contact us <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
