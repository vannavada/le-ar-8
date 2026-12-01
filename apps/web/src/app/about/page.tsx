import type { Metadata } from "next";
import Link from "next/link";
import { StaticPage, MailLink } from "@/components/layout/static-page";
import { SECTIONS } from "@/lib/sections";
import { CONTACT } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "le-ar-8 reads as “layer 8” — the human layer above the machine stack. One person writing for other people about tech, money, and work.",
};

export default function AboutPage() {
  const hubs = SECTIONS.filter((s) => s.slug !== "mindstream");

  return (
    <StaticPage
      title="About"
      lede="One person, writing for other people. No content farm, no committee."
    >
      <h2>The name</h2>
      <p>
        <strong>le-ar-8</strong> reads as <em>layer 8</em>. The OSI model that
        describes how networks work has seven layers, all of them machine.
        Engineers use &ldquo;layer 8&rdquo; for whatever sits above that stack:
        the person who thinks, decides, and writes. That&rsquo;s the idea behind
        this site. A human writes it, for other humans, and the machines come
        second.
      </p>
      <p>The name carries a few more meanings, and they all fit:</p>
      <ul>
        <li>
          <strong>lear</strong> is a real word. In Middle English and in
          Scottish and Northern English it means <em>to teach</em> or{" "}
          <em>to learn</em>. Learning, then making something from it, is
          what this site does.
        </li>
        <li>
          <strong>le · ar · 8</strong>: &ldquo;le&rdquo; is French for
          &ldquo;the&rdquo;, &ldquo;ar&rdquo; is augmentation, and 8 is{" "}
          <em>Ashta</em>, the sacred eight of the Hindu tradition, as in the
          eight directions and the eight forms of Lakshmi. Turned on its side,
          the 8 is also infinity.
        </li>
      </ul>

      <h2>What you&rsquo;ll find here</h2>
      <ul>
        {hubs.map((s) => (
          <li key={s.slug}>
            <Link href={s.href}>{s.name}</Link> — {s.description}
          </li>
        ))}
        <li>
          <Link href="/finance-hub/tools">Calculators</Link> — free financial
          tools, including several for people managing money across the US
          and India. They run in your browser, with no sign-up.
        </li>
        <li>
          <Link href="/now">Now</Link> — what I&rsquo;m focused on at the
          moment.
        </li>
      </ul>

      <h2>A bias, declared up front</h2>
      <p>
        I often think the older version was better. Better made, more durable,
        and with more character. That goes for phones, cars, cricket formats,
        television, and newspapers. Not always, though. When the new thing
        really is better, I&rsquo;ll say so.
      </p>

      <h2>How this site pays for itself</h2>
      <p>
        There are no paywalls, no subscriptions, and no reader accounts. Some
        articles contain affiliate links, and I may earn a small commission if
        you buy through one. That never changes what I write. See the{" "}
        <Link href="/disclosure">disclosure page</Link> for details. Some
        pages also point to{" "}
        <a href="https://nestmargin.com" target="_blank" rel="noopener noreferrer">
          nestmargin.com
        </a>
        , a cross-border finance product that I built and own.
      </p>

      <h2>Get in touch</h2>
      <p>
        Corrections, disagreements, and tips are welcome:{" "}
        <MailLink address={CONTACT.general} />. Or use the{" "}
        <Link href="/contact">contact page</Link>.
      </p>
    </StaticPage>
  );
}
