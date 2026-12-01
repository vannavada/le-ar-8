// Static, indexable routes for sitemap.xml. Article URLs are added from the
// database at request time in app/sitemap.ts.
//
// tests/unit/seo-routes.test.ts fails if a listed route has no page, or a
// calculator page exists but is missing here. Keep both in sync.

export const CALCULATOR_SLUGS = [
  "time-to-fi",
  "coast-fire",
  "real-return",
  "opportunity-cost",
  "lifestyle-inflation",
  "subscription-cost",
  "salary-negotiation",
  "money-location",
  "crossborder-property",
  "moving-back",
  "nri-repatriation",
  "gift-remittance",
  "dual-tax-residency",
] as const;

/** Hub indexes, the /now page and trust pages. MindStream is left out until it has posts. */
export const STATIC_ROUTES = [
  "/",
  "/tech-vault",
  "/thought-forge",
  "/finance-hub",
  "/learn-hub",
  "/finance-hub/tools",
  "/now",
  "/about",
  "/contact",
  "/disclosure",
  "/privacy",
  "/terms",
] as const;

/** Paths crawlers should skip: author-only and API routes. */
export const DISALLOWED_PATHS = [
  "/admin",
  "/auth",
  "/api",
  "/*/new",
  "/*/edit",
  "/now/edit",
];
