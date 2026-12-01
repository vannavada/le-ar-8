export const dynamic = "force-dynamic";

import { requireAdmin } from "@/lib/require-editor";
import { AffiliateManager } from "@/components/admin/AffiliateManager";

export const metadata = {
  title: "Affiliate programs · Admin",
  robots: { index: false, follow: false },
};

export default async function AffiliateAdminPage() {
  await requireAdmin();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <header className="mb-8">
        <p className="text-xs uppercase tracking-widest text-muted-foreground">Admin</p>
        <h1 className="font-serif text-3xl font-normal text-foreground">
          Affiliate programs
        </h1>
        <p className="mt-2 text-sm text-muted-foreground max-w-2xl">
          The programs the editor&apos;s link helper and product cards draw on. An
          inactive program stays on record but stops generating links.
          Tracking IDs aren&apos;t secret, since they appear in every outbound URL.
        </p>
      </header>
      <AffiliateManager />
    </div>
  );
}
