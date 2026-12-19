"use client";

import { useEffect, useRef, useState } from "react";
import BookingEmbed from "./BookingEmbed";
import DiscoveryForm, { type DiscoveryValues } from "./DiscoveryForm";
import { site } from "@/lib/site";

/**
 * The booking flow stays on this site.
 *
 *   1. A first-party intake form saves the church's details on the website.
 *   2. Calendly opens so they can pick a discovery-call time.
 */
export default function BookingFlow() {
  const [submitted, setSubmitted] = useState<DiscoveryValues | null>(null);
  const [formError, setFormError] = useState("");
  const schedulerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("saved") === "1") {
      setSubmitted({ id: "", firstName: "", lastName: "", email: "" });
    }
    const error = params.get("error");
    if (error) setFormError(error);
  }, []);

  useEffect(() => {
    if (submitted) schedulerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [submitted]);

  if (submitted) {
    return (
      <div key="scheduler" ref={schedulerRef}>
        <div role="status" className="mb-6 rounded-xl bg-cream p-5">
          <p className="text-lg font-semibold text-ink">
            Thank you{submitted.firstName ? `, ${submitted.firstName}` : ""}.
          </p>
          <p className="mt-1 text-sm leading-relaxed text-stone">
            Last step: pick the time that works best for you.
          </p>
        </div>
        <BookingEmbed
          prefill={{
            firstName: submitted.firstName,
            lastName: submitted.lastName,
            email: submitted.email,
          }}
          intakeId={submitted.id}
        />
      </div>
    );
  }

  return (
    <div key="form">
      {formError && <p className="mb-4 text-sm text-bronze-deep">{formError}</p>}
      <DiscoveryForm onSubmit={setSubmitted} />
      <p className="mt-4 text-xs text-stone">
        Form not loading?{" "}
        <a
          href={site.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-bronze-deep underline-offset-4 hover:underline"
        >
          Skip ahead and pick a time
        </a>
        .
      </p>
    </div>
  );
}
