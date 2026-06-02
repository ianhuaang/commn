"use client";

import clsx from "clsx";
import { NYC_NEIGHBORHOODS } from "@/lib/constants";

export function NeighborhoodMultiSelect({
  selected,
  onChange,
}: {
  selected: string[];
  onChange: (neighborhoods: string[]) => void;
}) {
  function toggle(n: string) {
    if (selected.includes(n)) {
      onChange(selected.filter((x) => x !== n));
    } else {
      onChange([...selected, n]);
    }
  }

  return (
    <div>
      <p className="text-sm font-medium">Neighborhoods of interest</p>
      <p className="mt-1 text-xs text-muted">Select all that apply</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {NYC_NEIGHBORHOODS.map((n) => {
          const active = selected.includes(n);
          return (
            <button
              key={n}
              type="button"
              onClick={() => toggle(n)}
              className={clsx(
                "rounded-full border px-3 py-1.5 text-sm transition",
                active
                  ? "border-accent bg-accent-light font-medium text-accent"
                  : "border-border bg-card"
              )}
            >
              {n}
            </button>
          );
        })}
      </div>
      {selected.length > 0 && (
        <p className="mt-2 text-xs text-muted">{selected.length} selected</p>
      )}
    </div>
  );
}
