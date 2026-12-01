import type { Metadata } from "next";
import Link from "next/link";
import { StaticPage, MailLink } from "@/components/layout/static-page";
import { CONTACT, LEGAL_LAST_UPDATED } from "@/lib/site";

export const metadata: Metadata = {
  title: "Affiliate Disclosure",
  description:
    "How le-ar-8 earns money: affiliate links, the Amazon Associates program, and the owner's own product nestmargin.com.",
};

export default function DisclosurePage() {
  return (
    <StaticPage
      title="Affiliate Disclosure"
      meta={`Last updated ${LEGAL_LAST_UPDATED}`}
    >
      <p>
        le-ar-8 is free to read. To pay for itself, some articles include{" "}
        <strong>affiliate links</strong>. If you click one and buy something, I
        may earn a commission. It costs you nothing extra. Articles with
        affiliate links say so at the top.
      </p>

      <h2>Amazon Associates</h2>
      <p>
        <strong>As an Amazon Associate I earn from qualifying purchases.</strong>{" "}
        le-ar-8 participates in the Amazon Services LLC Associates Program, an
        affiliate advertising program that lets sites earn fees by linking to
        Amazon.com.
      </p>

      <h2>Other programs</h2>
      <p>
        I may also join affiliate programs run by other retailers and brands.
        The same rules apply: links are disclosed, and commissions don&rsquo;t
        affect what I recommend.
      </p>

      <h2>My own product</h2>
      <p>
        Some pages, especially in FinanceHub and on the calculators, link to{" "}
        <a href="https://nestmargin.com" target="_blank" rel="noopener noreferrer">
          nestmargin.com
        </a>
        . I built nestmargin and I own it, so I have a financial interest in it.
        I&rsquo;m telling you that directly instead of dressing it up as an
        independent recommendation.
      </p>

      <h2>What doesn&rsquo;t happen</h2>
      <ul>
        <li>No paid reviews. Brands can&rsquo;t buy coverage or a verdict.</li>
        <li>
          Free review units, if I ever accept one, will be disclosed in the
          article itself.
        </li>
        <li>
          A higher commission never earns a product a better rating. If
          something isn&rsquo;t worth buying, I&rsquo;ll say so, even when
          there&rsquo;s an affiliate link next to it.
        </li>
      </ul>

      <p>
        Questions about any of this: <MailLink address={CONTACT.affiliate} />.
        See also the <Link href="/privacy">privacy policy</Link> for how
        affiliate partners may use cookies.
      </p>
    </StaticPage>
  );
}
