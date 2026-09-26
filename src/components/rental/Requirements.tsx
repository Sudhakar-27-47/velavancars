import { motion } from "motion/react";
import { IdCard, FileText, Bike } from "lucide-react";
import { Container } from "@/components/ui/container-x";
import { SectionHeading } from "@/components/ui/section-heading";
import { requirements } from "@/data/rental";
import { staggerContainer, staggerItem } from "@/animations/variants";
import { viewportOnce } from "@/animations/transitions";

const icons = [IdCard, FileText, Bike];

export function Requirements() {
  return (
    <section id="requirements" className="py-24 sm:py-32">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow="Documents"
          title="Ready to Rent?"
          subtitle="Keep these documents ready before your rental."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid gap-5 md:grid-cols-3"
        >
          {requirements.map((item, index) => {
            const Icon = icons[index] ?? IdCard;
            return (
              <motion.article
                key={item.index}
                variants={staggerItem}
                className="surface-panel flex flex-col gap-6 p-7 transition-colors duration-300 hover:border-primary/30"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs tracking-[0.3em] text-primary">
                    {item.index}
                  </span>
                  <Icon size={20} className="text-muted-foreground" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-bold tracking-tight uppercase">
                  {item.title}
                </h3>
              </motion.article>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
