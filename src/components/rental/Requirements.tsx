import { motion } from "motion/react";
import { IdCard, FileText, Bike } from "lucide-react";
import { Container } from "@/components/ui/container-x";
import { Panel } from "@/components/ui/decor";
import { SectionHeading } from "@/components/ui/section-heading";
import { requirements } from "@/data/rental";
import { staggerContainer, staggerItem } from "@/animations/variants";
import { viewportOnce } from "@/animations/transitions";

const icons = [IdCard, FileText, Bike];

export function Requirements() {
  return (
    <section id="requirements">
      <Panel tone="blush">
        <Container className="flex flex-col gap-10 lg:gap-14">
          <SectionHeading
            eyebrow="Documents"
            title="Ready to Rent?"
            subtitle="Keep these documents ready before your rental."
            align="center"
          />

          <motion.ol
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="grid gap-5 md:grid-cols-3 lg:gap-7"
          >
            {requirements.map((item, index) => {
              const Icon = icons[index] ?? IdCard;
              return (
                <motion.li
                  key={item.index}
                  variants={staggerItem}
                  className="surface-panel group flex items-center gap-5 p-6 md:flex-col md:items-start md:gap-8 lg:p-8"
                >
                  <div className="flex items-center justify-between md:w-full">
                    <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-surface text-accent-ink transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon size={30} strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="hidden font-display text-base font-semibold text-muted-foreground md:block"
                    >
                      {item.index}
                    </span>
                  </div>
                  <h3 className="font-display text-xl leading-snug font-semibold tracking-tight">
                    {item.title}
                  </h3>
                </motion.li>
              );
            })}
          </motion.ol>
        </Container>
      </Panel>
    </section>
  );
}
