import { cars, formatPrice } from "@/data/cars";
import type { FaqItemData } from "@/types/common";

export const faqs: FaqItemData[] = [
  {
    question: "What is the rental price?",
    answer: `For 24 hours: ${cars.map((car) => `${car.name} ${formatPrice(car.price)}`).join(", ")}.`,
  },
  { question: "How long is the rental period?", answer: "The rental period is 24 hours." },
  { question: "How many kilometres are included?", answer: "300 KM per day are included." },
  {
    question: "What is the extra kilometre charge?",
    answer: "Extra distance is charged at ₹10 per KM.",
  },
  { question: "What is the speed limit?", answer: "The speed limit is 100 KM/H." },
  {
    question: "What happens if I exceed the speed limit?",
    answer: "An overspeed fine of ₹1,000 applies.",
  },
  {
    question: "Is the advance payment refundable?",
    answer: "No. The advance payment is non-refundable.",
  },
  {
    question: "What documents are required?",
    answer: "Original Driving License, Aadhaar Card, and a bike with RC book.",
  },
  {
    question: "I don't have a bike. Can I still rent?",
    answer:
      "Yes. You can provide an original Ration Card or Passport along with a ₹10,000 security deposit.",
  },
  {
    question: "Is the security deposit refundable?",
    answer:
      "Yes. The ₹10,000 security deposit is refundable after vehicle return if there are no damages.",
  },
];
