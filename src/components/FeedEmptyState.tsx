"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";

export function FeedEmptyState({
  allSeen,
  matchCount,
}: {
  allSeen: boolean;
  matchCount: number;
}) {
  const router = useRouter();
  const [resetting, setResetting] = useState(false);

  async function resetFeed() {
    setResetting(true);
    await fetch("/api/dev/reset-feed", { method: "POST" });
    setResetting(false);
    router.refresh();
  }

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <p className="text-xl font-medium">
        {allSeen ? "You're all caught up" : "No profiles to show yet"}
      </p>
      <p className="mt-2 max-w-sm text-muted leading-relaxed">
        {allSeen
          ? "You've liked everyone in the demo feed. Your matches are saved — open Matches to connect."
          : "Run npm run db:seed in the project folder, then complete onboarding."}
      </p>

      {matchCount > 0 && (
        <Link href="/matches" className="mt-8 w-full max-w-xs">
          <Button fullWidth size="lg">
            View {matchCount} match{matchCount === 1 ? "" : "es"}
          </Button>
        </Link>
      )}

      {allSeen && (
        <Button
          variant="secondary"
          fullWidth
          className="mt-3 max-w-xs"
          disabled={resetting}
          onClick={resetFeed}
        >
          {resetting ? "Resetting…" : "Reset feed (swipe again)"}
        </Button>
      )}

      <Link href="/settings" className="mt-6 text-sm text-accent">
        Settings
      </Link>
    </div>
  );
}
