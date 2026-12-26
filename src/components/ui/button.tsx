import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "sand" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-navy text-surface border border-navy hover:bg-navy-hover hover:border-navy-hover",
  sand:
    "bg-sand text-navy border border-[#d6c9bc] hover:bg-sand-hover hover:border-[#c8b9aa]",
  outline:
    "bg-surface text-navy border border-border-strong hover:border-navy hover:bg-stone/60",
  ghost:
    "bg-transparent text-navy border border-transparent hover:bg-stone/80",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-[12px]",
  md: "h-11 px-5 text-[13px]",
  lg: "h-12 px-6 text-[13px]",
};

interface SharedStyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Subtle architectural cursor-rule marker inspired by abliteration.ai CTAs */
  withRule?: boolean;
  className?: string;
}

function getButtonClasses({
  variant = "primary",
  size = "md",
  className,
}: SharedStyleProps) {
  return cn(
    "btn-press inline-flex shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-[2px] font-mono font-medium tracking-[0.02em] disabled:cursor-not-allowed disabled:opacity-55",
    variantStyles[variant],
    sizeStyles[size],
    className
  );
}

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    SharedStyleProps {}

export function Button({
  variant = "primary",
  size = "md",
  withRule = false,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={getButtonClasses({ variant, size, className })}
      {...props}
    >
      <span>{children}</span>
      {withRule && (
        <span
          aria-hidden="true"
          className={cn(
            "inline-block h-3.5 w-px",
            variant === "primary" ? "bg-surface/45" : "bg-navy/35"
          )}
        />
      )}
    </button>
  );
}

export interface ButtonLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    SharedStyleProps {
  href: string;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  withRule = false,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={getButtonClasses({ variant, size, className })}
      {...props}
    >
      <span>{children}</span>
      {withRule && (
        <span
          aria-hidden="true"
          className={cn(
            "inline-block h-3.5 w-px",
            variant === "primary" ? "bg-surface/45" : "bg-navy/35"
          )}
        />
      )}
    </Link>
  );
}
