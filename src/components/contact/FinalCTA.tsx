import { motion } from "motion/react";
import { Container } from "@/components/ui/container-x";
import { SplitLink } from "@/components/ui/action-button";
import { Panel } from "@/components/ui/decor";
import redCar from "@/assets/hero-red-car.webp";
import { BUSINESS } from "@/lib/constants";
import { createWhatsAppUrl, GENERAL_ENQUIRY_MESSAGE } from "@/lib/whatsapp";
import { fadeUp, slideLeft, staggerContainer, staggerItem } from "@/animations/variants";
import { viewportOnce } from "@/animations/transitions";

export function FinalCTA() {
  return (
    <section className="py-8 sm:py-10">
      <Panel tone="dark" className="grid-lines">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="flex flex-col items-start gap-5"
          >
            <motion.h2 variants={fadeUp} className="display-lg">
              Ready to hit the road?
              <br />
              Book your car today!
            </motion.h2>
            <motion.p variants={staggerItem} className="max-w-md">
              Self-drive cars from {BUSINESS.location.label}. Message us on WhatsApp to check
              availability.
            </motion.p>
            <motion.div variants={staggerItem} className="mt-3 flex flex-wrap gap-3">
              <SplitLink href={createWhatsAppUrl(GENERAL_ENQUIRY_MESSAGE)} external>
                WhatsApp Us
              </SplitLink>
              <SplitLink href="#fleet" tone="light">
                Explore Cars
              </SplitLink>
            </motion.div>
          </motion.div>

          <motion.img
            variants={slideLeft}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            src={redCar}
            alt=""
            width={1600}
            height={1008}
            loading="lazy"
            decoding="async"
            className="w-full"
          />
        </Container>
      </Panel>
    </section>
  );
}
