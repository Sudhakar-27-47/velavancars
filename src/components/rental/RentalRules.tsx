import { motion } from "motion/react";
import { Gauge, ShieldAlert, Wallet, Route } from "lucide-react";
import { Container } from "@/components/ui/container-x";
import { SectionHeading } from "@/components/ui/section-heading";
import { rentalRules } from "@/data/rental";
import { staggerContainer, staggerItem } from "@/animations/variants";
import { viewportOnce } from "@/animations/transitions";

const icons = [Gauge, ShieldAlert, Wallet, Route];

export function RentalRules() {
  return (
    <section className="theme-dark border-y border-border bg-background py-24 text-foreground sm:py-32">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow="Good to Know"
          title="Before You Drive"
          subtitle="Clear terms, no surprises."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {rentalRules.map((rule, index) => {
            const Icon = icons[index] ?? Gauge;
            return (
              <motion.article
                key={rule.title}
                variants={staggerItem}
                className="surface-panel flex flex-col gap-4 p-6 transition-[transform,border-color] duration-300 hover:-translate-y-1.5 hover:border-primary/45"
              >
                <Icon size={20} className="text-primary" aria-hidden="true" />
                <p className="eyebrow">{rule.title}</p>
                <p className="font-display text-xl font-semibold">{rule.value}</p>
              </motion.article>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
