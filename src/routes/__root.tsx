import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { CloudBackdrop } from "@/components/CloudBackdrop";
import { Button } from "@/components/ui/button";
import { COMPANY_INFO } from "@/lib/company-info";
import {
  ArrowRight,
  Menu,
  X,
  ExternalLink,
  Shield,
  Building,
  Mail,
  Phone,
  MessageSquare,
  MapPin,
  ChevronRight,
  Terminal,
} from "lucide-react";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Error 404
        </span>
        <h1 className="mt-3 text-5xl font-bold tracking-tight text-foreground">404</h1>
        <h2 className="mt-4 text-lg font-semibold text-foreground">Page Not Found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The requested coordinate does not exist or has been relocated to another subsystem.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
          >
            Return to Overview
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error("Runtime error caught:", error);
  const router = useRouter();

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-destructive">
          Runtime Fault
        </span>
        <h1 className="mt-3 text-xl font-semibold tracking-tight text-foreground">
          System Execution Paused
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          An unexpected exception occurred during page assembly.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            variant="default"
            size="sm"
          >
            Re-evaluate State
          </Button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
          >
            Go to Overview
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "SKAND Technologies — Transactional Web Platforms for MY/SEA" },
      {
        name: "description",
        content:
          "SKAND Technologies (SKAND TECHNOLOGIES SDN BHD, Kuala Lumpur) is a web development boutique building transactional platforms — e-commerce, subscription, booking and SaaS-lite with FPX, DuitNow and Stripe payments — plus white-label overflow for MY/SG agencies.",
      },
      {
        name: "keywords",
        content:
          "SKAND Technologies, Web Development Boutique, Transactional Platforms, E-commerce Malaysia, FPX, DuitNow, Stripe, Booking Platform, SaaS-lite, White-label Development, Kuala Lumpur",
      },
      { name: "author", content: "SKAND Technologies" },
      {
        name: "robots",
        content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      { property: "og:title", content: "SKAND Technologies — Web Development & Digital Platforms" },
      {
        property: "og:description",
        content:
          "Transactional web platforms with FPX/DuitNow/Stripe payments, auth and dashboards. Launch Platform Sprint RM9,800 fixed.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "SKAND Technologies" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "SKAND Technologies — Web Development & Digital Platforms",
      },
      {
        name: "twitter:description",
        content:
          "Web development boutique for MY/SEA transactional platforms — e-commerce, subscription, booking and SaaS-lite.",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap",
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "alternate", type: "text/plain", href: "/llms.txt", title: "LLMs.txt" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": "https://skand.systems/#organization",
      name: "SKAND Technologies",
      legalName: "SKAND TECHNOLOGIES SDN BHD",
      url: "https://skand.systems",
      email: "contact@skand.systems",
      telephone: "+601116370315",
      description:
        "Web development boutique building transactional platforms (e-commerce, subscription, booking and SaaS-lite) with FPX, DuitNow and Stripe payments, authentication and dashboards for MY/SEA businesses, plus white-label/overflow development for MY/SG agencies.",
      address: [
        {
          "@type": "PostalAddress",
          streetAddress:
            "1-19-03, Menara Bangkok Bank, Laman Sentral Berjaya, No. 105, Jalan Ampang",
          addressLocality: "Kuala Lumpur",
          postalCode: "50450",
          addressCountry: "MY",
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://skand.systems/#website",
      url: "https://skand.systems",
      name: "SKAND Technologies",
      publisher: { "@id": "https://skand.systems/#organization" },
    },
  ],
};

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased selection:bg-foreground selection:text-background flex flex-col">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const currentPath = useRouterState({ select: (s) => s.location.pathname });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Overview", href: "/" },
    { label: "Work", href: "/work" },
    { label: "Apps", href: "/apps" },
    { label: "Services & Pricing", href: "/services" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <QueryClientProvider client={queryClient}>
      <CloudBackdrop />
      <div className="relative z-10 flex min-h-screen flex-col">
        {/* Sticky Executive Navigation Bar */}
        <header className="no-print sticky top-0 z-50 w-full border-b border-teal-200/80 bg-white/80 backdrop-blur-md transition-all">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            {/* Brand Logo */}
            <Link to="/" className="group flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-sm bg-gradient-to-br from-teal-500 to-orange-500 text-white font-mono text-sm font-bold tracking-tighter transition-transform group-hover:scale-105 shadow-xs">
                SK
              </div>
              <div className="flex flex-col">
                <span className="font-display text-sm font-bold tracking-wider text-foreground group-hover:text-teal-700 transition-colors">
                  SKAND<span className="text-teal-600">.SYSTEMS</span>
                </span>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-teal-700/80">
                  Technologies
                </span>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <nav className="hidden md:flex items-center gap-1 rounded-full border border-border/60 bg-card/60 p-1">
              {navLinks.map((link) => {
                const isActive = currentPath === link.href;
                return (
                  <Link
                    key={link.href}
                    to={link.href}
                    className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                      isActive
                        ? "bg-foreground text-background shadow-xs font-semibold"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/70"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Action CTA */}
            <div className="hidden md:flex items-center gap-3">
              <Link to="/contact">
                <Button size="sm" variant="default" className="text-xs font-medium tracking-wide">
                  Initiate Engagement
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Toggle Button */}
            <div className="flex md:hidden items-center">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:bg-secondary hover:text-foreground focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation Dropdown */}
          {mobileMenuOpen && (
            <div className="md:hidden border-b border-border bg-card/95 px-4 pt-3 pb-5 backdrop-blur-lg animate-in slide-in-from-top-2 duration-200">
              <div className="flex flex-col space-y-1">
                {navLinks.map((link) => {
                  const isActive = currentPath === link.href;
                  return (
                    <Link
                      key={link.href}
                      to={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium ${
                        isActive
                          ? "bg-foreground text-background font-semibold"
                          : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronRight className="h-4 w-4 opacity-50" />
                    </Link>
                  );
                })}
                <div className="pt-3">
                  <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="w-full">
                    <Button size="sm" className="w-full justify-center text-xs">
                      Initiate Engagement
                      <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </header>

        {/* Main Page Content */}
        <main className="flex-1">
          <Outlet />
        </main>

        {/* Global Minimalist Corporate Footer */}
        <footer className="no-print border-t border-border bg-white/75 backdrop-blur-sm text-foreground transition-colors">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              {/* Brand Column */}
              <div className="lg:col-span-4 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-7 w-7 items-center justify-center rounded-sm bg-foreground text-background font-mono text-xs font-bold">
                    SK
                  </div>
                  <span className="font-display text-base font-bold tracking-tight">
                    SKAND TECHNOLOGIES
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground max-w-sm">
                  Web development boutique building transactional platforms — e-commerce,
                  subscription, booking and SaaS-lite with FPX, DuitNow and Stripe payments — for
                  MY/SEA businesses and agencies.
                </p>
                <div className="pt-2 text-[11px] font-mono text-muted-foreground flex flex-col gap-1">
                  <span>
                    Domain: <strong className="text-foreground">skand.systems</strong>
                  </span>
                  <span>
                    Inquiries:{" "}
                    <a
                      href={`mailto:${COMPANY_INFO.contact.primaryEmail}`}
                      className="text-foreground hover:underline"
                    >
                      {COMPANY_INFO.contact.primaryEmail}
                    </a>
                  </span>
                  <span>
                    Direct WhatsApp:{" "}
                    <a
                      href={COMPANY_INFO.contact.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-foreground hover:underline"
                    >
                      {COMPANY_INFO.contact.whatsappMalaysia}
                    </a>
                  </span>
                </div>
              </div>

              {/* Selected Websites (portfolio examples, truthfully labelled) */}
              <div className="lg:col-span-3 space-y-3">
                <h4 className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-foreground">
                  Selected Websites
                </h4>
                <ul className="space-y-2 text-xs">
                  {[
                    ...COMPANY_INFO.clients.filter((c) => c.display === "portfolio-example"),
                    ...COMPANY_INFO.separateCompanies.filter(
                      (c) => c.display === "portfolio-example",
                    ),
                  ].map((c) => (
                    <li key={c.id}>
                      <a
                        href={c.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <span>
                          {c.name}{" "}
                          <span className="text-[10px] font-mono opacity-75">
                            (
                            {c.relationship === "Client"
                              ? "Client"
                              : c.relationship === "Separate Company"
                                ? "Separate Co"
                                : "Sibling"}
                            )
                          </span>
                        </span>
                        <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                    </li>
                  ))}
                  <li>
                    <Link
                      to="/work"
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-foreground hover:underline pt-1"
                    >
                      View all technical case studies <ArrowRight className="h-3 w-3" />
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Corporate Registered Entity */}
              <div className="lg:col-span-5 space-y-4">
                <h4 className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-foreground">
                  Registered Corporate Entity
                </h4>
                <div className="rounded-md border border-border/80 bg-background/60 p-4 space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground block">
                    International Corporate Office
                  </span>
                  <div className="text-sm font-semibold text-foreground">
                    {COMPANY_INFO.malaysiaEntity.legalName}
                  </div>
                  <div className="text-xs font-mono text-muted-foreground">
                    Registration No:{" "}
                    <span className="text-foreground">
                      {COMPANY_INFO.malaysiaEntity.registrationNo}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground/90 leading-snug pt-1">
                    {COMPANY_INFO.malaysiaEntity.building}
                    <br />
                    {COMPANY_INFO.malaysiaEntity.street}
                    <br />
                    {COMPANY_INFO.malaysiaEntity.postalCode} {COMPANY_INFO.malaysiaEntity.city},{" "}
                    {COMPANY_INFO.malaysiaEntity.country}
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="mt-12 border-t border-border/60 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px]">
                  © {new Date().getFullYear()} SKAND TECHNOLOGIES SDN BHD. All rights reserved.
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-[11px]">
                <span className="text-muted-foreground">Kuala Lumpur, Malaysia</span>
                <span className="text-border">|</span>
                <span className="text-muted-foreground">
                  Web development boutique — Kuala Lumpur, Malaysia
                </span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </QueryClientProvider>
  );
}
