"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ContactsStep } from "@/components/onboarding/ContactsStep";
import { SocialLinksStep, type SocialState } from "@/components/onboarding/SocialLinksStep";

export default function SettingsPage() {
  const [social, setSocial] = useState<SocialState>({});
  const [contactsConsent, setContactsConsent] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showContacts, setShowContacts] = useState(false);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => {
        if (data.social) setSocial(data.social);
        if (data.contactsConsent) setContactsConsent(data.contactsConsent);
      });
  }, []);

  async function saveSocial() {
    await fetch("/api/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ social }),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  async function revokeContacts() {
    await fetch("/api/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contactsConsent: false, revokeContacts: true }),
    });
    setContactsConsent(false);
  }

  return (
    <div className="min-h-dvh px-5 py-8">
      <Link href="/feed" className="text-sm text-accent">
        ← Back to feed
      </Link>
      <h1 className="mt-4 text-2xl font-semibold">Settings</h1>

      <section className="mt-8">
        <h2 className="text-lg font-medium">Contacts & mutual connections</h2>
        <p className="mt-1 text-sm text-muted">
          {contactsConsent
            ? "Contact sharing is on. We only store hashed phone numbers."
            : "Contact sharing is off — mutual connections won't appear."}
        </p>
        {!showContacts ? (
          <div className="mt-4 flex gap-2">
            <Button variant="secondary" onClick={() => setShowContacts(true)}>
              {contactsConsent ? "Re-sync contacts" : "Enable contact sharing"}
            </Button>
            {contactsConsent && (
              <Button variant="ghost" onClick={revokeContacts}>
                Revoke access
              </Button>
            )}
          </div>
        ) : (
          <div className="mt-4">
            <ContactsStep
              onComplete={async (data) => {
                await fetch("/api/settings", {
                  method: "PATCH",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify(data),
                });
                setContactsConsent(data.contactsConsent);
                setShowContacts(false);
              }}
            />
          </div>
        )}
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-medium">Social accounts</h2>
        <p className="mt-1 text-sm text-muted">Shown only after a mutual match.</p>
        <div className="mt-4">
          <SocialLinksStep value={social} onChange={setSocial} />
        </div>
        <Button fullWidth className="mt-4" onClick={saveSocial}>
          {saved ? "Saved ✓" : "Save social links"}
        </Button>
      </section>
    </div>
  );
}
