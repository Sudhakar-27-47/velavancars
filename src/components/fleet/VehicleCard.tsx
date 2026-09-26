import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/action-button";
import { VehicleImage } from "./VehicleImage";
import { VehicleDetails } from "./VehicleDetails";
import { staggerItem } from "@/animations/variants";
import type { Car } from "@/types/car";

export function VehicleCard({ car, onEnquire }: { car: Car; onEnquire: (car: Car) => void }) {
  return (
    <motion.div variants={staggerItem}>
      <motion.article
        initial="rest"
        whileHover="hover"
        animate="rest"
        className="surface-panel group overflow-hidden transition-[transform,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:border-primary/35"
      >
      <button
        type="button"
        onClick={() => onEnquire(car)}
        aria-label={`Enquire about ${car.name}`}
        className="block w-full cursor-pointer text-left"
      >
        <VehicleImage src={car.image} alt={car.alt} />
      </button>

      <div className="flex flex-col gap-6 p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="display-md">{car.name}</h3>
            <p className="eyebrow mt-2">{car.category}</p>
          </div>
          <ArrowUpRight
            size={22}
            aria-hidden="true"
            className="mt-1 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary"
          />
        </div>

        <div className="flex items-baseline gap-2">
          <span className="font-display text-[clamp(2.2rem,5vw,3rem)] font-bold text-primary">
            ₹{car.price.toLocaleString("en-IN")}
          </span>
          <span className="eyebrow">/ {car.duration}</span>
        </div>

        <VehicleDetails car={car} />

        <Button variant="whatsapp" size="full" onClick={() => onEnquire(car)}>
          Enquire on WhatsApp
        </Button>
        <p className="text-center text-xs text-muted-foreground">
          Check availability on WhatsApp.
        </p>
      </div>
      </motion.article>
    </motion.div>
  );
}
