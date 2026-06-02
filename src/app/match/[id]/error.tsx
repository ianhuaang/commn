"use client";

import Link from "next/link";

export default function MatchError({ reset }: { reset: () => void }) {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <p className="text-xl font-medium">Couldn&apos;t load this match</p>
      <p className="mt-2 text-sm text-muted">
        Try again, or restart dev with{" "}
        <code className="rounded bg-border px-1">rm -rf .next && npm run dev</code>
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-6 w-full max-w-xs rounded-2xl bg-accent py-3 font-medium text-white"
      >
        Try again
      </button>
      <Link href="/matches" className="mt-3 text-sm text-accent">
        ← Back to matches
      </Link>
    </div>
  );
}
