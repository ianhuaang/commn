"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { syncContactsFromDevice } from "@/lib/contacts-sync-client";

export function ContactsStep({
  onComplete,
}: {
  onComplete: (data: {
    contactsSynced: boolean;
    contactsConsent: boolean;
    contactHashes?: string[];
  }) => void;
}) {
  const [status, setStatus] = useState<"idle" | "syncing" | "done" | "error">("idle");
  const [consent, setConsent] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleSync() {
    if (!consent) return;
    setStatus("syncing");
    setMessage(null);
    try {
      const result = await syncContactsFromDevice();
      setStatus("done");
      setMessage(result.message);
      onComplete({
        contactsSynced: true,
        contactsConsent: true,
        contactHashes: result.hashes,
      });
    } catch (e) {
      setStatus("error");
      setMessage(
        e instanceof Error ? e.message : "Could not access contacts on this device."
      );
    }
  }

  function handleDemoSync() {
    if (!consent) return;
    setStatus("done");
    setMessage("Demo contacts synced — mutual connections will appear in your feed.");
    onComplete({ contactsSynced: true, contactsConsent: true });
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-accent/30 bg-accent-light/40 p-4 text-sm leading-relaxed">
        <p className="font-medium text-accent">How we use your contacts</p>
        <ul className="mt-2 list-inside list-disc space-y-1 text-foreground/80">
          <li>We hash phone numbers — we never store raw contact names or numbers</li>
          <li>We only use this to find mutual connections on Mutual</li>
          <li>We never message your contacts or post on your behalf</li>
        </ul>
      </div>

      <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-border bg-card p-4">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 h-5 w-5 rounded border-border accent-accent"
        />
        <span className="text-sm leading-relaxed">
          I agree to share my contacts for mutual connection matching. I understand
          I can revoke this anytime in Settings.
        </span>
      </label>

      <Button fullWidth size="lg" disabled={!consent || status === "syncing"} onClick={handleSync}>
        {status === "syncing" ? "Syncing…" : "Allow & sync contacts"}
      </Button>

      <Button
        variant="secondary"
        fullWidth
        disabled={!consent}
        onClick={handleDemoSync}
      >
        Sync demo contacts (browser preview)
      </Button>

      <Button variant="ghost" fullWidth onClick={() => onComplete({ contactsSynced: false, contactsConsent: false })}>
        Skip for now
      </Button>

      {message && (
        <p
          className={`text-sm ${status === "error" ? "text-red-600" : "text-muted"}`}
          role="status"
        >
          {message}
        </p>
      )}
    </div>
  );
}
