import { motion } from "motion/react";
import { Container } from "@/components/ui/container-x";
import { SectionHeading } from "@/components/ui/section-heading";
import { VehicleCard } from "./VehicleCard";
import { cars } from "@/data/cars";
import { staggerContainer } from "@/animations/variants";
import { viewportOnce } from "@/animations/transitions";
import type { Car } from "@/types/car";

export function FleetSection({ onEnquire }: { onEnquire: (car: Car) => void }) {
  return (
    <section id="fleet" className="py-24 sm:py-32">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow="The Fleet"
          title="Choose Your Ride"
          subtitle="Simple pricing. Clear rental terms."
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid gap-7 md:grid-cols-2"
        >
          {cars.map((car) => (
            <VehicleCard key={car.id} car={car} onEnquire={onEnquire} />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
