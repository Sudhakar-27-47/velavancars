import { motion } from "motion/react";
import { Gauge, ShieldAlert, Wallet, Route } from "lucide-react";
import { Container } from "@/components/ui/container-x";
import { CapsuleImage } from "@/components/ui/decor";
import { Parallax } from "@/components/ui/parallax";
import { SectionHeading } from "@/components/ui/section-heading";
import wagonr from "@/assets/wagonr.webp";
import redCar from "@/assets/hero-red-car.webp";
import { rentalRules } from "@/data/rental";
import { scaleIn, staggerContainer, staggerItem } from "@/animations/variants";
import { viewportOnce } from "@/animations/transitions";
import { cn } from "@/lib/utils";

const icons = [Gauge, ShieldAlert, Wallet, Route];
const rules = rentalRules.map((rule, index) => ({ ...rule, Icon: icons[index] ?? Gauge }));
const columns = [rules.slice(0, 2), rules.slice(2)];

function RuleColumn({ items, className }: { items: typeof rules; className?: string }) {
  return (
    <motion.ul
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className={cn("flex flex-col divide-y divide-border", className)}
    >
      {items.map(({ title, value, Icon }) => (
        <motion.li
          key={title}
          variants={staggerItem}
          className="flex items-start gap-5 py-7 lg:py-10"
        >
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-surface text-accent-ink">
            <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
          </span>
          <div className="flex flex-col gap-1.5">
            <h3 className="text-base text-muted-foreground">{title}</h3>
            <p className="font-display text-xl font-semibold tracking-tight">{value}</p>
          </div>
        </motion.li>
      ))}
    </motion.ul>
  );
}

export function RentalRules() {
  return (
    <section className="overflow-x-clip py-16 sm:py-20 lg:py-25">
      <Container className="flex flex-col gap-10 lg:gap-14">
        <SectionHeading
          eyebrow="Good to Know"
          title="Before You Drive"
          subtitle="Clear terms, no surprises."
          align="center"
        />

        <div className="grid items-center md:grid-cols-2 md:gap-x-10 lg:grid-cols-[1fr_minmax(0,1.15fr)_1fr] lg:gap-x-12">
          <RuleColumn items={columns[0] ?? []} className="lg:order-1" />
          <RuleColumn
            items={columns[1] ?? []}
            className="border-t border-border md:border-t-0 lg:order-3"
          />
          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="relative mx-auto mt-8 w-full max-w-[26rem] md:col-span-2 lg:order-2 lg:col-span-1 lg:mt-0"
          >
            <CapsuleImage
              src={wagonr}
              alt="Maruti WagonR available for self drive rental"
              className="mx-auto aspect-[10/17] w-[72%]"
              imgClassName="object-[60%_50%]"
            />
            <Parallax distance={50} className="absolute inset-x-0 bottom-[7%]">
              <img
                src={redCar}
                alt=""
                width={1600}
                height={1008}
                loading="lazy"
                decoding="async"
                className="h-auto w-full drop-shadow-2xl"
              />
            </Parallax>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
