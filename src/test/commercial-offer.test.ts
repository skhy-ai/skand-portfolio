import { describe, expect, it } from "vitest";

import { COMPANY_INFO } from "@/lib/company-info";

describe("Commercial offer SSOT (ADR-0001)", () => {
  it("publishes contact@skand.systems as the primary/inquiry email", () => {
    expect(COMPANY_INFO.contact.primaryEmail).toBe("contact@skand.systems");
    expect(COMPANY_INFO.contact.inquiryEmail).toBe("contact@skand.systems");
  });

  it("carries the fixed MYR price ladder with no discount tiers", () => {
    const pricing = COMPANY_INFO.pricing as unknown as Record<string, unknown>;
    expect(pricing).not.toHaveProperty("christmasOffer");
    expect(pricing).not.toHaveProperty("core");
    expect(pricing).not.toHaveProperty("enterprise");
    expect(pricing).not.toHaveProperty("enterpriseAddons");

    expect(COMPANY_INFO.pricing.prototype.startingPriceMYR).toBe("1,500");
    expect(COMPANY_INFO.pricing.prototype.description).toMatch(/credited/i);

    const byId = Object.fromEntries(COMPANY_INFO.pricing.offers.map((o) => [o.id, o]));
    expect(byId["launch-sprint"].startingPriceMYR).toBe("9,800");
    expect(byId["launch-sprint"].unit).toMatch(/fixed · 3 weeks/);
    expect(byId["mvp"].startingPriceMYR).toBe("24,800");
    expect(byId["retainer"].startingPriceMYR).toBe("1,500");
    expect(byId["retainer"].unit).toMatch(/per month/);
    expect(byId["audit"].startingPriceMYR).toBe("2,800");
    expect(COMPANY_INFO.pricing.terms.upfront).toBe("50% upfront");

    const pricingJson = JSON.stringify(COMPANY_INFO.pricing);
    expect(pricingJson).not.toMatch(/25%|christmas|8,500/i);
  });

  it("labels GeoHy and Swarn Capital as external Clients, never internal/Labs-owned", () => {
    const byId = Object.fromEntries(COMPANY_INFO.clients.map((c) => [c.id, c]));
    expect(byId["geohy"].relationship).toBe("Client");
    expect(byId["swarn"].relationship).toBe("Client");
    expect(byId["geohy"].display).not.toBe("Labs-only");
    expect(byId["swarn"].display).not.toBe("Labs-only");

    expect(byId["aimiddleware"].relationship).toBe("SKAND Sibling Company");
    expect(byId["skhy"].relationship).toBe("SKAND Sibling Company");
    expect(byId["shieldpq"].relationship).toBe("SKAND Sibling Company");
    expect(byId["skhy"].display).toBe("Labs-only");
    expect(byId["shieldpq"].display).toBe("Labs-only");
  });

  it("keeps Stratoforge as a Separate Company outside clients[]", () => {
    expect(COMPANY_INFO.clients.map((c) => c.id)).not.toContain("stratoforge");

    const stratoforge = COMPANY_INFO.separateCompanies.find((c) => c.id === "stratoforge");
    expect(stratoforge).toBeDefined();
    expect(stratoforge?.relationship).toBe("Separate Company");
    expect(stratoforge?.url).toBe("https://stratoforge.space");
    expect(stratoforge?.domain).toBe("stratoforge.space");
    expect(stratoforge?.display).toBe("portfolio-example");
  });
});
