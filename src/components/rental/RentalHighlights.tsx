import { motion } from "motion/react";
import { CalendarClock, Gauge, MapPinned, Route, ShieldAlert } from "lucide-react";
import { Container } from "@/components/ui/container-x";
import { Panel } from "@/components/ui/decor";
import { SectionHeading } from "@/components/ui/section-heading";
import { rentalHighlights } from "@/data/rental";
import { staggerContainer, staggerItem } from "@/animations/variants";

const icons = [CalendarClock, MapPinned, Route, Gauge, ShieldAlert];

export function RentalHighlights() {
  return (
    <section id="rental-info">
      <Panel tone="blush">
        <Container className="flex flex-col gap-12">
          <SectionHeading align="center" eyebrow="What's Included" title="The rental, simplified" />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="flex flex-wrap justify-center gap-5"
          >
            {rentalHighlights.map((item, index) => {
              const Icon = icons[index] ?? Gauge;
              return (
                <motion.article
                  key={item.index}
                  variants={staggerItem}
                  className="surface-panel group flex w-full flex-col p-6 transition-colors duration-300 hover:border-primary sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.875rem)] xl:w-[calc(20%-1rem)]"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-surface text-accent-ink transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon size={30} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <h3 className="mt-7 text-2xl font-semibold">{item.value}</h3>
                  <p className="mt-2 text-muted-foreground">{item.description}</p>
                </motion.article>
              );
            })}
          </motion.div>
        </Container>
      </Panel>
    </section>
  );
}
