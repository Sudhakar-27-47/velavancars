import { motion } from "motion/react";
import { Instagram } from "lucide-react";
import { Container } from "@/components/ui/container-x";
import { ArrowBadge, SplitLink } from "@/components/ui/action-button";
import { SectionHeading } from "@/components/ui/section-heading";
import heroCar from "@/assets/hero-car.webp";
import { cars } from "@/data/cars";
import { BUSINESS } from "@/lib/constants";
import { staggerContainer, staggerItem } from "@/animations/variants";
import { viewportOnce } from "@/animations/transitions";
import { cn } from "@/lib/utils";

const tiles = [
  ...cars.flatMap((car) =>
    car.image ? [{ label: car.name, image: car.image, position: "object-center" }] : [],
  ),
  { label: "Follow the Journey", image: heroCar, position: "object-[72%_50%]" },
];

export function InstagramSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-25">
      <Container className="flex flex-col gap-10 lg:gap-14">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Instagram"
            title="Follow the Journey"
            subtitle={BUSINESS.instagram.handle}
          />
          <SplitLink href={BUSINESS.instagram.url} external>
            <Instagram size={18} aria-hidden="true" />
            View Instagram
          </SplitLink>
        </div>

        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {tiles.map((tile) => (
            <motion.li key={tile.label} variants={staggerItem}>
              <a
                href={BUSINESS.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${tile.label}, view on Instagram`}
                className="group relative block h-80 overflow-hidden rounded-[1.875rem] bg-black sm:h-96 lg:h-[30rem]"
              >
                <img
                  src={tile.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className={cn(
                    "h-full w-full object-cover transition-transform duration-700 group-hover:scale-105",
                    tile.position,
                  )}
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent"
                />
                <span className="absolute inset-x-6 bottom-6 flex items-center justify-between gap-4 text-white">
                  <span className="font-display text-2xl font-semibold tracking-tight">
                    {tile.label}
                  </span>
                  <ArrowBadge />
                </span>
              </a>
            </motion.li>
          ))}
        </motion.ul>
      </Container>
    </section>
  );
}
