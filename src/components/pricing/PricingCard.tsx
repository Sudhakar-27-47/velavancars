import { motion } from "motion/react";
import { staggerItem } from "@/animations/variants";

export function PricingCard({ value, label }: { value: string; label: string }) {
  return (
    <motion.div
      variants={staggerItem}
      className="flex flex-col items-center gap-1 px-3 text-center"
    >
      <span className="font-display text-2xl font-bold sm:text-3xl">{value}</span>
      <span className="text-sm text-muted-foreground sm:text-base">{label}</span>
    </motion.div>
  );
}
