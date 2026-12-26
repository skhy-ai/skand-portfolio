import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, CreditCard, CalendarCheck, LayoutDashboard } from "lucide-react";

export const Route = createFileRoute("/apps")({
  head: () => ({
    meta: [
      {
        title: "Demos: Checkout/Subscription & Booking Dashboard — SKAND Technologies",
      },
      {
        name: "description",
        content:
          "Two transactional demos from SKAND Technologies: a checkout & subscription flow with FPX, DuitNow and Stripe, and a booking/SaaS-lite dashboard. Examples of what we build for MY/SEA businesses.",
      },
      {
        property: "og:title",
        content: "Demos: Checkout/Subscription & Booking Dashboard — SKAND Technologies",
      },
      {
        property: "og:description",
        content:
          "Demo 1: checkout & subscription with FPX/DuitNow/Stripe. Demo 2: booking & SaaS-lite dashboard with auth and roles.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://skand.systems/apps" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Transactional Demos — SKAND Technologies",
      },
      {
        name: "twitter:description",
        content:
          "Checkout/subscription and booking/SaaS-lite dashboard demos. Labelled demos, not client claims.",
      },
    ],
    links: [{ rel: "canonical", href: "https://skand.systems/apps" }],
  }),
  component: AppsPage,
});

const DEMO_CART = [
  { item: "Monthly plan — growth tier", price: 149 },
  { item: "Add-on seat", price: 30 },
];

function AppsPage() {
  const [method, setMethod] = useState("FPX");
  const [slot, setSlot] = useState<string | null>(null);
  const [paid, setPaid] = useState(false);
  const [booked, setBooked] = useState(false);
  const total = DEMO_CART.reduce((sum, i) => sum + i.price, 0);

  return (
    <div className="relative min-h-screen py-16 sm:py-24 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 grid-bg" />
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-96 w-full max-w-7xl hero-glow" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3.5 py-1 text-xs font-mono text-muted-foreground">
            <span className="flex h-1.5 w-1.5 rounded-full bg-foreground animate-pulse" />
            <span>Two demos — examples of what we build</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Transactional Demos
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            These are labelled demos of build patterns we ship for MY/SEA businesses — not client
            claims and not live payments. Try the flows, then tell us yours: a paid RM1,500 five-day
            prototype, credited toward the RM9,800 Launch Platform Sprint.
          </p>
        </div>

        {/* ── Demo 1: Checkout & subscription ── */}
        <section id="demo-checkout" className="space-y-6">
          <div className="flex items-center gap-3">
            <CreditCard className="h-6 w-6 text-foreground" />
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              Demo 1 — Checkout &amp; Subscription
            </h2>
            <span className="rounded-sm bg-secondary px-2 py-0.5 text-[10px] font-mono uppercase text-muted-foreground">
              Demo
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 rounded-xl border border-border bg-card p-6 space-y-4">
              <ul className="space-y-2 text-sm text-muted-foreground">
                {DEMO_CART.map((line) => (
                  <li
                    key={line.item}
                    className="flex items-center justify-between border-b border-border/60 pb-2"
                  >
                    <span>{line.item}</span>
                    <span className="font-mono text-foreground">RM {line.price}</span>
                  </li>
                ))}
                <li className="flex items-center justify-between pt-1 font-semibold text-foreground">
                  <span>Total due today</span>
                  <span className="font-mono">RM {total}</span>
                </li>
              </ul>
              <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                Choose how to pay (demo)
              </p>
              <div className="flex flex-wrap gap-2">
                {["FPX", "DuitNow", "Stripe"].map((m) => (
                  <button
                    key={m}
                    type="button"
                    aria-pressed={method === m}
                    onClick={() => {
                      setMethod(m);
                      setPaid(false);
                    }}
                    className={`rounded-md border px-4 py-2 text-xs font-semibold ${
                      method === m
                        ? "border-foreground bg-foreground text-background"
                        : "border-border bg-background text-foreground hover:bg-secondary"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <Button
                className="w-full text-xs font-semibold tracking-wider uppercase h-11"
                onClick={() => setPaid(true)}
              >
                Pay RM {total} with {method} — demo only
              </Button>
              {paid && (
                <p className="text-xs text-muted-foreground" role="status">
                  Demo complete — no payment was taken. In production this step redirects to{" "}
                  {method} and confirms via webhook.
                </p>
              )}
              <p className="text-[11px] text-muted-foreground">
                Production builds add webhooks, idempotent ledger entries, receipts and a customer
                billing portal.
              </p>
            </div>
            <div className="lg:col-span-5 rounded-xl border border-border bg-secondary/30 p-6 space-y-3 text-xs sm:text-sm text-muted-foreground">
              <p className="font-semibold text-foreground">What ships in a sprint</p>
              {[
                "FPX / DuitNow / Stripe checkout with webhook handling",
                "Subscription lifecycle: trial, renew, failed-payment retry",
                "Customer portal for invoices and plan changes",
                "Admin view of orders, payments and failures",
              ].map((item) => (
                <p key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-foreground shrink-0 mt-0.5" />
                  <span>{item}</span>
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* ── Demo 2: Booking & SaaS-lite dashboard ── */}
        <section id="demo-booking" className="space-y-6">
          <div className="flex items-center gap-3">
            <CalendarCheck className="h-6 w-6 text-foreground" />
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              Demo 2 — Booking &amp; SaaS-Lite Dashboard
            </h2>
            <span className="rounded-sm bg-secondary px-2 py-0.5 text-[10px] font-mono uppercase text-muted-foreground">
              Demo
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 rounded-xl border border-border bg-card p-6 space-y-4">
              <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                Pick a slot (demo)
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {["Mon 10:00", "Mon 14:00", "Tue 10:00", "Tue 14:00", "Wed 11:00", "Wed 15:00"].map(
                  (s) => (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={slot === s}
                      onClick={() => {
                        setSlot(s);
                        setBooked(false);
                      }}
                      className={`rounded-md border px-3 py-2.5 text-xs font-medium ${
                        slot === s
                          ? "border-foreground bg-foreground text-background"
                          : "border-border bg-background text-foreground hover:bg-secondary"
                      }`}
                    >
                      {s}
                    </button>
                  ),
                )}
              </div>
              <Button
                className="w-full text-xs font-semibold tracking-wider uppercase h-11"
                disabled={!slot}
                onClick={() => setBooked(true)}
              >
                {slot ? `Confirm ${slot} — demo only` : "Select a slot first — demo only"}
              </Button>
              {booked && slot && (
                <p className="text-xs text-muted-foreground" role="status">
                  Demo booking held for {slot} — nothing was booked. In production this sends a
                  confirmation and reminder.
                </p>
              )}
              <p className="text-[11px] text-muted-foreground">
                Production builds add calendar sync, reminders, deposits via FPX/DuitNow/Stripe and
                no-show handling.
              </p>
            </div>
            <div className="lg:col-span-5 rounded-xl border border-border bg-secondary/30 p-6 space-y-3 text-xs sm:text-sm text-muted-foreground">
              <p className="font-semibold text-foreground flex items-center gap-2">
                <LayoutDashboard className="h-4 w-4 text-foreground" /> What ships in a sprint
              </p>
              {[
                "Secure auth with roles (customer, staff, admin)",
                "Booking/customer dashboard with sample data",
                "Staff admin: schedule, customers and payments",
                "Email/WhatsApp confirmations and reminders",
              ].map((item) => (
                <p key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-foreground shrink-0 mt-0.5" />
                  <span>{item}</span>
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* ── Portfolio link + CTA ── */}
        <section className="rounded-2xl border border-border bg-card p-8 sm:p-12 text-center space-y-6">
          <div className="max-w-2xl mx-auto space-y-3">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Want this pattern for your flow?
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Start with a paid RM1,500 five-day prototype — credited toward the RM9,800 Launch
              Platform Sprint. For examples of live client and partner websites, see our selected
              websites.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link to="/work">
              <Button
                variant="outline"
                size="lg"
                className="text-xs font-semibold tracking-wider uppercase h-11 px-6"
              >
                Selected websites <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button
                size="lg"
                className="text-xs font-semibold tracking-wider uppercase h-11 px-6"
              >
                Start with a prototype <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
