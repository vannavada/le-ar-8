// Site-wide constants: canonical URL, operator, and contact routing.
// Single source of truth for legal pages, footer, sitemap and robots.

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://lear8.com"
).replace(/\/$/, "");

export const SITE_NAME = "le-ar-8";

/** Legal operator named on Terms/Privacy. Confirm before launch. */
export const SITE_OPERATOR = "Varahi Holdings";

/** Governing law for the Terms of Use. */
export const GOVERNING_LAW = "the Commonwealth of Virginia, United States";

/** Date shown as "Last updated" on Privacy and Terms. Bump when either changes. */
export const LEGAL_LAST_UPDATED = "December 1, 2026";

// Email routing (see project notes): every alias below forwards to the owner.
export const CONTACT = {
  general: "info@lear8.com",
  support: "support@lear8.com",
  legal: "legal@lear8.com",
  affiliate: "affiliate@lear8.com",
  billing: "billing@lear8.com",
} as const;
