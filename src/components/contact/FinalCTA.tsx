import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container-x";
import { ButtonLink } from "@/components/ui/action-button";
import { WhatsAppButton } from "@/components/contact/WhatsAppButton";
import heroCar from "@/assets/hero-car.jpg";
import { BUSINESS } from "@/lib/constants";
import { fadeUp, staggerContainer, staggerItem } from "@/animations/variants";
import { viewportOnce } from "@/animations/transitions";

export function FinalCTA() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section ref={ref} className="relative isolate overflow-hidden py-28 sm:py-36">
      <motion.img
        src={heroCar}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        style={{ y }}
        className="absolute inset-0 -z-10 h-[115%] w-full object-cover opacity-35"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-background/70 to-background"
        aria-hidden="true"
      />

      <Container>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="flex flex-col items-center gap-8 text-center"
        >
          <motion.h2 variants={fadeUp} className="display-lg max-w-3xl text-balance">
            Ready to
            <br />
            Hit the Road?
          </motion.h2>
          <motion.p variants={staggerItem} className="text-lg text-muted-foreground">
            Self-drive cars from {BUSINESS.location.label}.
          </motion.p>
          <motion.div
            variants={staggerItem}
            className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
          >
            <WhatsAppButton label="WhatsApp Us" size="lg" />
            <ButtonLink href="#fleet" variant="outline" size="lg">
              Explore Cars
              <ArrowRight
                size={17}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </ButtonLink>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
