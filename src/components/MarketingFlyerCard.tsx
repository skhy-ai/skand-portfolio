import {
  CheckCircle2,
  Mail,
  MessageSquare,
  Printer,
  Globe,
  Rocket,
  Layers,
  RefreshCw,
  ShieldCheck,
  FlaskConical,
  CreditCard,
  CalendarCheck,
  LayoutDashboard,
  Lock,
  Database,
  Bell,
  Gauge,
  type LucideIcon,
} from "lucide-react";
import { COMPANY_INFO } from "@/lib/company-info";
import { Button } from "@/components/ui/button";

export interface FlyerOffering {
  id: string;
  title: string;
  startingPriceMYR: string;
  pricePrefix?: string;
  description: string;
  deliverables: string[];
  flyerImage?: string;
  flyerLead?: string;
  flyerBadges?: string[];
  tierLabel?: string;
}

const OFFERING_ICONS: Record<string, LucideIcon> = {
  prototype: FlaskConical,
  "launch-sprint": Rocket,
  mvp: Layers,
  retainer: RefreshCw,
  audit: ShieldCheck,
};

const BADGE_ICONS: Record<string, LucideIcon> = {
  FPX: CreditCard,
  DuitNow: CreditCard,
  Stripe: CreditCard,
  "FPX / DuitNow / Stripe": CreditCard,
  "Auth & Roles": Lock,
  Dashboard: LayoutDashboard,
  Subscriptions: RefreshCw,
  Reporting: LayoutDashboard,
  Bookings: CalendarCheck,
  Database: Database,
  "Email & WhatsApp": MessageSquare,
  "Security Review": ShieldCheck,
  Performance: Gauge,
  Notifications: Bell,
};

interface MarketingFlyerCardProps {
  offering: FlyerOffering;
  onPrint?: (offering: FlyerOffering) => void;
}

/**
 * Printable, human-led marketing flyer card for a single service offering.
 */
export function MarketingFlyerCard({ offering, onPrint }: MarketingFlyerCardProps) {
  const OfferingIcon = OFFERING_ICONS[offering.id] ?? Rocket;
  const priceLabel =
    offering.pricePrefix === "fixed"
      ? "Fixed Price"
      : offering.pricePrefix === "from"
        ? "Starting From"
        : "Price";
  return (
    <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-orange-200 bg-white/95 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-orange-400 hover:shadow-xl">
      {/* Flyer Top Banner */}
      <div className="flex items-center justify-between border-b border-orange-100 bg-orange-50/90 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-sm bg-orange-600 font-mono text-[10px] font-bold text-white">
            SK
          </span>
          <span className="font-mono text-[11px] font-bold tracking-wider text-orange-700 uppercase">
            SKAND TECHNOLOGIES
          </span>
        </div>
        <span className="rounded-full border border-orange-200 bg-white px-2.5 py-0.5 font-mono text-[10px] font-semibold text-orange-600">
          {offering.tierLabel || "Web Engineering"}
        </span>
      </div>

      {/* Illustrative persona photo hero (stock imagery, not an identified staff member) */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-orange-100 bg-orange-50">
        {offering.flyerImage ? (
          <img
            src={offering.flyerImage}
            alt={`${offering.title} — ${offering.flyerLead || "SKAND Technologies Team"}`}
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : null}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-white/95 via-white/75 to-transparent px-4 pt-8 pb-2.5 flex items-end justify-between gap-2">
          <span className="inline-block rounded-md border border-orange-200 bg-white/95 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-orange-700 shadow-xs">
            {offering.flyerLead || "SKAND Technologies Team • Kuala Lumpur"}
          </span>
          <span className="hidden sm:inline-block font-mono text-[9px] uppercase tracking-wider text-orange-600/80">
            Illustrative photo
          </span>
        </div>
      </div>

      {/* Flyer Body */}
      <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
        <div className="space-y-3">
          <div className="flex items-baseline justify-between gap-2 border-b border-orange-100 pb-3">
            <h3 className="text-lg font-bold leading-snug text-orange-600 flex items-center gap-2">
              <OfferingIcon className="h-5 w-5 shrink-0 text-orange-500" aria-hidden="true" />
              {offering.title}
            </h3>
            <div className="shrink-0 text-right">
              <span className="block font-mono text-[9px] uppercase tracking-wider text-orange-500">
                {priceLabel}
              </span>
              <span className="font-mono text-xl font-bold text-orange-700">
                RM {offering.startingPriceMYR}
              </span>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-orange-700/90">{offering.description}</p>

          {offering.flyerBadges && offering.flyerBadges.length > 0 && (
            <div className="flex flex-wrap gap-1.5" aria-label="Included payment and platform features">
              {offering.flyerBadges.map((badge) => {
                const BadgeIcon = BADGE_ICONS[badge] ?? CreditCard;
                return (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-1 rounded-full border border-orange-300 bg-orange-100/80 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-orange-700"
                  >
                    <BadgeIcon className="h-3 w-3 text-orange-600" aria-hidden="true" />
                    {badge}
                  </span>
                );
              })}
            </div>
          )}

          <div className="space-y-1.5 pt-1">
            <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-orange-600">
              Included in This Package
            </span>
            <ul className="space-y-1.5 text-xs text-orange-700">
              {offering.deliverables.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-500" />
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Flyer Footer Contact Strip */}
        <div className="space-y-3 border-t border-orange-100 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-orange-700">
            <span className="inline-flex items-center gap-1">
              <Globe className="h-3 w-3 text-orange-500" /> skand.systems
            </span>
            <span className="inline-flex items-center gap-1">
              <Mail className="h-3 w-3 text-orange-500" /> {COMPANY_INFO.contact.primaryEmail}
            </span>
            <span className="inline-flex items-center gap-1">
              <MessageSquare className="h-3 w-3 text-orange-500" />{" "}
              {COMPANY_INFO.contact.whatsappMalaysia}
            </span>
          </div>

          <div className="no-print flex items-center gap-2">
            <a
              href={`${COMPANY_INFO.contact.whatsappUrl}%20I%20am%20interested%20in%20${encodeURIComponent(offering.title)}`}
              target="_blank"
              rel="noreferrer"
              className="flex-1"
            >
              <Button size="sm" className="w-full text-xs font-semibold">
                Book Consultation
              </Button>
            </a>
            {onPrint && (
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => onPrint(offering)}
                className="text-xs"
                title="Open printable marketing flyer"
              >
                <Printer className="mr-1.5 h-3.5 w-3.5" />
                Flyer
              </Button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
