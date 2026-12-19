"use client";

import { useEffect } from "react";
import { calendlySrc, type BookingPrefill } from "@/lib/booking";

type CalendlyMessage = {
  event?: string;
  payload?: {
    event?: { uri?: string };
    invitee?: { uri?: string };
  };
};

/**
 * Calendly inline embed for the free discovery call. After the website form
 * saves, this opens already filled in and records the booked call back onto
 * that same intake record.
 */
export default function BookingEmbed({
  prefill,
  intakeId,
}: {
  prefill?: BookingPrefill;
  intakeId?: string;
}) {
  const src = calendlySrc(prefill);

  useEffect(() => {
    if (!intakeId || !prefill?.email) return;

    async function onMessage(event: MessageEvent<CalendlyMessage>) {
      if (event.origin !== "https://calendly.com") return;
      if (event.data?.event !== "calendly.event_scheduled") return;
      await fetch("/api/intake/call", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          intakeId,
          email: prefill?.email,
          eventUri: event.data.payload?.event?.uri || "",
          inviteeUri: event.data.payload?.invitee?.uri || "",
        }),
      });
    }

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [intakeId, prefill?.email]);

  return (
    <div className="overflow-hidden rounded-card bg-white">
      <iframe src={src} title="Book a discovery call" loading="lazy" className="h-[760px] w-full" />
      <p className="border-t border-line px-5 py-3 text-xs text-stone">
        Calendar not loading?{" "}
        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-bronze-deep underline-offset-4 hover:underline"
        >
          Open the booking page in a new tab
        </a>
        .
      </p>
    </div>
  );
}
