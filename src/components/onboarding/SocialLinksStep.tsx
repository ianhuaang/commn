"use client";

import { SOCIAL_PLATFORMS } from "@/lib/constants";

export type SocialState = Record<string, string>;

export function SocialLinksStep({
  value,
  onChange,
}: {
  value: SocialState;
  onChange: (v: SocialState) => void;
}) {
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted leading-relaxed">
        Link accounts you&apos;re comfortable sharing after a match. Instagram is the
        most common way people connect — others are optional.
      </p>
      {SOCIAL_PLATFORMS.map((p) => (
        <div key={p.key}>
          <label className="text-sm font-medium">{p.label}</label>
          <input
            type="text"
            placeholder={p.placeholder}
            value={value[p.key] ?? ""}
            onChange={(e) => onChange({ ...value, [p.key]: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-border bg-card px-4 py-3 text-sm"
            autoCapitalize="off"
            autoCorrect="off"
          />
        </div>
      ))}
      <p className="rounded-xl bg-accent-light/40 p-3 text-xs text-muted">
        Shown only when you and someone mutually match — never on your public swipe card.
      </p>
    </div>
  );
}
