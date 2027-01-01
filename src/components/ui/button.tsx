import type { ButtonHTMLAttributes, Ref } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "outline" | "quiet" | "danger" | "danger-outline" | "violet";
export type ButtonSize = "sm" | "md" | "lg" | "icon";

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-input font-sans text-[15px] font-medium leading-none tracking-[-0.01em] whitespace-nowrap transition-colors duration-150 ease-out disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus";

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-primary text-primary-foreground hover:bg-primary-hover",
  outline:
    "border-[1.5px] border-border-strong bg-transparent text-muted-foreground hover:bg-surface-strong hover:text-foreground",
  quiet: "bg-transparent text-foreground hover:bg-surface-strong",
  danger: "bg-danger text-background hover:bg-danger-strong",
  "danger-outline": "border-[1.5px] border-danger bg-transparent text-danger hover:bg-danger-soft",
  violet: "bg-mint text-black hover:brightness-95",
};

const SIZES: Record<ButtonSize, string> = {
  sm: "min-h-11 px-4 text-sm",
  md: "min-h-11 px-6 text-base",
  lg: "min-h-12 px-6 text-base",
  icon: "size-11 p-0",
};

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: { variant?: ButtonVariant; size?: ButtonSize; className?: string } = {}) {
  return cn(BASE, VARIANTS[variant], SIZES[size], className);
}

export function Button({
  variant,
  size,
  className,
  type = "button",
  ref,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant; size?: ButtonSize; ref?: Ref<HTMLButtonElement> }) {
  return <button ref={ref} type={type} className={buttonStyles({ variant, size, className })} {...props} />;
}
