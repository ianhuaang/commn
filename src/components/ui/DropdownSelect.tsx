"use client";

import clsx from "clsx";
import { useState, useRef, useEffect } from "react";

export type DropdownOption = { value: string; label: string };

export function DropdownSelect({
  label,
  placeholder = "Select…",
  options,
  value,
  onChange,
  disabled,
  className,
}: {
  label?: string;
  placeholder?: string;
  options: DropdownOption[];
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  return (
    <div ref={ref} className={clsx("relative", className)}>
      {label && <p className="mb-1.5 text-sm font-medium text-foreground">{label}</p>}
      <button
        type="button"
        disabled={disabled}
        onClick={() => setOpen((o) => !o)}
        className={clsx(
          "flex w-full items-center justify-between rounded-xl border border-border bg-card px-4 py-3 text-left text-sm",
          disabled && "opacity-50",
          !selected && "text-muted"
        )}
      >
        <span className="truncate pr-2">{selected?.label ?? placeholder}</span>
        <span
          className={clsx(
            "shrink-0 text-muted transition-transform",
            open && "rotate-180"
          )}
          aria-hidden
        >
          ▾
        </span>
      </button>
      {open && (
        <ul className="absolute z-30 mt-1 max-h-52 w-full overflow-auto rounded-xl border border-border bg-card py-1 shadow-lg">
          {options.map((o) => (
            <li key={o.value}>
              <button
                type="button"
                className={clsx(
                  "w-full px-4 py-2.5 text-left text-sm hover:bg-accent-light/50",
                  o.value === value && "bg-accent-light/70 font-medium text-accent"
                )}
                onClick={() => {
                  onChange(o.value);
                  setOpen(false);
                }}
              >
                {o.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
