"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";

const OPTIONS = [
  { status: "ACTIVELY_LOOKING", emoji: "🔍", label: "Still actively looking" },
  { status: "IN_CONVERSATIONS", emoji: "💬", label: "In conversations, still deciding" },
  { status: "FOUND_ROOMMATE", emoji: "✅", label: "Found my roommate" },
  { status: "PAUSING", emoji: "⏸", label: "Taking a break" },
];

export default function StatusPage() {
  const router = useRouter();
  const [followUp, setFollowUp] = useState<"found" | "pause" | null>(null);

  async function submit(
    status: string,
    extra?: { metOnApp?: string; remindIn?: string }
  ) {
    await fetch("/api/status", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, ...extra }),
    });
    router.push(status === "FOUND_ROOMMATE" ? "/" : "/feed");
  }

  if (followUp === "found") {
    return (
      <div className="min-h-dvh px-5 py-8">
        <h1 className="text-2xl font-semibold">Did you meet them on Mutual?</h1>
        <div className="mt-8 space-y-3">
          {[
            { v: "MET_ON_APP", l: "Yes, on Mutual" },
            { v: "MET_THROUGH_MUTUAL", l: "Through a mutual" },
            { v: "MET_ELSEWHERE", l: "No, elsewhere" },
          ].map((o) => (
            <Button
              key={o.v}
              fullWidth
              variant="secondary"
              onClick={() => submit("FOUND_ROOMMATE", { metOnApp: o.v })}
            >
              {o.l}
            </Button>
          ))}
        </div>
      </div>
    );
  }

  if (followUp === "pause") {
    return (
      <div className="min-h-dvh px-5 py-8">
        <h1 className="text-2xl font-semibold">Remind me in…</h1>
        <div className="mt-8 space-y-3">
          {["2 weeks", "1 month", "I'll reactivate myself"].map((l) => (
            <Button
              key={l}
              fullWidth
              variant="secondary"
              onClick={() => submit("PAUSING", { remindIn: l })}
            >
              {l}
            </Button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh px-5 py-8">
      <h1 className="text-2xl font-semibold">What&apos;s your current situation?</h1>
      <p className="mt-2 text-muted">Helps us keep your profile accurate.</p>
      <div className="mt-8 space-y-3">
        {OPTIONS.map((o) => (
          <button
            key={o.status}
            type="button"
            onClick={() => {
              if (o.status === "FOUND_ROOMMATE") setFollowUp("found");
              else if (o.status === "PAUSING") setFollowUp("pause");
              else submit(o.status);
            }}
            className="flex w-full items-center gap-4 rounded-2xl border border-border bg-card p-5 text-left text-lg active:bg-accent-light/40"
          >
            <span className="text-2xl">{o.emoji}</span>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
