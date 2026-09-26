import { motion } from "motion/react";
import { Container } from "@/components/ui/container-x";
import { SectionHeading } from "@/components/ui/section-heading";
import { processSteps } from "@/data/rental";
import { staggerContainer, staggerItem } from "@/animations/variants";
import { viewportOnce, EASE } from "@/animations/transitions";

export function HowItWorks() {
  return (
    <section className="py-24 sm:py-32">
      <Container className="flex flex-col gap-14">
        <SectionHeading eyebrow="Process" title="How It Works" />

        <div className="relative">
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={viewportOnce}
            transition={{ duration: 0.9, ease: EASE }}
            className="absolute top-8 right-0 left-0 hidden h-px origin-left bg-gradient-to-r from-primary/60 via-border to-transparent md:block"
            aria-hidden="true"
          />
          <motion.ol
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="grid gap-10 md:grid-cols-3 md:gap-8"
          >
            {processSteps.map((step) => (
              <motion.li key={step.index} variants={staggerItem} className="flex flex-col gap-5">
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-border bg-background font-display text-sm tracking-[0.2em] text-primary">
                  {step.index}
                </span>
                <h3 className="font-display text-2xl font-bold tracking-tight uppercase">
                  {step.title}
                </h3>
                <p className="max-w-xs text-sm text-muted-foreground">{step.description}</p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </Container>
    </section>
  );
}
