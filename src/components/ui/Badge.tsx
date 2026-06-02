import clsx from "clsx";

export function Badge({
  children,
  variant = "default",
  className,
}: {
  children: React.ReactNode;
  variant?: "default" | "mutual" | "status" | "situation";
  className?: string;
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-3 py-1 text-sm font-medium",
        variant === "default" && "bg-gray-100 text-gray-800",
        variant === "mutual" && "bg-accent-light text-accent border border-accent/20",
        variant === "status" && "bg-amber-50 text-amber-900",
        variant === "situation" && "bg-slate-100 text-slate-700",
        className
      )}
    >
      {children}
    </span>
  );
}
