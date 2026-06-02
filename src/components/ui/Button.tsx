"use client";

import clsx from "clsx";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
};

export function Button({
  variant = "primary",
  size = "md",
  fullWidth,
  className,
  ...props
}: Props) {
  return (
    <button
      className={clsx(
        "rounded-2xl font-medium transition active:scale-[0.98] disabled:opacity-50",
        fullWidth && "w-full",
        size === "sm" && "px-4 py-2 text-sm",
        size === "md" && "px-5 py-3 text-base",
        size === "lg" && "px-6 py-4 text-lg",
        variant === "primary" && "bg-accent text-white",
        variant === "secondary" && "bg-accent-light text-accent",
        variant === "ghost" && "bg-transparent text-foreground",
        variant === "danger" && "bg-red-50 text-red-700",
        className
      )}
      {...props}
    />
  );
}
