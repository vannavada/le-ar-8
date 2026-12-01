import type { ReactNode } from "react";

interface StaticPageProps {
  title: string;
  /** One-line dek under the title. */
  lede?: ReactNode;
  /** e.g. "Last updated December 1, 2026" for legal pages. */
  meta?: string;
  children: ReactNode;
}

/**
 * Shell for long-form static pages (About, Privacy, Terms, Contact, Disclosure).
 * Same measure and type scale as /now and article pages.
 */
export function StaticPage({ title, lede, meta, children }: StaticPageProps) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <header className="mb-8">
        <h1 className="font-serif text-3xl sm:text-4xl font-normal text-foreground">
          {title}
        </h1>
        {lede && (
          <p className="mt-2 text-base text-muted-foreground leading-relaxed">
            {lede}
          </p>
        )}
        {meta && <p className="mt-2 text-xs text-muted-foreground">{meta}</p>}
      </header>
      <div className="prose prose-neutral dark:prose-invert max-w-none prose-headings:font-serif prose-headings:font-normal prose-a:text-primary prose-a:no-underline hover:prose-a:underline">
        {children}
      </div>
    </div>
  );
}

export function MailLink({ address }: { address: string }) {
  return <a href={`mailto:${address}`}>{address}</a>;
}
