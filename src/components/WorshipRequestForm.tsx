"use client";

import { FormEvent, useEffect, useState } from "react";
import { Button } from "./Button";
import { site } from "@/lib/site";

const fieldClass =
  "mt-1 w-full rounded-card border border-line bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-bronze";

/**
 * Guest worship leading requests. The website stores the request, then John
 * replies about whether the date is open.
 */
export default function WorshipRequestForm() {
  const [name, setName] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("saved") === "1") setSent(true);
    const nextError = params.get("error");
    if (nextError) setError(nextError);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSaving(true);
    const form = new FormData(event.currentTarget);
    try {
      const res = await fetch("/api/intake", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          kind: "worship",
          firstName: form.get("firstName"),
          lastName: form.get("lastName"),
          email: form.get("email"),
          phone: form.get("phone"),
          church: form.get("church"),
          city: form.get("city"),
          state: form.get("state"),
          date: form.get("date"),
          serviceTimes: form.get("serviceTimes"),
          notes: form.get("notes"),
          company_website: form.get("company_website"),
        }),
      });
      const data = (await res.json()) as { firstName?: string; error?: string };
      if (!res.ok) throw new Error(data.error || "Could not save that request.");
      setName(data.firstName ?? null);
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save that request.");
    } finally {
      setSaving(false);
    }
  }

  if (sent) {
    return (
      <div role="status" className="rounded-card bg-cream p-7 sm:p-8">
        <p className="text-lg font-semibold text-ink">Thank you{name ? `, ${name}` : ""}.</p>
        <p className="mt-2 text-sm leading-relaxed text-stone">
          Your request is in. I will reply within a day either way, so you are not left waiting on a date.
        </p>
      </div>
    );
  }

  return (
    <div>
      <form method="post" action="/api/intake" onSubmit={handleSubmit} className="grid gap-4">
        <input type="hidden" name="kind" value="worship" />
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium text-ink">
            First name
            <input className={fieldClass} name="firstName" autoComplete="given-name" required />
          </label>
          <label className="text-sm font-medium text-ink">
            Last name
            <input className={fieldClass} name="lastName" autoComplete="family-name" required />
          </label>
        </div>
        <label className="text-sm font-medium text-ink">
          Email
          <input className={fieldClass} name="email" type="email" autoComplete="email" required />
        </label>
        <label className="text-sm font-medium text-ink">
          Phone
          <input className={fieldClass} name="phone" type="tel" autoComplete="tel" />
        </label>
        <label className="text-sm font-medium text-ink">
          Church or ministry
          <input className={fieldClass} name="church" autoComplete="organization" required />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium text-ink">
            City
            <input className={fieldClass} name="city" />
          </label>
          <label className="text-sm font-medium text-ink">
            State
            <input className={fieldClass} name="state" />
          </label>
        </div>
        <label className="text-sm font-medium text-ink">
          Date you have in mind
          <input className={fieldClass} name="date" type="date" required />
        </label>
        <label className="text-sm font-medium text-ink">
          Service times
          <input className={fieldClass} name="serviceTimes" />
        </label>
        <label className="text-sm font-medium text-ink">
          Anything else I should know
          <textarea className={`${fieldClass} min-h-24`} name="notes" />
        </label>
        <div className="hidden" aria-hidden="true">
          <label>
            Company website
            <input name="company_website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        {error && <p className="text-sm text-bronze-deep">{error}</p>}
        <Button type="submit" disabled={saving}>
          {saving ? "Saving…" : "Send the request"}
        </Button>
      </form>
      <p className="mt-6 text-sm leading-relaxed text-stone">
        Would rather just write?{" "}
        <a
          href={`mailto:${site.email}?subject=${encodeURIComponent("Worship leading request")}`}
          className="font-medium text-bronze-deep underline-offset-4 hover:underline"
        >
          {site.email}
        </a>{" "}
        goes straight to John. Include your date, your church, and your city.
      </p>
    </div>
  );
}
