import { motion } from "motion/react";
import { ShieldCheck, Wallet } from "lucide-react";
import { Container } from "@/components/ui/container-x";
import { SectionHeading } from "@/components/ui/section-heading";
import { noBikeSteps } from "@/data/rental";
import { staggerContainer, staggerItem } from "@/animations/variants";
import { viewportOnce } from "@/animations/transitions";

const facts = [
  { Icon: Wallet, title: "Advance Payment", text: "Non-refundable" },
  {
    Icon: ShieldCheck,
    title: "Security Deposit",
    text: "Refundable after vehicle return if there are no damages",
  },
];

export function NoBikeProcedure() {
  return (
    <section className="py-16 sm:py-20 lg:py-25">
      <Container className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-24">
        <div className="flex flex-col gap-6">
          <SectionHeading
            eyebrow="Alternate Procedure"
            title="Don't Have a Bike?"
            subtitle="Don't worry. You can follow the alternate rental procedure."
          />
          <motion.ul
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="flex flex-col divide-y divide-border"
          >
            {facts.map(({ Icon, title, text }) => (
              <motion.li key={title} variants={staggerItem} className="flex items-start gap-5 py-6">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-surface text-accent-ink">
                  <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-xl font-semibold tracking-tight">{title}</h3>
                  <p className="text-base text-muted-foreground">{text}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        <motion.ol
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="surface-panel flex flex-col p-6 sm:p-10"
        >
          {noBikeSteps.map((step, index) => (
            <motion.li
              key={step.index}
              variants={staggerItem}
              className="relative flex gap-5 pb-9 last:pb-0"
            >
              {index < noBikeSteps.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="absolute top-12 bottom-0 left-6 w-px -translate-x-1/2 bg-primary/30"
                />
              ) : null}
              <span
                aria-hidden="true"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary font-display text-base font-semibold text-primary-foreground"
              >
                {index + 1}
              </span>
              <div className="flex min-h-12 flex-col justify-center gap-1">
                <p className="font-display text-lg leading-snug font-semibold tracking-tight">
                  {step.title}
                </p>
                {step.note ? <p className="text-base text-muted-foreground">{step.note}</p> : null}
              </div>
            </motion.li>
          ))}
        </motion.ol>
      </Container>
    </section>
  );
}
