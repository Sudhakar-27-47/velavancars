import { motion } from "motion/react";
import { MapPin } from "lucide-react";
import { Container } from "@/components/ui/container-x";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/action-button";
import { WhatsAppButton } from "@/components/contact/WhatsAppButton";
import { BUSINESS } from "@/lib/constants";
import { fadeUp } from "@/animations/variants";
import { viewportOnce } from "@/animations/transitions";

export function LocationSection() {
  return (
    <section className="theme-dark border-y border-border bg-background py-24 text-foreground sm:py-32">
      <Container className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
        <SectionHeading eyebrow="Location" title="Find Velavan" />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="surface-panel flex flex-col gap-7 p-8"
        >
          <MapPin size={22} className="text-primary" aria-hidden="true" />
          <address className="flex flex-col gap-1 not-italic">
            <span className="font-display text-2xl font-bold tracking-tight uppercase">
              {BUSINESS.location.area}
            </span>
            <span className="text-muted-foreground">{BUSINESS.location.city}</span>
            <span className="text-muted-foreground">{BUSINESS.location.state}</span>
          </address>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={BUSINESS.instagram.url} external variant="outline">
              Open Instagram
            </ButtonLink>
            <WhatsAppButton label="WhatsApp Us" />
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
