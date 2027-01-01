import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-grid size-9 shrink-0 place-items-center rounded-[8px] bg-foreground-strong text-background",
        className,
      )}
    >
      <svg viewBox="0 0 24 24" fill="none" className="size-5">
        <path
          d="M5.5 12.6 9.8 16.9 18.5 7.4"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="absolute -right-0.5 -top-0.5 size-2 rounded-full bg-voltage ring-2 ring-background" />
    </span>
  );
}

export function Wordmark({ collapsed = false }: { collapsed?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      <span
        className={cn(
          "font-sans text-[22px] uppercase leading-none tracking-[-0.02em] text-foreground-strong",
          collapsed && "sr-only",
        )}
      >
        CampusFlow
      </span>
    </span>
  );
}
