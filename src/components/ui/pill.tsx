import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: "neutral" | "accent";
  className?: string | undefined;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-display text-[0.68rem] font-semibold tracking-[0.2em] uppercase",
        tone === "accent"
          ? "border-primary/40 bg-primary/10 text-primary"
          : "border-border bg-surface-2/60 text-muted-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}
