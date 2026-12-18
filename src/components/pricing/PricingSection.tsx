import { motion } from "motion/react";
import { Container } from "@/components/ui/container-x";
import { PricingCard } from "./PricingCard";
import { WhatsAppButton } from "@/components/contact/WhatsAppButton";
import { fadeUp, staggerContainer, staggerItem } from "@/animations/variants";
import { viewportOnce } from "@/animations/transitions";
import { DAILY_PRICE_LABEL } from "@/lib/constants";

export function PricingSection() {
  return (
    <section className="relative overflow-hidden border-y border-border bg-surface/40 py-24 sm:py-32">
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/12 blur-[130px]"
        aria-hidden="true"
      />
      <Container>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="flex flex-col items-center gap-10 text-center"
        >
          <motion.span variants={staggerItem} className="eyebrow">
            One Simple Price
          </motion.span>

          <motion.p variants={fadeUp} className="display-xl text-primary">
            {DAILY_PRICE_LABEL}
          </motion.p>

          <motion.p
            variants={staggerItem}
            className="font-display text-sm tracking-[0.34em] text-muted-foreground uppercase"
          >
            Per 24 Hours
          </motion.p>

          <motion.div
            variants={staggerContainer}
            className="mt-2 grid w-full max-w-2xl gap-5 sm:grid-cols-2"
          >
            <PricingCard value="300 KM" label="Included per day" />
            <PricingCard value="₹10 / KM" label="Extra distance" />
          </motion.div>

          <motion.div variants={staggerItem} className="mt-4">
            <WhatsAppButton label="Check availability" size="lg" />
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
