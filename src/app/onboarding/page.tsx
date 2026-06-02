"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { OnboardingShell } from "@/components/OnboardingShell";
import { Button } from "@/components/ui/Button";
import { ContactsStep } from "@/components/onboarding/ContactsStep";
import {
  CompatibilityStep,
  type CompatState,
} from "@/components/onboarding/CompatibilityStep";
import { QualifiersStep, type QualifiersState } from "@/components/onboarding/QualifiersStep";
import {
  PromptSlotPicker,
  type PromptSlot,
} from "@/components/onboarding/PromptSlotPicker";
import {
  SocialLinksStep,
  type SocialState,
} from "@/components/onboarding/SocialLinksStep";
import { NeighborhoodMultiSelect } from "@/components/onboarding/NeighborhoodMultiSelect";

const STEPS = 9;

const SITUATIONS = [
  { value: "LOOKING_SOLO", label: "I'm looking for roommates", sub: "No apartment yet" },
  {
    value: "LOOKING_WITH_FRIEND",
    label: "I'm looking with a friend",
    sub: "Group search (link in V1.5)",
  },
  { value: "FILLING_ROOM", label: "I have an apartment", sub: "Need to fill a room" },
];

type FormState = Record<string, unknown>;

const EMPTY_SLOTS: PromptSlot[] = [
  { promptKey: "", response: "" },
  { promptKey: "", response: "" },
  { promptKey: "", response: "" },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormState>({});
  const [compat, setCompat] = useState<CompatState>({});
  const [qualifiers, setQualifiers] = useState<QualifiersState>({});
  const [promptSlots, setPromptSlots] = useState<PromptSlot[]>(EMPTY_SLOTS);
  const [social, setSocial] = useState<SocialState>({});
  const [neighborhoods, setNeighborhoods] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  function update(patch: FormState) {
    setForm((f) => ({ ...f, ...patch }));
  }

  async function finish() {
    const filled = promptSlots.filter((s) => s.promptKey && s.response.trim());
    if (filled.length < 2) {
      alert("Please complete at least 2 prompts.");
      return;
    }
    setLoading(true);
    const res = await fetch("/api/onboarding", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        compatibility: compat,
        qualifiers,
        promptSlots: filled,
        social,
        neighborhoods,
      }),
    });
    setLoading(false);
    if (res.ok) router.push("/feed");
  }

  const titles = [
    "Find roommates through people you know",
    "Verify your phone",
    "Find mutual connections",
    "What's your situation?",
    "Your search filters",
    "Roommate preferences",
    "NYC rental qualifiers",
    "Build your profile",
    "Connect your socials",
  ];

  const subtitles = [
    "Mutual shows you friends-of-friends looking for roommates in NYC. No algorithm — your network is the trust signal.",
    "We'll text you a code. Standard rates may apply.",
    "We use your contacts to find mutual connections. We never message or store your contacts without permission.",
    undefined,
    "These are hard filters — you'll only see people who overlap.",
    "Quick-select for each dimension — stored for future matching, not used to rank in V1.",
    "Revealed only when you match. Income brackets help gauge self-guarantor eligibility.",
    "Pick 2–3 prompts from the list. One photo for now — more unlock on match.",
    "Shared only after a mutual match — never on your public swipe card.",
  ];

  const usedPromptKeys = promptSlots.map((s) => s.promptKey).filter(Boolean);

  return (
    <OnboardingShell
      step={step}
      total={STEPS}
      title={titles[step - 1]}
      subtitle={subtitles[step - 1]}
    >
      {step === 1 && (
        <Button fullWidth size="lg" onClick={() => setStep(2)}>
          Get started
        </Button>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <input
            type="tel"
            placeholder="+1 (555) 000-0000"
            className="w-full rounded-2xl border border-border bg-card px-4 py-4 text-lg"
            onChange={(e) => update({ phone: e.target.value })}
          />
          <input
            type="text"
            placeholder="Verification code (demo: 123456)"
            className="w-full rounded-2xl border border-border bg-card px-4 py-4"
            onChange={(e) => update({ code: e.target.value })}
          />
          <Button fullWidth onClick={() => setStep(3)}>
            Verify
          </Button>
        </div>
      )}

      {step === 3 && (
        <ContactsStep
          onComplete={(data) => {
            update(data);
            setStep(4);
          }}
        />
      )}

      {step === 4 && (
        <div className="space-y-3">
          {SITUATIONS.map((s) => (
            <button
              key={s.value}
              type="button"
              onClick={() => {
                update({ searchSituation: s.value });
                setStep(5);
              }}
              className="w-full rounded-2xl border border-border bg-card p-5 text-left active:bg-accent-light/30"
            >
              <p className="font-medium">{s.label}</p>
              <p className="text-sm text-muted">{s.sub}</p>
            </button>
          ))}
        </div>
      )}

      {step === 5 && (
        <div className="space-y-4 overflow-y-auto pb-4">
          <label className="block text-sm font-medium">Budget (monthly)</label>
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="Min"
              className="flex-1 rounded-xl border border-border px-4 py-3"
              onChange={(e) => update({ budgetMin: Number(e.target.value) })}
            />
            <input
              type="number"
              placeholder="Max"
              className="flex-1 rounded-xl border border-border px-4 py-3"
              onChange={(e) => update({ budgetMax: Number(e.target.value) })}
            />
          </div>
          <label className="block text-sm font-medium">Move-in window</label>
          <div className="flex gap-2">
            <input
              type="date"
              className="flex-1 rounded-xl border border-border px-3 py-3"
              onChange={(e) => update({ moveInStart: e.target.value })}
            />
            <input
              type="date"
              className="flex-1 rounded-xl border border-border px-3 py-3"
              onChange={(e) => update({ moveInEnd: e.target.value })}
            />
          </div>
          <NeighborhoodMultiSelect selected={neighborhoods} onChange={setNeighborhoods} />
          <select
            className="w-full rounded-xl border border-border px-4 py-3"
            onChange={(e) => update({ leaseLength: e.target.value })}
          >
            <option value="">Lease length</option>
            <option value="MONTH_TO_MONTH">Month to month</option>
            <option value="SIX_MONTHS">6 months</option>
            <option value="TWELVE_MONTHS">12 months</option>
            <option value="FLEXIBLE">Flexible</option>
          </select>
          <select
            className="w-full rounded-xl border border-border px-4 py-3"
            onChange={(e) => update({ roomType: e.target.value })}
          >
            <option value="">Room type</option>
            <option value="PRIVATE_BATH_FURNISHED">Private bath, furnished</option>
            <option value="PRIVATE_BATH_UNFURNISHED">Private bath, unfurnished</option>
            <option value="SHARED_BATH_FURNISHED">Shared bath, furnished</option>
            <option value="SHARED_BATH_UNFURNISHED">Shared bath, unfurnished</option>
          </select>
          <Button fullWidth onClick={() => setStep(6)}>
            Continue
          </Button>
        </div>
      )}

      {step === 6 && (
        <>
          <CompatibilityStep value={compat} onChange={setCompat} />
          <Button fullWidth className="mt-4" onClick={() => setStep(7)}>
            Continue
          </Button>
        </>
      )}

      {step === 7 && (
        <>
          <QualifiersStep value={qualifiers} onChange={setQualifiers} />
          <Button fullWidth className="mt-4" onClick={() => setStep(8)}>
            Continue
          </Button>
        </>
      )}

      {step === 8 && (
        <div className="space-y-4 overflow-y-auto pb-4 max-h-[70vh]">
          <input
            placeholder="First name"
            className="w-full rounded-2xl border border-border px-4 py-3"
            onChange={(e) => update({ firstName: e.target.value })}
          />
          <input
            type="number"
            placeholder="Age"
            className="w-full rounded-2xl border border-border px-4 py-3"
            onChange={(e) => update({ age: Number(e.target.value) })}
          />
          <input
            placeholder="Photo URL"
            className="w-full rounded-2xl border border-border px-4 py-3"
            defaultValue="https://i.pravatar.cc/400?img=5"
            onChange={(e) => update({ photoUrl: e.target.value })}
          />
          <p className="text-sm font-medium">Pick 2–3 prompts</p>
          {promptSlots.map((slot, i) => (
            <PromptSlotPicker
              key={i}
              slotIndex={i}
              slot={slot}
              usedKeys={usedPromptKeys.filter((k) => k !== slot.promptKey)}
              onChange={(s) => {
                const next = [...promptSlots];
                next[i] = s;
                setPromptSlots(next);
              }}
            />
          ))}
          <Button fullWidth onClick={() => setStep(9)}>
            Continue
          </Button>
        </div>
      )}

      {step === 9 && (
        <>
          <SocialLinksStep value={social} onChange={setSocial} />
          <Button fullWidth className="mt-6" disabled={loading} onClick={finish}>
            {loading ? "Saving…" : "Start browsing"}
          </Button>
        </>
      )}
    </OnboardingShell>
  );
}
