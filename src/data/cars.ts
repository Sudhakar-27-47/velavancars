import punchImage from "@/assets/tata-punch.webp";
import wagonrImage from "@/assets/wagonr.webp";
import ignisImage from "@/assets/ignis.webp";
import type { Car } from "@/types/car";

export const cars: Car[] = [
  {
    id: "tata-punch",
    name: "Tata Punch",
    category: "Compact SUV",
    price: 2299,
    duration: "24 Hours",
    includedKm: 300,
    extraKmPrice: 10,
    image: punchImage,
    alt: "Tata Punch compact SUV available for self drive rental",
  },
  {
    id: "wagonr",
    name: "Maruti WagonR",
    category: "Hatchback",
    price: 2299,
    duration: "24 Hours",
    includedKm: 300,
    extraKmPrice: 10,
    image: wagonrImage,
    alt: "Maruti WagonR hatchback available for self drive rental",
  },
  {
    id: "ignis",
    name: "Maruti Suzuki Ignis",
    category: "Hatchback",
    price: 1999,
    duration: "24 Hours",
    includedKm: 300,
    extraKmPrice: 10,
    image: ignisImage,
    alt: "Maruti Suzuki Ignis hatchback available for self drive rental",
  },
];

/** Formats rupees for display, e.g. "₹2,299". */
export function formatPrice(price: number) {
  return `₹${price.toLocaleString("en-IN")}`;
}

/** Lowest daily price in the fleet, e.g. "₹1,999". Always present it as a "from" price. */
export const STARTING_PRICE_LABEL = formatPrice(Math.min(...cars.map((car) => car.price)));
