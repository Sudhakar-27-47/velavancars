import { motion } from "motion/react";
import { Instagram } from "lucide-react";
import { Container } from "@/components/ui/container-x";
import { ButtonLink } from "@/components/ui/action-button";
import { BUSINESS } from "@/lib/constants";
import { fadeUp } from "@/animations/variants";
import { viewportOnce } from "@/animations/transitions";

export function InstagramSection() {
  return (
    <section className="py-24 sm:py-28">
      <Container>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="surface-panel flex flex-col items-center gap-6 px-6 py-16 text-center"
        >
          <Instagram size={24} className="text-primary" aria-hidden="true" />
          <h2 className="display-lg">Follow the Journey</h2>
          <p className="font-display text-sm tracking-[0.2em] text-muted-foreground">
            {BUSINESS.instagram.handle}
          </p>
          <ButtonLink href={BUSINESS.instagram.url} external variant="outline" size="lg">
            View Instagram
          </ButtonLink>
        </motion.div>
      </Container>
    </section>
  );
}
