import { motion } from "motion/react";
import { Container } from "@/components/ui/container-x";
import { SectionHeading } from "@/components/ui/section-heading";
import { rentalHighlights } from "@/data/rental";
import { staggerContainer, staggerItem } from "@/animations/variants";
import { viewportOnce } from "@/animations/transitions";

export function RentalHighlights() {
  return (
    <section id="rental-info" className="theme-dark bg-background py-24 text-foreground sm:py-32">
      <Container className="flex flex-col gap-14">
        <SectionHeading eyebrow="What's Included" title="The Rental, Simplified." />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5"
        >
          {rentalHighlights.map((item) => (
            <motion.article
              key={item.index}
              variants={staggerItem}
              className="surface-panel flex flex-col gap-5 p-6 transition-[transform,border-color] duration-300 hover:-translate-y-1.5 hover:border-primary/45"
            >
              <span className="font-display text-xs tracking-[0.3em] text-primary">
                {item.index}
              </span>
              <h3 className="font-display text-2xl font-bold tracking-tight uppercase">
                {item.value}
              </h3>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </motion.article>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
