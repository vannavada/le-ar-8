import type { Metadata } from "next";
import Link from "next/link";
import { StaticPage, MailLink } from "@/components/layout/static-page";
import {
  CONTACT,
  GOVERNING_LAW,
  LEGAL_LAST_UPDATED,
  SITE_OPERATOR,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms of use for lear8.com, covering content ownership, calculator and finance disclaimers, and affiliate links.",
};

export default function TermsPage() {
  return (
    <StaticPage title="Terms of Use" meta={`Last updated ${LEGAL_LAST_UPDATED}`}>
      <p>
        These terms apply when you use lear8.com (&ldquo;le-ar-8&rdquo;, the
        &ldquo;site&rdquo;), operated by {SITE_OPERATOR}. By using the site, you
        agree to them. If you don&rsquo;t agree, please don&rsquo;t use the
        site.
      </p>

      <h2>Not financial, tax, or legal advice</h2>
      <p>
        The articles and calculators are for <strong>general information and
        education only</strong>. They are not personalised financial,
        investment, tax, or legal advice, and they don&rsquo;t create an
        advisory relationship of any kind. Cross-border rules, including NRO/NRE
        repatriation, DTAA, TDS, capital gains, FEMA and IRS requirements,
        change often and depend on your circumstances. Calculator results are
        estimates. They rest on the assumptions shown, the rates in effect when
        they were written, and exchange rates that can be delayed. Before you
        act, check with a qualified professional, such as a CPA, a chartered
        accountant, or a registered adviser.
      </p>

      <h2>Opinions and reviews</h2>
      <p>
        Reviews and essays are my own opinions. Product details, prices, and
        availability change, so check them with the seller before you buy.
      </p>

      <h2>Affiliate links</h2>
      <p>
        Some links are affiliate links, and I may earn a commission from them.
        Purchases you make through them are between you and the retailer.
        Details are on the <Link href="/disclosure">disclosure page</Link>.
      </p>

      <h2>Content ownership</h2>
      <p>
        Unless stated otherwise, the writing, design, and original graphics on
        this site are &copy; {SITE_OPERATOR}. You&rsquo;re welcome to quote
        short excerpts with a link back to the original. Please don&rsquo;t
        republish whole articles without permission. Trademarks and product
        names belong to their owners. Mentioning them doesn&rsquo;t mean
        they endorse this site.
      </p>
      <p>
        The site&rsquo;s source code is published separately under its own
        open-source license. That license covers the code, not the written
        content.
      </p>

      <h2>Acceptable use</h2>
      <p>
        Please don&rsquo;t try to disrupt the site, get into areas reserved
        for authors, or scrape it in a way that degrades service for other
        readers.
      </p>

      <h2>No warranty; limitation of liability</h2>
      <p>
        The site is provided &ldquo;as is&rdquo;, without warranties of any
        kind, including accuracy, completeness, or fitness for a particular
        purpose. To the fullest extent the law allows, {SITE_OPERATOR} is not
        liable for any loss or damage from your use of the site or your
        reliance on its content or calculators, including financial or tax
        consequences.
      </p>

      <h2>External links</h2>
      <p>
        I&rsquo;m not responsible for the content, policies, or practices of
        the third-party sites this site links to.
      </p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of {GOVERNING_LAW}.</p>

      <h2>Changes and contact</h2>
      <p>
        I may update these terms. When I do, the date at the top will change.
        Questions: <MailLink address={CONTACT.legal} />.
      </p>
    </StaticPage>
  );
}
