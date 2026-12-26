import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { COMPANY_INFO, getPortfolioExamples } from "@/lib/company-info";
import { ExternalLink, ArrowRight, CheckCircle2, Lock } from "lucide-react";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      {
        title: "Work & Selected Websites — SKAND Technologies",
      },
      {
        name: "description",
        content:
          "SKAND Technologies is a Kuala Lumpur web development boutique building transactional platforms (e-commerce, subscription, booking, SaaS-lite) for MY/SEA businesses. See selected client and partner websites as examples of what we build.",
      },
      { property: "og:title", content: "Work & Selected Websites — SKAND Technologies" },
      {
        property: "og:description",
        content:
          "Transactional web platforms with FPX/DuitNow/Stripe payments, auth and dashboards — plus selected websites showing what's possible.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://skand.systems/work" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Work & Selected Websites — SKAND Technologies" },
      {
        name: "twitter:description",
        content:
          "Selected client, sibling and separate-company websites as portfolio examples of our web builds.",
      },
    ],
    links: [{ rel: "canonical", href: "https://skand.systems/work" }],
  }),
  component: WorkPage,
});

type PortfolioEntry = {
  id: string;
  name: string;
  relationship: string;
  url: string;
  domain: string;
  category: string;
  previewImage?: string | null;
};

function PortfolioCard({ entry }: { entry: PortfolioEntry }) {
  return (
    <div className="group flex flex-col justify-between rounded-2xl border-2 border-orange-300 bg-orange-50/95 overflow-hidden shadow-xl transition-all duration-300 hover:border-orange-500 hover:shadow-2xl">
      <div>
        <div className="flex items-center justify-between border-b border-border/80 bg-orange-50/90 px-4 py-3 text-xs font-mono text-muted-foreground">
          <div className="flex items-center gap-1.5 rounded-md border border-border/80 bg-white/90 px-3 py-1 text-[11px] text-foreground max-w-[260px] truncate">
            <Lock className="h-3 w-3 text-orange-500 shrink-0" />
            <span className="truncate">{entry.domain}</span>
          </div>
          <a
            href={entry.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors p-0.5"
            title={`Open ${entry.name} in new tab`}
          >
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
        <div className="relative aspect-[16/10] bg-orange-50/60 overflow-hidden border-b border-border/70">
          {entry.previewImage ? (
            <img
              src={entry.previewImage}
              alt={`${entry.name} — ${entry.domain} website preview`}
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-secondary/50 text-sm font-mono text-muted-foreground">
              {entry.domain}
            </div>
          )}
          <div
            className={`absolute top-3 right-3 rounded-full px-2.5 py-0.5 text-[10px] font-mono font-semibold uppercase shadow-md border backdrop-blur-md ${
              entry.relationship === "Client"
                ? "bg-orange-600/95 text-white border-orange-500"
                : "bg-teal-50/95 text-teal-800 border-teal-300"
            }`}
          >
            {entry.relationship}
          </div>
        </div>
        <div className="p-6 space-y-2">
          <h3 className="text-xl font-bold tracking-tight text-foreground">{entry.name}</h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            A live website shown as a labelled portfolio example. Visit the site to see it in
            production.
          </p>
        </div>
      </div>
      <div className="p-6 pt-0">
        <a
          href={entry.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-4 h-9 text-xs font-mono font-medium hover:bg-secondary"
        >
          Visit live site <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}

function WorkPage() {
  const portfolioExamples: PortfolioEntry[] = getPortfolioExamples();

  const labsEntries = COMPANY_INFO.clients.filter((c) => c.display === "Labs-only");

  return (
    <div className="relative min-h-screen py-16 sm:py-24 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 grid-bg" />
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-96 w-full max-w-7xl hero-glow" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3.5 py-1 text-xs font-mono text-muted-foreground">
            <span className="flex h-1.5 w-1.5 rounded-full bg-foreground" />
            <span>Web Development Boutique — Kuala Lumpur</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Work &amp; Selected Websites
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            We build transactional platforms for MY/SEA businesses — e-commerce, subscription,
            booking and SaaS-lite with FPX, DuitNow and Stripe payments, auth and dashboards. Below:
            what we sell, then selected live websites as examples of what we build.
          </p>
        </div>

        {/* ── Band 1: commercial offer (the only band with a CTA) ── */}
        <section className="rounded-2xl border border-border bg-card p-6 sm:p-10 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
            Transactional platforms, launched in weeks
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-3xl">
            Start with a paid RM1,500 five-day prototype of your core flow — credited toward the
            RM9,800 fixed Launch Platform Sprint (3 weeks). We also do white-label and overflow
            development for MY/SG agencies. See the two live demos to feel the pattern, then talk to
            us about your flow.
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm text-muted-foreground">
            {[
              "Checkout with FPX / DuitNow / Stripe",
              "Auth, roles & customer dashboard",
              "Admin dashboard for orders & bookings",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-foreground shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link to="/apps">
              <Button size="sm" variant="outline" className="text-xs">
                See the 2 demos <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="sm" className="text-xs font-semibold tracking-wider uppercase h-9 px-5">
                Start with a RM1,500 prototype <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        </section>

        {/* ── Band 2: Selected websites — examples of what's possible ── */}
        <section className="space-y-8">
          <div className="border-b border-border/80 pb-4 space-y-2">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground block">
              Selected websites — examples of what&apos;s possible
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              Selected client &amp; partner websites
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-3xl">
              Each entry is labelled truthfully by its relationship to SKAND — <strong>Client</strong>{" "}
              (website built for an external client) or{" "}
              <strong>SKAND Sibling Company</strong>. These are website examples, not offers to
              buy the underlying businesses.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {portfolioExamples.map((entry) => (
              <PortfolioCard key={entry.id} entry={entry} />
            ))}
          </div>
        </section>

        {/* ── Band 3: Labs / R&D (Sibling/internal only, pending legal — no CTA, no pricing) ── */}
        <section className="rounded-2xl border border-dashed border-border bg-secondary/20 p-6 sm:p-10 space-y-5">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground block">
              Labs / R&amp;D — outside our commercial practice
            </span>
            <h2 className="text-2xl font-bold text-foreground">Sibling-company R&amp;D</h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-3xl">
              Work undertaken outside our commercial transactional-platform practice, listed for
              completeness pending legal review. Nothing in this section is for sale on this site.
            </p>
          </div>
          <ul className="space-y-3 text-sm">
            {labsEntries.map((c) => (
              <li
                key={c.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-background/60 px-4 py-3"
              >
                <span className="text-foreground">
                  {c.name}{" "}
                  <span className="text-xs font-mono text-muted-foreground">
                    ({c.relationship} · {c.domain})
                  </span>
                </span>
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-foreground"
                >
                  {c.domain} <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
