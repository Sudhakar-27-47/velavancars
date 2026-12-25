import { motion } from "motion/react";
import { Instagram, MapPin, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/container-x";
import { SectionHeading } from "@/components/ui/section-heading";
import { ArrowBadge } from "@/components/ui/action-button";
import { BUSINESS } from "@/lib/constants";
import { createWhatsAppUrl, GENERAL_ENQUIRY_MESSAGE } from "@/lib/whatsapp";
import { staggerContainer, staggerItem } from "@/animations/variants";
import { viewportOnce } from "@/animations/transitions";

const cardClass = "surface-panel flex h-full items-center gap-5 p-6 sm:p-7";
const iconClass =
  "flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-surface text-accent-ink";

const channels = [
  {
    title: "WhatsApp",
    detail: BUSINESS.whatsapp.displayNumber,
    href: createWhatsAppUrl(GENERAL_ENQUIRY_MESSAGE),
    Icon: MessageCircle,
  },
  {
    title: "Instagram",
    detail: BUSINESS.instagram.handle,
    href: BUSINESS.instagram.url,
    Icon: Instagram,
  },
];

export function LocationSection() {
  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-25">
      <Container className="flex flex-col gap-10 lg:gap-14">
        <SectionHeading eyebrow="Location" title="Find Velavan" align="center" />

        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid gap-5 lg:grid-cols-3"
        >
          <motion.li variants={staggerItem} className={cardClass}>
            <span className={iconClass}>
              <MapPin size={24} aria-hidden="true" />
            </span>
            <address className="not-italic">
              <span className="block font-display text-xl font-semibold">
                {BUSINESS.location.area}
              </span>
              <span className="text-muted-foreground">
                {BUSINESS.location.city}, {BUSINESS.location.state}
              </span>
            </address>
          </motion.li>
          {channels.map(({ title, detail, href, Icon }) => (
            <motion.li key={title} variants={staggerItem}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${cardClass} group transition-colors duration-300 hover:border-primary`}
              >
                <span className={iconClass}>
                  <Icon size={24} aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-xl font-semibold">{title}</span>
                  <span className="block break-words text-muted-foreground">{detail}</span>
                </span>
                <ArrowBadge className="hidden sm:flex" />
              </a>
            </motion.li>
          ))}
        </motion.ul>
      </Container>
    </section>
  );
}
