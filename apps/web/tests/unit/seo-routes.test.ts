import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";
import { CALCULATOR_SLUGS, STATIC_ROUTES } from "@/lib/seo-routes";

const APP_DIR = path.resolve(__dirname, "../../src/app");

function hasPage(route: string): boolean {
  const dir = route === "/" ? APP_DIR : path.join(APP_DIR, route);
  return fs.existsSync(path.join(dir, "page.tsx"));
}

describe("sitemap route registry", () => {
  it.each(STATIC_ROUTES)("static route %s has a page", (route) => {
    expect(hasPage(route)).toBe(true);
  });

  it.each(CALCULATOR_SLUGS)("calculator %s has a page", (slug) => {
    expect(hasPage(`/finance-hub/tools/${slug}`)).toBe(true);
  });

  it("every calculator page on disk is listed in CALCULATOR_SLUGS", () => {
    const toolsDir = path.join(APP_DIR, "finance-hub/tools");
    const onDisk = fs
      .readdirSync(toolsDir, { withFileTypes: true })
      .filter((d) => d.isDirectory() && fs.existsSync(path.join(toolsDir, d.name, "page.tsx")))
      .map((d) => d.name)
      .sort();
    expect([...CALCULATOR_SLUGS].sort()).toEqual(onDisk);
  });
});
