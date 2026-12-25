import { motion } from "motion/react";
import { Container } from "@/components/ui/container-x";
import { SectionHeading } from "@/components/ui/section-heading";
import { Asterisk, CapsuleImage, Sparkle } from "@/components/ui/decor";
import { Parallax } from "@/components/ui/parallax";
import { processSteps } from "@/data/rental";
import { STARTING_PRICE_LABEL } from "@/data/cars";
import wagonrImage from "@/assets/wagonr.webp";
import { staggerContainer, staggerItem } from "@/animations/variants";
import { viewportOnce } from "@/animations/transitions";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="overflow-x-clip pb-20 sm:pb-24 lg:pb-30">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-8">
          <SectionHeading eyebrow="How It Works" title="Three simple steps to the driver's seat" />

          <motion.ol
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="flex flex-col divide-y divide-border"
          >
            {processSteps.map((step, index) => (
              <motion.li
                key={step.index}
                variants={staggerItem}
                className="flex gap-5 py-6 first:pt-0 last:pb-0"
              >
                <span
                  className="font-display text-xl leading-tight font-semibold text-accent-ink"
                  aria-hidden="true"
                >
                  {index + 1}.
                </span>
                <div>
                  <h3 className="text-xl leading-tight font-semibold">{step.title}</h3>
                  <p className="mt-2 text-muted-foreground">{step.description}</p>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </div>

        <div className="relative mx-auto aspect-[10/11] w-full max-w-[33rem]">
          <Parallax distance={50} className="absolute inset-y-0 left-[4%] w-[74%]">
            <CapsuleImage
              src={wagonrImage}
              alt="Silver Maruti WagonR with its headlights on"
              className="h-full w-full"
              imgClassName="object-[42%_50%]"
            />
          </Parallax>
          <Asterisk className="animate-slow-spin absolute top-[8%] right-[2%] h-14 w-14 text-primary sm:h-20 sm:w-20" />
          <Sparkle className="absolute -bottom-2 left-[36%] h-9 w-9 sm:h-11 sm:w-11" />
          <Parallax distance={90} className="absolute right-0 bottom-[10%] w-40 sm:w-52">
            <div className="rounded-[1.25rem] bg-primary p-5 text-primary-foreground shadow-elevate sm:p-6">
              <p className="font-medium">From</p>
              <p className="font-display text-3xl font-bold">{STARTING_PRICE_LABEL}</p>
              <p className="mt-1 font-medium">per 24 hours</p>
              <p className="mt-4 border-t border-primary-foreground/50 pt-4 font-medium">
                300 KM per day included
              </p>
            </div>
          </Parallax>
        </div>
      </Container>
    </section>
  );
}
