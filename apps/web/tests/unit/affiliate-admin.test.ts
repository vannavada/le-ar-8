import { describe, it, expect } from "vitest";
import {
  emptyProgramForm,
  formToInput,
  parseCategories,
  programToForm,
  validateProgramForm,
} from "@/lib/affiliate-admin";

describe("parseCategories", () => {
  it("trims, lowercases, drops blanks and dedupes", () => {
    expect(parseCategories(" Electronics, cars ,, electronics,Writing Instruments ")).toEqual([
      "electronics",
      "cars",
      "writing instruments",
    ]);
  });
  it("empty string → empty array", () => {
    expect(parseCategories("")).toEqual([]);
  });
});

describe("formToInput", () => {
  it("maps a filled Amazon form", () => {
    const input = formToInput({
      ...emptyProgramForm(),
      name: "  Amazon Associates ",
      affiliateId: " lear8-20 ",
      commission: "1–10%",
      categories: "electronics, cars",
    });
    expect(input).toEqual({
      name: "Amazon Associates",
      network: "amazon",
      affiliateId: "lear8-20",
      baseUrl: "https://www.amazon.com",
      commission: "1–10%",
      categories: ["electronics", "cars"],
      active: true,
    });
  });

  it("blank commission becomes null so an edit can clear it", () => {
    expect(formToInput({ ...emptyProgramForm(), commission: "   " }).commission).toBeNull();
  });

  it("lowercases the network key", () => {
    expect(formToInput({ ...emptyProgramForm(), network: "AWIN" }).network).toBe("awin");
  });
});

describe("programToForm round-trip", () => {
  it("DB row → form → input preserves values", () => {
    const row = {
      name: "Wise",
      network: "partnerstack",
      affiliateId: "natraj123",
      baseUrl: "https://wise.com",
      commission: null,
      categories: ["remittance", "fx"],
      active: false,
    };
    expect(formToInput(programToForm(row))).toEqual({ ...row, commission: null });
  });
});

describe("validateProgramForm", () => {
  it("a complete form is valid", () => {
    expect(
      validateProgramForm({ ...emptyProgramForm(), name: "Amazon", affiliateId: "lear8-20" })
    ).toEqual([]);
  });

  it("reports every missing required field", () => {
    const problems = validateProgramForm({
      ...emptyProgramForm(),
      network: " ",
      baseUrl: "",
    });
    expect(problems).toHaveLength(4);
    expect(problems.join(" ")).toMatch(/Name/);
    expect(problems.join(" ")).toMatch(/Network/);
    expect(problems.join(" ")).toMatch(/Tracking ID/);
    expect(problems.join(" ")).toMatch(/Base URL/);
  });

  it("rejects non-http base URLs", () => {
    const f = { ...emptyProgramForm(), name: "X", affiliateId: "y", baseUrl: "amazon.com" };
    expect(validateProgramForm(f)).toEqual([
      "Base URL must be a full URL, e.g. https://www.amazon.com.",
    ]);
    expect(validateProgramForm({ ...f, baseUrl: "javascript:alert(1)" })).toHaveLength(1);
  });

  it("enforces router length limits", () => {
    const f = { ...emptyProgramForm(), name: "n".repeat(101), affiliateId: "y" };
    expect(validateProgramForm(f)).toEqual(["Name must be 100 characters or fewer."]);
  });
});
