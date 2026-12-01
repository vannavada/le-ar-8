// Pure helpers for the affiliate admin form: presets, form <-> API mapping,
// and validation that mirrors the router's zod schema (so errors show inline
// instead of as a raw tRPC error).

export const NETWORK_PRESETS = [
  { value: "amazon", label: "Amazon Associates", baseUrl: "https://www.amazon.com" },
  { value: "impact", label: "Impact", baseUrl: "https://impact.com" },
  { value: "cj", label: "CJ Affiliate", baseUrl: "https://www.cj.com" },
  { value: "shareasale", label: "ShareASale", baseUrl: "https://www.shareasale.com" },
  { value: "partnerstack", label: "PartnerStack", baseUrl: "https://partnerstack.com" },
  { value: "direct", label: "Direct (merchant's own program)", baseUrl: "" },
] as const;

export type ProgramForm = {
  name: string;
  network: string;
  affiliateId: string;
  baseUrl: string;
  commission: string;
  /** Comma-separated in the form; an array in the API. */
  categories: string;
  active: boolean;
};

export type ProgramInput = {
  name: string;
  network: string;
  affiliateId: string;
  baseUrl: string;
  /** null clears a previously set commission. */
  commission: string | null;
  categories: string[];
  active: boolean;
};

export function emptyProgramForm(): ProgramForm {
  return {
    name: "",
    network: "amazon",
    affiliateId: "",
    baseUrl: "https://www.amazon.com",
    commission: "",
    categories: "",
    active: true,
  };
}

export function programToForm(p: {
  name: string;
  network: string;
  affiliateId: string;
  baseUrl: string;
  commission: string | null;
  categories: string[];
  active: boolean;
}): ProgramForm {
  return {
    name: p.name,
    network: p.network,
    affiliateId: p.affiliateId,
    baseUrl: p.baseUrl,
    commission: p.commission ?? "",
    categories: p.categories.join(", "),
    active: p.active,
  };
}

export function parseCategories(raw: string): string[] {
  const seen = new Set<string>();
  for (const part of raw.split(",")) {
    const c = part.trim().toLowerCase();
    if (c) seen.add(c);
  }
  return [...seen];
}

export function formToInput(f: ProgramForm): ProgramInput {
  const commission = f.commission.trim();
  return {
    name: f.name.trim(),
    network: f.network.trim().toLowerCase(),
    affiliateId: f.affiliateId.trim(),
    baseUrl: f.baseUrl.trim(),
    commission: commission || null,
    categories: parseCategories(f.categories),
    active: f.active,
  };
}

function isHttpUrl(s: string): boolean {
  try {
    const u = new URL(s);
    return u.protocol === "https:" || u.protocol === "http:";
  } catch {
    return false;
  }
}

/** Returns human-readable problems; empty array means valid. */
export function validateProgramForm(f: ProgramForm): string[] {
  const input = formToInput(f);
  const problems: string[] = [];
  if (!input.name) problems.push("Name is required.");
  else if (input.name.length > 100) problems.push("Name must be 100 characters or fewer.");
  if (!input.network) problems.push("Network is required.");
  else if (input.network.length > 50) problems.push("Network must be 50 characters or fewer.");
  if (!input.affiliateId) problems.push("Tracking ID is required.");
  else if (input.affiliateId.length > 100) problems.push("Tracking ID must be 100 characters or fewer.");
  if (!isHttpUrl(input.baseUrl)) problems.push("Base URL must be a full URL, e.g. https://www.amazon.com.");
  if (input.commission && input.commission.length > 50)
    problems.push("Commission must be 50 characters or fewer.");
  return problems;
}
