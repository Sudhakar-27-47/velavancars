import { motion } from "motion/react";
import { Eyebrow } from "@/components/ui/decor";
import { fadeUp, staggerContainer, staggerItem } from "@/animations/variants";
import { viewportOnce } from "@/animations/transitions";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string | undefined;
}) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className={cn(
        "flex max-w-2xl flex-col gap-3",
        align === "center" && "mx-auto items-center text-center",
        className,
      )}
    >
      {eyebrow ? (
        <motion.div variants={staggerItem}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </motion.div>
      ) : null}
      <motion.h2 variants={fadeUp} className="display-lg text-balance">
        {title}
      </motion.h2>
      {subtitle ? (
        <motion.p variants={staggerItem} className="text-base text-muted-foreground">
          {subtitle}
        </motion.p>
      ) : null}
    </motion.div>
  );
}
