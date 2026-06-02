"use client";

import { PROMPT_OPTIONS } from "@/lib/constants";
import { DropdownSelect } from "@/components/ui/DropdownSelect";

export type PromptSlot = { promptKey: string; response: string };

export function PromptSlotPicker({
  slotIndex,
  slot,
  usedKeys,
  onChange,
}: {
  slotIndex: number;
  slot: PromptSlot;
  usedKeys: string[];
  onChange: (slot: PromptSlot) => void;
}) {
  const prompt = PROMPT_OPTIONS.find((p) => p.key === slot.promptKey);

  const promptOptions = PROMPT_OPTIONS.filter(
    (p) => p.key === slot.promptKey || !usedKeys.includes(p.key)
  ).map((p) => ({ value: p.key, label: p.label }));

  const suggestionOptions = (prompt?.suggestions ?? []).map((s) => ({
    value: s,
    label: s,
  }));

  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">
        Prompt {slotIndex + 1}
      </p>
      <DropdownSelect
        label="Choose a prompt"
        placeholder="Tap to choose a prompt"
        options={promptOptions}
        value={slot.promptKey}
        onChange={(key) => onChange({ promptKey: key, response: slot.response })}
        className="mt-2"
      />
      {slot.promptKey && (
        <>
          <div className="mt-3">
            <p className="mb-1.5 text-sm font-medium">Your answer</p>
            <textarea
              className="min-h-[88px] w-full resize-y rounded-xl border border-border px-4 py-3 text-sm leading-relaxed"
              placeholder="Write your answer in your own words…"
              value={slot.response}
              onChange={(e) => onChange({ ...slot, response: e.target.value })}
            />
          </div>
          {suggestionOptions.length > 0 && (
            <DropdownSelect
              label="Optional: pick a suggestion to autofill"
              placeholder="Suggestions (optional)"
              options={[{ value: "", label: "—" }, ...suggestionOptions]}
              value=""
              onChange={(v) => {
                if (v) onChange({ ...slot, response: v });
              }}
              className="mt-3"
            />
          )}
        </>
      )}
    </div>
  );
}
