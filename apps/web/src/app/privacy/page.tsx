import type { Metadata } from "next";
import Link from "next/link";
import { StaticPage, MailLink } from "@/components/layout/static-page";
import { CONTACT, LEGAL_LAST_UPDATED, SITE_OPERATOR } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "le-ar-8 has no reader accounts, no comments, and no ad trackers. This policy covers the little data it does handle.",
};

// Keep this page honest: update it when analytics (Phase 8), the /shop
// (Printful + Stripe), or reader accounts ship, since each changes what's collected.

export default function PrivacyPage() {
  return (
    <StaticPage
      title="Privacy Policy"
      meta={`Last updated ${LEGAL_LAST_UPDATED}`}
      lede="Short version: you can read everything here without an account, and I don’t track you across the web."
    >
      <p>
        This policy covers lear8.com (&ldquo;le-ar-8&rdquo;), operated by{" "}
        {SITE_OPERATOR} (&ldquo;I&rdquo;, &ldquo;me&rdquo;). It describes what
        information the site handles and why.
      </p>

      <h2>What I don&rsquo;t collect</h2>
      <ul>
        <li>There are no reader accounts, sign-ups, comments, or newsletters.</li>
        <li>There are no advertising networks or cross-site ad trackers.</li>
        <li>
          <strong>Calculator inputs never leave your browser.</strong> The
          calculations run entirely on your device. The only network request
          a calculator makes is to fetch the current USD→INR exchange rate,
          and that request contains none of your numbers.
        </li>
      </ul>

      <h2>What is collected</h2>
      <ul>
        <li>
          <strong>Server logs.</strong> The site is hosted on Vercel. Like any
          web host, Vercel automatically records basic request data such as IP
          address, browser type, the page requested, and the time. These logs
          are used to keep the site running and secure, and Vercel keeps them
          only for a limited period.
        </li>
        <li>
          <strong>Email.</strong> If you email me, I receive your address and
          whatever you write. I use it to reply. I don&rsquo;t add you to any
          list, and I don&rsquo;t sell or share it.
        </li>
      </ul>

      <h2>Cookies and local storage</h2>
      <ul>
        <li>
          <strong>Theme preference.</strong> Your light or dark mode choice is
          saved in your browser&rsquo;s local storage. It never reaches the
          server.
        </li>
        <li>
          <strong>Sign-in cookie.</strong> Only the site&rsquo;s authors sign
          in. Readers never receive this cookie.
        </li>
        <li>
          <strong>Affiliate partners.</strong> If you click an affiliate link
          (to Amazon, for example), the retailer may set its own cookies to
          credit the referral. Those cookies are covered by the
          retailer&rsquo;s privacy policy, not this one. See the{" "}
          <Link href="/disclosure">affiliate disclosure</Link>.
        </li>
      </ul>

      <h2>Third-party services</h2>
      <ul>
        <li>Vercel hosts the site.</li>
        <li>Neon provides the database that stores published articles.</li>
        <li>
          Frankfurter (European Central Bank reference rates) supplies
          exchange rates. My server requests the rate, so your browser never
          contacts Frankfurter.
        </li>
      </ul>
      <p>None of these services receive data that identifies you as a reader.</p>

      <h2>Children</h2>
      <p>
        This site is meant for adults and doesn&rsquo;t knowingly collect
        information from children under 13.
      </p>

      <h2>Your rights</h2>
      <p>
        Depending on where you live (for example under the GDPR, or US state
        laws such as the CCPA or Virginia&rsquo;s VCDPA), you may have the
        right to access or delete personal information about you. Because the
        site keeps so little, the most likely case is an email you sent me. To
        make a request, email <MailLink address={CONTACT.legal} />.
      </p>

      <h2>Changes</h2>
      <p>
        If the site starts collecting something new, such as privacy-friendly
        analytics or orders from a future merch shop, I&rsquo;ll update this
        page first and change the date at the top.
      </p>
    </StaticPage>
  );
}
