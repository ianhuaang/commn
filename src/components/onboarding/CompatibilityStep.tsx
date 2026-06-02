"use client";

import {
  COMPATIBILITY_DIMENSIONS,
  IMPORTANCE_OPTIONS,
} from "@/lib/constants";
import { DropdownSelect } from "@/components/ui/DropdownSelect";
import clsx from "clsx";

export type CompatState = Record<
  string,
  { self: string; want: string; importance: string }
>;

export function CompatibilityStep({
  value,
  onChange,
}: {
  value: CompatState;
  onChange: (v: CompatState) => void;
}) {
  function setDim(
    key: string,
    patch: Partial<{ self: string; want: string; importance: string }>
  ) {
    const prev = value[key] ?? { self: "", want: "", importance: "" };
    onChange({
      ...value,
      [key]: { ...prev, ...patch },
    });
  }

  return (
    <div className="space-y-5 overflow-y-auto pb-4 max-h-[65vh]">
      {COMPATIBILITY_DIMENSIONS.map((dim) => {
        const cur = value[dim.key] ?? { self: "", want: "", importance: "" };
        return (
          <div key={dim.key} className="rounded-2xl border border-border bg-card p-4">
            <p className="font-medium">{dim.label}</p>
            <DropdownSelect
              label="I am…"
              placeholder="Select what describes you"
              options={dim.selfOptions.map((o) => ({ value: o, label: o }))}
              value={cur.self}
              onChange={(v) => setDim(dim.key, { self: v })}
              className="mt-3"
            />
            <DropdownSelect
              label="I want in a roommate…"
              placeholder="Select what you're looking for"
              options={dim.wantOptions.map((o) => ({ value: o, label: o }))}
              value={cur.want}
              onChange={(v) => setDim(dim.key, { want: v })}
              className="mt-3"
            />
            <p className="mt-3 text-sm font-medium">How much this matters</p>
            <div className="mt-2 flex gap-1">
              {IMPORTANCE_OPTIONS.map((imp) => (
                <button
                  key={imp.value}
                  type="button"
                  onClick={() => setDim(dim.key, { importance: imp.value })}
                  className={clsx(
                    "flex-1 rounded-lg border py-2 text-xs font-medium",
                    cur.importance === imp.value
                      ? "border-accent bg-accent-light text-accent"
                      : "border-border"
                  )}
                >
                  {imp.label}
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
