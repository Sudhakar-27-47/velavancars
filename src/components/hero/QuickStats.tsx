import { motion } from "motion/react";
import { Container } from "@/components/ui/container-x";
import { quickStats } from "@/data/rental";
import { staggerContainer, staggerItem } from "@/animations/variants";
import { viewportOnce } from "@/animations/transitions";

export function QuickStats() {
  return (
    <section className="theme-dark border-y border-border bg-background text-foreground">
      <Container>
        <motion.dl
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid grid-cols-2 gap-y-10 py-14 md:grid-cols-4"
        >
          {quickStats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={staggerItem}
              className="flex flex-col gap-2 border-border px-2 md:border-l md:px-8 md:first:border-l-0"
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-display text-[clamp(1.6rem,3.4vw,2.4rem)] font-bold tracking-tight">
                {stat.value}
              </dd>
              <p className="eyebrow">{stat.label}</p>
            </motion.div>
          ))}
        </motion.dl>
      </Container>
    </section>
  );
}
