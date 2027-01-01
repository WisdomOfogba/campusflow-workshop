import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type PillTone = "neutral" | "violet" | "mint" | "success" | "danger" | "warning" | "info" | "solid";

const TONES: Record<PillTone, string> = {
  neutral: "bg-surface-strong text-foreground",
  // `violet` is the legacy name for the signature mint chip.
  violet: "bg-mint text-black",
  mint: "bg-mint text-black",
  success: "bg-success-soft text-success",
  danger: "bg-danger-soft text-danger",
  warning: "bg-warning-soft text-warning",
  info: "bg-info-soft text-info",
  solid: "bg-primary text-primary-foreground",
};

export function StatusPill({
  tone = "neutral",
  className,
  children,
}: {
  tone?: PillTone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "mono-label inline-flex items-center gap-1.5 rounded-pill px-3 py-1 text-[11px] leading-none",
        TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
