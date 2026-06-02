"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function SwipeActions({
  profileId,
  onAction,
}: {
  profileId: string;
  onAction?: () => void;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState<"pass" | "like" | null>(null);

  async function act(type: "pass" | "like") {
    setLoading(type);
    try {
      const res = await fetch("/api/swipe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profileId, action: type }),
      });
      const data = await res.json();
      if (data.matchId) {
        router.push(`/match/${data.matchId}`);
        return;
      }
      onAction?.();
      router.refresh();
    } finally {
      setLoading(null);
    }
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-20 mx-auto max-w-[430px] border-t border-border bg-card/95 px-8 py-5 backdrop-blur">
      <div className="flex items-center justify-center gap-12">
        <button
          type="button"
          disabled={!!loading}
          onClick={() => act("pass")}
          aria-label="Pass"
          className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-border bg-white text-2xl shadow-sm active:scale-95 disabled:opacity-50"
        >
          ✕
        </button>
        <button
          type="button"
          disabled={!!loading}
          onClick={() => act("like")}
          aria-label="Like"
          className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-2xl text-white shadow-md active:scale-95 disabled:opacity-50"
        >
          ✓
        </button>
      </div>
      <p className="mt-3 text-center text-xs text-muted">
        Likes are anonymous until you both match
      </p>
    </div>
  );
}
