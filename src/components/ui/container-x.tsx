import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string | undefined;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[83.25rem] px-5 sm:px-8 xl:px-4", className)}>
      {children}
    </div>
  );
}
