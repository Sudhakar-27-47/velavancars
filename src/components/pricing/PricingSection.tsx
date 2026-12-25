import { motion } from "motion/react";
import { Container } from "@/components/ui/container-x";
import { Eyebrow, Panel } from "@/components/ui/decor";
import { Parallax } from "@/components/ui/parallax";
import { SplitLink } from "@/components/ui/action-button";
import { PricingCard } from "./PricingCard";
import heroCar from "@/assets/hero-car.webp";
import { fadeUp, staggerContainer, staggerItem } from "@/animations/variants";
import { viewportOnce } from "@/animations/transitions";
import { createWhatsAppUrl, GENERAL_ENQUIRY_MESSAGE } from "@/lib/whatsapp";
import { cars, formatPrice, STARTING_PRICE_LABEL } from "@/data/cars";

export function PricingSection() {
  return (
    <section id="pricing">
      <Panel tone="dark" className="lg:pb-14">
        {/* The photo overhangs the panel by more than half the parallax distance, so edges never show. */}
        <Parallax distance={80} className="absolute inset-x-0 -inset-y-14 -z-10">
          <img
            src={heroCar}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-[72%_50%]"
          />
        </Parallax>
        <div className="absolute inset-0 -z-10 bg-black/60" aria-hidden="true" />

        <Container>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="flex flex-col items-center text-center"
          >
            <motion.div variants={staggerItem}>
              <Eyebrow>Simple Daily Pricing</Eyebrow>
            </motion.div>
            <motion.h2 variants={fadeUp} className="mt-4">
              <span className="block text-xl font-semibold sm:text-2xl">From</span>
              <span className="block font-display text-[clamp(4rem,11vw,8.5rem)] leading-none font-bold">
                {STARTING_PRICE_LABEL}
              </span>
              <span className="mt-3 block text-xl font-semibold sm:text-2xl">per 24 hours</span>
            </motion.h2>
            <motion.div variants={staggerItem} className="mt-8">
              <SplitLink href={createWhatsAppUrl(GENERAL_ENQUIRY_MESSAGE)} external>
                Check availability
              </SplitLink>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              className="mt-16 grid w-full gap-6 border-t border-border pt-8 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-border lg:mt-24 lg:pt-10"
            >
              {cars.map((car) => (
                <PricingCard key={car.id} value={formatPrice(car.price)} label={car.name} />
              ))}
            </motion.div>
            <motion.p variants={staggerItem} className="mt-8">
              Every car includes 300 KM per day. Extra distance is ₹10 / KM.
            </motion.p>
          </motion.div>
        </Container>
      </Panel>
    </section>
  );
}
