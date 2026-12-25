import { motion } from "motion/react";
import { MessageCircle, Route } from "lucide-react";
import { Container } from "@/components/ui/container-x";
import { SectionHeading } from "@/components/ui/section-heading";
import { SplitLink } from "@/components/ui/action-button";
import { Asterisk, CapsuleImage, Sparkle } from "@/components/ui/decor";
import { STARTING_PRICE_LABEL } from "@/data/cars";
import { Parallax } from "@/components/ui/parallax";
import { createWhatsAppUrl, GENERAL_ENQUIRY_MESSAGE } from "@/lib/whatsapp";
import { BUSINESS } from "@/lib/constants";
import punchImage from "@/assets/tata-punch.webp";
import wagonrImage from "@/assets/wagonr.webp";
import { staggerContainer, staggerItem } from "@/animations/variants";
import { viewportOnce } from "@/animations/transitions";

const features = [
  {
    icon: MessageCircle,
    title: "Easy WhatsApp Enquiry",
    description: "Pick a car, share your dates and confirm availability in one WhatsApp chat.",
  },
  {
    icon: Route,
    title: "Simple Daily Price",
    description: `From ${STARTING_PRICE_LABEL} for 24 hours with 300 KM per day included.`,
  },
];

export function AboutSection() {
  return (
    <section id="about" className="overflow-x-clip py-20 sm:py-24 lg:py-30">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <div className="relative mx-auto aspect-[10/11] w-full max-w-[35rem]">
          <Parallax distance={40} className="absolute top-0 left-0 h-[86%] w-[62%]">
            <CapsuleImage
              src={punchImage}
              alt="White Tata Punch parked on a wet road at night"
              className="h-full w-full"
              imgClassName="object-[56%_50%]"
            />
          </Parallax>
          <Parallax distance={100} className="absolute right-0 bottom-0 h-[62%] w-[50%]">
            <CapsuleImage
              src={wagonrImage}
              alt="Silver Maruti WagonR parked on a wet road at night"
              className="h-full w-full border-[6px] border-background sm:border-8"
              imgClassName="object-[42%_50%]"
            />
          </Parallax>
          <Asterisk className="animate-slow-spin absolute top-[10%] right-[12%] h-14 w-14 text-primary sm:h-20 sm:w-20" />
          <Sparkle className="absolute bottom-0 left-[34%] h-9 w-9 sm:h-11 sm:w-11" />
        </div>

        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="About Us"
            title={`Your self-drive partner in ${BUSINESS.location.area}`}
            subtitle="Clean, well-kept self-drive cars with simple pricing and clear rental terms."
          />
          <motion.ul
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="flex flex-col divide-y divide-border"
          >
            {features.map(({ icon: Icon, title, description }) => (
              <motion.li
                key={title}
                variants={staggerItem}
                className="flex items-start gap-5 py-6 first:pt-0 last:pb-0"
              >
                <span className="flex h-15 w-15 shrink-0 items-center justify-center rounded-full bg-surface text-accent-ink">
                  <Icon size={28} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="mt-2 text-muted-foreground">{description}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
          <SplitLink href={createWhatsAppUrl(GENERAL_ENQUIRY_MESSAGE)} external>
            WhatsApp Us
          </SplitLink>
        </div>
      </Container>
    </section>
  );
}
