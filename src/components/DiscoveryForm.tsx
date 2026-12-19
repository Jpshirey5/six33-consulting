"use client";

import { FormEvent, useState } from "react";
import { Button } from "./Button";

export type DiscoveryValues = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
};

type DiscoveryFormProps = {
  onSubmit: (values: DiscoveryValues) => void;
};

const fieldClass =
  "mt-1 w-full rounded-card border border-line bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-bronze";

export default function DiscoveryForm({ onSubmit }: DiscoveryFormProps) {
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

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
          kind: "discovery",
          firstName: form.get("firstName"),
          lastName: form.get("lastName"),
          email: form.get("email"),
          phone: form.get("phone"),
          church: form.get("church"),
          role: form.get("role"),
          attendance: form.get("attendance"),
          stuck: form.get("stuck"),
          company_website: form.get("company_website"),
        }),
      });
      const data = (await res.json()) as DiscoveryValues & { error?: string };
      if (!res.ok) throw new Error(data.error || "Could not save that form.");
      onSubmit(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save that form.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form method="post" action="/api/intake" onSubmit={handleSubmit} className="grid gap-4">
      <input type="hidden" name="kind" value="discovery" />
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
          Your role
          <input className={fieldClass} name="role" />
        </label>
        <label className="text-sm font-medium text-ink">
          Weekly attendance
          <input className={fieldClass} name="attendance" />
        </label>
      </div>
      <label className="text-sm font-medium text-ink">
        What is most stuck right now?
        <textarea className={`${fieldClass} min-h-28`} name="stuck" required />
      </label>
      <div className="hidden" aria-hidden="true">
        <label>
          Company website
          <input name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {error && <p className="text-sm text-bronze-deep">{error}</p>}
      <Button type="submit" disabled={saving}>
        {saving ? "Saving…" : "Continue to the calendar"}
      </Button>
    </form>
  );
}
