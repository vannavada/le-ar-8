import Link from "next/link";
import { SECTIONS } from "@/lib/sections";

const LINK = "text-xs text-muted-foreground hover:text-foreground transition-colors";

const SITE_LINKS = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/disclosure", label: "Affiliate disclosure" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 py-3 flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <span className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} le-ar-8
          </span>
          <nav aria-label="Sections" className="flex flex-wrap gap-x-4 gap-y-1">
            {SECTIONS.filter((s) => s.slug !== "mindstream").map((s) => (
              <Link key={s.slug} href={s.href} className={LINK}>
                {s.name}
              </Link>
            ))}
            <Link href="/now" className={LINK}>
              Now
            </Link>
          </nav>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <p className="text-[11px] text-muted-foreground/80">
            As an Amazon Associate I earn from qualifying purchases. Not financial advice.
          </p>
          <nav aria-label="Site" className="flex flex-wrap gap-x-4 gap-y-1">
            {SITE_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className={LINK}>
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
