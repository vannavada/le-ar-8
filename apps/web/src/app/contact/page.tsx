import type { Metadata } from "next";
import { StaticPage, MailLink } from "@/components/layout/static-page";
import { CONTACT } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "How to reach le-ar-8: corrections, partnerships, affiliate and legal enquiries.",
};

const ROUTES: { label: string; address: string; note: string }[] = [
  {
    label: "General",
    address: CONTACT.general,
    note: "Corrections, feedback, article ideas, or just saying hello.",
  },
  {
    label: "Site problems",
    address: CONTACT.support,
    note: "A broken page, a calculator giving odd results, something that doesn’t load.",
  },
  {
    label: "Brands & affiliate programs",
    address: CONTACT.affiliate,
    note: "Partnerships and affiliate programs. I don’t accept paid reviews.",
  },
  {
    label: "Legal & privacy",
    address: CONTACT.legal,
    note: "Privacy requests, copyright notices, and anything else legal.",
  },
];

export default function ContactPage() {
  return (
    <StaticPage
      title="Contact"
      lede="There’s no contact form. Pick the address that fits and email me. Every message reaches me directly."
    >
      <dl className="not-prose divide-y divide-border border-y border-border">
        {ROUTES.map((r) => (
          <div key={r.address} className="py-4 grid gap-1 sm:grid-cols-[12rem_1fr] sm:gap-6">
            <dt className="text-sm font-medium text-foreground">{r.label}</dt>
            <dd className="text-sm text-muted-foreground">
              <a
                href={`mailto:${r.address}`}
                className="text-primary hover:underline"
              >
                {r.address}
              </a>
              <span className="block mt-1">{r.note}</span>
            </dd>
          </div>
        ))}
      </dl>
      <p>
        I read everything. I can&rsquo;t promise to answer everything. If you
        spot an error in an article, please send a correction to{" "}
        <MailLink address={CONTACT.general} /> and I&rsquo;ll fix it.
      </p>
    </StaticPage>
  );
}
