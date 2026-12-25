import { motion } from "motion/react";
import { MessageCircle } from "lucide-react";
import { ArrowBadge, Button } from "@/components/ui/action-button";
import { VehicleImage } from "./VehicleImage";
import { VehicleDetails } from "./VehicleDetails";
import { staggerItem } from "@/animations/variants";
import { formatPrice } from "@/data/cars";
import type { Car } from "@/types/car";

export function VehicleCard({ car, onEnquire }: { car: Car; onEnquire: (car: Car) => void }) {
  return (
    <motion.article
      variants={staggerItem}
      className="surface-panel group flex flex-col overflow-hidden p-3 transition-colors duration-300 hover:border-primary sm:p-4"
    >
      <button
        type="button"
        onClick={() => onEnquire(car)}
        aria-label={`Enquire about ${car.name}`}
        className="block w-full cursor-pointer rounded-[1.375rem] text-left"
      >
        <VehicleImage src={car.image} alt={car.alt} name={car.name} />
      </button>

      <div className="flex flex-1 flex-col px-2 pt-6 pb-3 sm:px-4 sm:pb-4">
        <p className="w-fit rounded-full bg-surface-2 px-5 py-2.5 font-display text-xs leading-none font-semibold">
          {car.category}
        </p>
        <h3 className="display-md mt-4">{car.name}</h3>

        <VehicleDetails car={car} />

        <div className="flex items-center justify-between gap-4 border-t border-border pt-5">
          <p className="text-3xl font-bold">
            {formatPrice(car.price)}
            <span className="text-base font-medium text-muted-foreground"> / {car.duration}</span>
          </p>
          <button
            type="button"
            onClick={() => onEnquire(car)}
            aria-label={`Check availability of ${car.name}`}
            className="cursor-pointer rounded-full"
          >
            <ArrowBadge className="group-hover:bg-foreground group-hover:text-background" />
          </button>
        </div>

        <Button
          variant="whatsapp"
          size="full"
          className="mt-6 cursor-pointer"
          onClick={() => onEnquire(car)}
        >
          <MessageCircle size={18} aria-hidden="true" />
          Enquire on WhatsApp
        </Button>
        <p className="mt-3 text-center text-sm text-muted-foreground">
          Check availability on WhatsApp.
        </p>
      </div>
    </motion.article>
  );
}
