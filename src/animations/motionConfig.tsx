import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/** Applies reduced-motion preference app-wide; animations simplify to fades. */
export function AppMotionConfig({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
