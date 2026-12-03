"use client";

import { requestConsentSettings } from "@/lib/consent";

export function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="text-sm text-ink-2 underline-offset-2 hover:text-ink hover:underline"
      onClick={() => requestConsentSettings()}
    >
      {label}
    </button>
  );
}
