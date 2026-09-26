import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { Container } from "@/components/ui/container-x";
import { SectionHeading } from "@/components/ui/section-heading";
import { noBikeSteps } from "@/data/rental";
import { staggerContainer, staggerItem } from "@/animations/variants";
import { viewportOnce } from "@/animations/transitions";

export function NoBikeProcedure() {
  return (
    <section className="theme-dark relative overflow-hidden border-y border-border bg-background py-24 text-foreground sm:py-32">
      <div
        className="pointer-events-none absolute -top-24 -left-24 -z-10 h-80 w-80 rounded-full bg-primary/10 blur-[120px]"
        aria-hidden="true"
      />
      <Container className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="Alternate Procedure"
            title="Don't Have a Bike?"
            subtitle="Don't worry. You can follow the alternate rental procedure."
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="grid gap-4 sm:grid-cols-2"
          >
            <motion.div
              variants={staggerItem}
              className="rounded-xl border border-primary/35 bg-primary/10 p-5"
            >
              <p className="eyebrow text-primary">Advance Payment</p>
              <p className="mt-2 font-display text-lg font-semibold">Non-refundable</p>
            </motion.div>
            <motion.div
              variants={staggerItem}
              className="rounded-xl border border-border bg-surface-2/70 p-5"
            >
              <p className="eyebrow">Security Deposit</p>
              <p className="mt-2 font-display text-lg font-semibold">
                Refundable after vehicle return
              </p>
              <p className="mt-1 text-xs text-muted-foreground">if there are no damages</p>
            </motion.div>
          </motion.div>
        </div>

        <motion.ol
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="flex flex-col gap-3"
        >
          {noBikeSteps.map((step, index) => (
            <motion.li key={step.index} variants={staggerItem} className="flex flex-col gap-3">
              <div className="surface-panel flex items-center gap-5 p-5">
                <span className="font-display text-sm tracking-[0.25em] text-primary">
                  {step.index}
                </span>
                <div>
                  <p className="font-display text-base font-semibold tracking-tight">
                    {step.title}
                  </p>
                  {step.note ? (
                    <p className="text-xs text-muted-foreground">{step.note}</p>
                  ) : null}
                </div>
              </div>
              {index < noBikeSteps.length - 1 ? (
                <ArrowDown
                  size={16}
                  className="mx-auto text-muted-foreground/60"
                  aria-hidden="true"
                />
              ) : null}
            </motion.li>
          ))}
        </motion.ol>
      </Container>
    </section>
  );
}
