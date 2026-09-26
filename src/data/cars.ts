import punchImage from "@/assets/tata-punch.webp";
import wagonrImage from "@/assets/wagonr.webp";
import type { Car } from "@/types/car";

export const cars: Car[] = [
  {
    id: "tata-punch",
    name: "Tata Punch",
    category: "Compact SUV",
    price: 2000,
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
    price: 2000,
    duration: "24 Hours",
    includedKm: 300,
    extraKmPrice: 10,
    image: wagonrImage,
    alt: "Maruti WagonR hatchback available for self drive rental",
  },
];
