import { motion } from "motion/react";
import { staggerItem } from "@/animations/variants";

export function PricingCard({ value, label }: { value: string; label: string }) {
  return (
    <motion.div
      variants={staggerItem}
      className="surface-panel flex flex-col gap-2 px-6 py-7 text-center"
    >
      <span className="font-display text-2xl font-bold">{value}</span>
      <span className="eyebrow">{label}</span>
    </motion.div>
  );
}
