"use client";

export function OnboardingShell({
  step,
  total,
  title,
  subtitle,
  children,
}: {
  step: number;
  total: number;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-dvh flex-col px-5 pb-8 pt-6">
      <div className="mb-6 flex gap-1">
        {Array.from({ length: total }).map((_, i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full ${i < step ? "bg-accent" : "bg-border"}`}
          />
        ))}
      </div>
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      {subtitle && <p className="mt-2 text-muted leading-relaxed">{subtitle}</p>}
      <div className="mt-8 flex-1">{children}</div>
    </div>
  );
}
