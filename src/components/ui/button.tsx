import React from "react";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "btn-base btn-primary bg-linear-to-r from-purple-600 to-pink-600 text-white hover:from-purple-500 hover:to-pink-500",
  secondary:
    "btn-base btn-secondary bg-white/5 border border-white/15 text-white hover:bg-white/10",
  ghost: "btn-base btn-ghost text-purple-200 hover:bg-white/5 hover:text-white border border-transparent",
  link: "btn-link inline-flex items-center text-purple-300 hover:text-white underline-offset-4 hover:underline font-semibold min-h-11 px-1",
} as const;

export type ButtonVariant = keyof typeof variants;

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  loading?: boolean;
};

export function Button({
  variant = "primary",
  className,
  loading,
  disabled,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={cn(variants[variant], className)}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? (
        <span className="inline-flex items-center justify-center gap-2">
          <span
            className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
            aria-hidden
          />
          <span>{children}</span>
        </span>
      ) : (
        children
      )}
    </button>
  );
}

export function buttonClass(variant: ButtonVariant = "primary", className?: string) {
  return cn(variants[variant], className);
}