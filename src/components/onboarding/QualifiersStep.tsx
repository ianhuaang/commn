"use client";

import {
  CREDIT_RANGES,
  GUARANTOR_OPTIONS,
  INCOME_BRACKETS,
  VISA_STATUS_OPTIONS,
} from "@/lib/constants";
import { DropdownSelect } from "@/components/ui/DropdownSelect";
import clsx from "clsx";

export type QualifiersState = {
  guarantorStatus?: string;
  incomeRange?: string;
  creditRating?: string;
  visaStatus?: string;
  brokerFeeTolerance?: boolean;
};

export function QualifiersStep({
  value,
  onChange,
}: {
  value: QualifiersState;
  onChange: (v: QualifiersState) => void;
}) {
  return (
    <div className="space-y-5 overflow-y-auto pb-4">
      <div className="rounded-2xl bg-accent-light/30 p-3 text-sm text-muted">
        Used to gauge rental readiness (self-guarantor, income, credit). Revealed only
        when you match — landlords often require ~40× monthly rent in annual income.
      </div>

      <DropdownSelect
        label="Guarantor situation"
        placeholder="Select your situation"
        options={GUARANTOR_OPTIONS.map((o) => ({ value: o.value, label: o.label }))}
        value={value.guarantorStatus ?? ""}
        onChange={(v) => onChange({ ...value, guarantorStatus: v })}
      />

      <DropdownSelect
        label="Annual gross income (pre-tax)"
        placeholder="Select income bracket"
        options={INCOME_BRACKETS.map((o) => ({ value: o.value, label: o.label }))}
        value={value.incomeRange ?? ""}
        onChange={(v) => onChange({ ...value, incomeRange: v })}
      />

      <DropdownSelect
        label="Credit score range"
        placeholder="Select credit range"
        options={CREDIT_RANGES.map((o) => ({ value: o.value, label: o.label }))}
        value={value.creditRating ?? ""}
        onChange={(v) => onChange({ ...value, creditRating: v })}
      />

      <DropdownSelect
        label="Visa / residency status"
        placeholder="Select status"
        options={VISA_STATUS_OPTIONS.map((o) => ({ value: o, label: o }))}
        value={value.visaStatus ?? ""}
        onChange={(v) => onChange({ ...value, visaStatus: v })}
      />

      <div>
        <p className="text-sm font-medium">Broker fee tolerance</p>
        <div className="mt-2 flex gap-2">
          {[
            { v: true, l: "Yes — OK with broker fee" },
            { v: false, l: "No — avoid broker fee" },
          ].map((o) => (
            <button
              key={String(o.v)}
              type="button"
              onClick={() => onChange({ ...value, brokerFeeTolerance: o.v })}
              className={clsx(
                "flex-1 rounded-xl border px-3 py-3 text-sm",
                value.brokerFeeTolerance === o.v
                  ? "border-accent bg-accent-light text-accent"
                  : "border-border"
              )}
            >
              {o.l}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
