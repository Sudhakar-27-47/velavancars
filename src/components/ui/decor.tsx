import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Six-armed asterisk, the site's recurring ornament. */
export function Asterisk({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={5}
      aria-hidden="true"
      className={cn("h-3.5 w-3.5 shrink-0", className)}
    >
      <path d="M12 1v22M2.5 6.5l19 11M21.5 6.5l-19 11" />
    </svg>
  );
}

/** Four-point sparkle ornament. */
export function Sparkle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={cn("h-10 w-10 shrink-0", className)}
    >
      <path d="M12 0c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12 8-1 11-4 12-12Z" />
    </svg>
  );
}

/** Small accent label with a leading asterisk, shown above section titles. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("eyebrow inline-flex items-center gap-2", className)}>
      <Asterisk />
      {children}
    </p>
  );
}

const panelTones = {
  blush: "bg-surface",
  dark: "theme-dark bg-background text-foreground",
} as const;

/** Large inset rounded band (46px corners on desktop). Put a Container inside it. */
export function Panel({
  children,
  tone,
  className,
}: {
  children: ReactNode;
  tone: keyof typeof panelTones;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative isolate mx-3 overflow-hidden rounded-[1.875rem] py-16 sm:mx-5 sm:py-20 lg:mx-auto lg:w-[calc(100%-6.25rem)] lg:max-w-[100rem] lg:rounded-[2.875rem] lg:py-25",
        panelTones[tone],
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Photo cropped to a tall capsule. Size it with className (needs a width and aspect or height). */
export function CapsuleImage({
  src,
  alt,
  className,
  imgClassName,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
}) {
  return (
    <div className={cn("overflow-hidden rounded-full", className)}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={cn(
          "h-full w-full object-cover transition-transform duration-700 hover:scale-105",
          imgClassName,
        )}
      />
    </div>
  );
}
