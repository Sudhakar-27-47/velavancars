import { motion } from "motion/react";
import { Container } from "@/components/ui/container-x";
import { SectionHeading } from "@/components/ui/section-heading";
import { VehicleCard } from "./VehicleCard";
import { cars } from "@/data/cars";
import { staggerContainer } from "@/animations/variants";
import type { Car } from "@/types/car";

export function FleetSection({ onEnquire }: { onEnquire: (car: Car) => void }) {
  return (
    <section id="fleet" className="py-20 sm:py-24 lg:py-30">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          align="center"
          eyebrow="Our Fleet"
          title="Choose your ride"
          subtitle="Simple pricing. Clear rental terms."
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-7 md:grid-cols-4 md:*:col-span-2 md:[&>:last-child:nth-child(odd)]:col-start-2 xl:grid-cols-3 xl:*:col-span-1 xl:[&>:last-child:nth-child(odd)]:col-start-auto"
        >
          {cars.map((car) => (
            <VehicleCard key={car.id} car={car} onEnquire={onEnquire} />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
