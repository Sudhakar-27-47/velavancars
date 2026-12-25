import { motion } from "motion/react";
import { Container } from "@/components/ui/container-x";
import { quickStats } from "@/data/rental";
import { staggerContainer, staggerItem } from "@/animations/variants";
import { viewportOnce } from "@/animations/transitions";

export function QuickStats() {
  return (
    <section aria-label="Rental at a glance">
      <Container>
        <motion.dl
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid grid-cols-2 gap-y-8 py-12 sm:py-16 md:grid-cols-4"
        >
          {quickStats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={staggerItem}
              className="flex flex-col-reverse items-center gap-1.5 border-border px-3 text-center odd:border-r md:border-r md:last:border-r-0"
            >
              <dt className="text-base text-muted-foreground">{stat.label}</dt>
              <dd className="font-display text-[clamp(1.5rem,2.8vw,2.25rem)] leading-tight font-bold tracking-tight">
                {stat.value}
              </dd>
            </motion.div>
          ))}
        </motion.dl>
      </Container>
    </section>
  );
}
