"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function FeedError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Feed error:", error);
  }, [error]);

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <p className="text-xl font-medium">Feed didn&apos;t load</p>
      <p className="mt-2 max-w-sm text-sm text-muted leading-relaxed">
        This is usually a stale dev cache. Stop the server, run{" "}
        <code className="rounded bg-border px-1">rm -rf .next</code>, then{" "}
        <code className="rounded bg-border px-1">npm run dev</code> again.
      </p>
      <div className="mt-6 flex w-full max-w-xs flex-col gap-2">
        <Button fullWidth onClick={() => reset()}>
          Try again
        </Button>
        <Link href="/matches">
          <Button variant="secondary" fullWidth>
            View matches
          </Button>
        </Link>
      </div>
    </div>
  );
}
