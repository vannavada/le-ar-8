"use client";

import { useState } from "react";
import { trpc } from "@/trpc";
import { Button } from "@/components/ui/button";
import { buildAffiliateUrl } from "@/lib/affiliate";
import {
  NETWORK_PRESETS,
  emptyProgramForm,
  formToInput,
  programToForm,
  validateProgramForm,
  type ProgramForm,
} from "@/lib/affiliate-admin";

const FIELD =
  "w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground " +
  "focus:outline-none focus:ring-2 focus:ring-ring";
const LABEL = "block text-xs font-medium text-muted-foreground mb-1";

type Mode = { kind: "closed" } | { kind: "create" } | { kind: "edit"; id: string };

export function AffiliateManager() {
  const utils = trpc.useUtils();
  const { data: programs, isLoading, error } = trpc.affiliate.list.useQuery();

  const [mode, setMode] = useState<Mode>({ kind: "closed" });
  const [form, setForm] = useState<ProgramForm>(emptyProgramForm());
  const [errors, setErrors] = useState<string[]>([]);

  const refresh = () => {
    void utils.affiliate.list.invalidate();
    void utils.affiliate.listActive.invalidate();
  };

  const close = () => {
    setMode({ kind: "closed" });
    setForm(emptyProgramForm());
    setErrors([]);
  };

  const create = trpc.affiliate.create.useMutation({
    onSuccess: () => {
      refresh();
      close();
    },
    onError: (e) => setErrors([e.message]),
  });
  const update = trpc.affiliate.update.useMutation({
    onSuccess: () => {
      refresh();
      close();
    },
    onError: (e) => setErrors([e.message]),
  });
  const toggle = trpc.affiliate.update.useMutation({ onSuccess: refresh });

  const saving = create.isPending || update.isPending;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const problems = validateProgramForm(form);
    if (problems.length) {
      setErrors(problems);
      return;
    }
    const input = formToInput(form);
    if (mode.kind === "edit") update.mutate({ id: mode.id, data: input });
    else create.mutate(input);
  }

  const set = <K extends keyof ProgramForm>(key: K, value: ProgramForm[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const preview =
    form.network === "amazon" && form.affiliateId.trim()
      ? buildAffiliateUrl(
          { id: "preview", name: form.name, network: "amazon", affiliateId: form.affiliateId.trim(), baseUrl: form.baseUrl },
          "B0EXAMPLE1"
        )
      : null;

  return (
    <div className="space-y-8">
      {/* ---- List ---- */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-medium text-foreground">
            {programs ? `${programs.length} program${programs.length === 1 ? "" : "s"}` : "Programs"}
          </h2>
          {mode.kind === "closed" && (
            <Button size="sm" onClick={() => setMode({ kind: "create" })}>
              Add program
            </Button>
          )}
        </div>

        {isLoading && <p className="text-sm text-muted-foreground">Loading…</p>}
        {error && <p className="text-sm text-red-500">Couldn&apos;t load programs: {error.message}</p>}

        {programs && programs.length === 0 && (
          <div className="rounded-lg border border-dashed border-border p-8 text-center">
            <p className="text-sm text-muted-foreground">
              No programs yet. Add Amazon Associates first. The editor&apos;s link
              helper uses it to tag product links.
            </p>
          </div>
        )}

        {programs && programs.length > 0 && (
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left text-xs text-muted-foreground">
                <tr>
                  <th className="px-4 py-2 font-medium">Program</th>
                  <th className="px-4 py-2 font-medium">Network</th>
                  <th className="px-4 py-2 font-medium">Tracking ID</th>
                  <th className="px-4 py-2 font-medium hidden md:table-cell">Commission</th>
                  <th className="px-4 py-2 font-medium hidden lg:table-cell">Categories</th>
                  <th className="px-4 py-2 font-medium">Status</th>
                  <th className="px-4 py-2" />
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {programs.map((p) => (
                  <tr key={p.id} className={p.active ? "" : "opacity-60"}>
                    <td className="px-4 py-3">
                      <div className="font-medium text-foreground">{p.name}</div>
                      <a
                        href={p.baseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-muted-foreground hover:text-primary"
                      >
                        {p.baseUrl.replace(/^https?:\/\//, "")}
                      </a>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{p.network}</td>
                    <td className="px-4 py-3 font-mono text-xs">{p.affiliateId}</td>
                    <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">
                      {p.commission ?? "—"}
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell">
                      <div className="flex flex-wrap gap-1">
                        {p.categories.length === 0 && <span className="text-muted-foreground">—</span>}
                        {p.categories.map((c) => (
                          <span key={c} className="rounded bg-muted px-1.5 py-0.5 text-[11px] text-muted-foreground">
                            {c}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={
                          "inline-flex items-center gap-1.5 text-xs " +
                          (p.active ? "text-foreground" : "text-muted-foreground")
                        }
                      >
                        <span
                          className={"h-1.5 w-1.5 rounded-full " + (p.active ? "bg-primary" : "bg-muted-foreground")}
                        />
                        {p.active ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <button
                        type="button"
                        className="text-xs text-primary hover:underline mr-3"
                        onClick={() => {
                          setMode({ kind: "edit", id: p.id });
                          setForm(programToForm(p));
                          setErrors([]);
                        }}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        disabled={toggle.isPending}
                        className="text-xs text-muted-foreground hover:text-foreground disabled:opacity-50"
                        onClick={() => toggle.mutate({ id: p.id, data: { active: !p.active } })}
                      >
                        {p.active ? "Deactivate" : "Activate"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* ---- Create / edit form ---- */}
      {mode.kind !== "closed" && (
        <section className="rounded-lg border border-border bg-card p-6">
          <h2 className="font-serif text-xl font-normal text-foreground mb-4">
            {mode.kind === "edit" ? "Edit program" : "Add program"}
          </h2>

          <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2" noValidate>
            <div>
              <label className={LABEL} htmlFor="aff-name">Name</label>
              <input
                id="aff-name"
                className={FIELD}
                value={form.name}
                onChange={(e) => set("name", e.target.value)}
                placeholder="Amazon Associates"
              />
            </div>

            <div>
              <label className={LABEL} htmlFor="aff-network">Network</label>
              <select
                id="aff-network"
                className={FIELD}
                value={NETWORK_PRESETS.some((n) => n.value === form.network) ? form.network : "other"}
                onChange={(e) => {
                  const preset = NETWORK_PRESETS.find((n) => n.value === e.target.value);
                  setForm((f) => ({
                    ...f,
                    network: e.target.value === "other" ? "" : e.target.value,
                    baseUrl: f.baseUrl || preset?.baseUrl || "",
                  }));
                }}
              >
                {NETWORK_PRESETS.map((n) => (
                  <option key={n.value} value={n.value}>{n.label}</option>
                ))}
                <option value="other">Other…</option>
              </select>
              {!NETWORK_PRESETS.some((n) => n.value === form.network) && (
                <input
                  aria-label="Custom network key"
                  className={FIELD + " mt-2"}
                  value={form.network}
                  onChange={(e) => set("network", e.target.value.toLowerCase())}
                  placeholder="network key, e.g. awin"
                />
              )}
            </div>

            <div>
              <label className={LABEL} htmlFor="aff-id">Tracking ID / tag</label>
              <input
                id="aff-id"
                className={FIELD + " font-mono"}
                value={form.affiliateId}
                onChange={(e) => set("affiliateId", e.target.value)}
                placeholder={form.network === "amazon" ? "lear8-20" : "your publisher ID"}
              />
            </div>

            <div>
              <label className={LABEL} htmlFor="aff-url">Base URL</label>
              <input
                id="aff-url"
                className={FIELD}
                value={form.baseUrl}
                onChange={(e) => set("baseUrl", e.target.value)}
                placeholder="https://www.amazon.com"
              />
            </div>

            <div>
              <label className={LABEL} htmlFor="aff-commission">Commission (optional)</label>
              <input
                id="aff-commission"
                className={FIELD}
                value={form.commission}
                onChange={(e) => set("commission", e.target.value)}
                placeholder="1–10%"
              />
            </div>

            <div>
              <label className={LABEL} htmlFor="aff-categories">Categories (comma-separated)</label>
              <input
                id="aff-categories"
                className={FIELD}
                value={form.categories}
                onChange={(e) => set("categories", e.target.value)}
                placeholder="electronics, cars, writing instruments"
              />
            </div>

            <label className="flex items-center gap-2 text-sm text-foreground sm:col-span-2">
              <input
                type="checkbox"
                checked={form.active}
                onChange={(e) => set("active", e.target.checked)}
                className="rounded border-border"
              />
              Active (used by the link helper)
            </label>

            {preview && (
              <p className="sm:col-span-2 text-xs text-muted-foreground">
                Sample link:{" "}
                <code className="font-mono" style={{ color: "hsl(var(--affiliate))" }}>
                  {preview}
                </code>
              </p>
            )}
            {form.network && form.network !== "amazon" && (
              <p className="sm:col-span-2 text-xs text-muted-foreground">
                The link helper only builds tagged URLs for Amazon so far. For this
                network, paste the tracking link from its dashboard into the article.
              </p>
            )}

            {errors.length > 0 && (
              <ul className="sm:col-span-2 text-sm text-red-500 list-disc pl-5">
                {errors.map((m) => <li key={m}>{m}</li>)}
              </ul>
            )}

            <div className="sm:col-span-2 flex gap-2">
              <Button type="submit" size="sm" disabled={saving}>
                {saving ? "Saving…" : mode.kind === "edit" ? "Save changes" : "Add program"}
              </Button>
              <Button type="button" size="sm" variant="ghost" onClick={close}>
                Cancel
              </Button>
            </div>
          </form>
        </section>
      )}
    </div>
  );
}
