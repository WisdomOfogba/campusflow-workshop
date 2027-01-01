import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type TaskGroupProps = {
  id: string;
  title: string;
  count: number;
  headingLevel?: "h2" | "h3";
  tone?: "default" | "danger";
  icon?: ReactNode;
  emptyText?: string;
  className?: string;
  children?: ReactNode;
};

export function TaskGroup({
  id,
  title,
  count,
  headingLevel = "h2",
  tone = "default",
  icon,
  emptyText,
  className,
  children,
}: TaskGroupProps) {
  const Heading = headingLevel;
  if (count === 0 && !emptyText) return null;
  return (
    <section aria-labelledby={id} className={cn("min-w-0", className)}>
      <div className="mb-2.5 flex items-center gap-2 px-1">
        {icon ? (
          <span aria-hidden="true" className={cn("shrink-0", tone === "danger" ? "text-danger" : "text-muted-foreground")}>
            {icon}
          </span>
        ) : null}
        <Heading
          id={id}
          className={cn(
            "font-sans text-[15px] font-semibold tracking-[-0.015em]",
            tone === "danger" ? "text-danger" : "text-foreground-strong",
          )}
        >
          {title}
        </Heading>
        <span className="rounded-pill bg-surface-strong px-2 py-0.5 font-sans text-xs font-semibold tabular-nums text-foreground">
          {count}
        </span>
      </div>
      {count > 0 ? (
        <ul className="divide-y divide-border overflow-hidden rounded-card bg-surface">
          {children}
        </ul>
      ) : (
        <p className="rounded-card ring-1 ring-border-strong/50 px-4 py-5 text-sm text-muted-foreground">
          {emptyText}
        </p>
      )}
    </section>
  );
}
