import { STARTING_PRICE_LABEL } from "@/data/cars";
import type { Highlight } from "@/types/common";

export const quickStats = [
  { value: STARTING_PRICE_LABEL, label: "Onwards / 24 Hours" },
  { value: "300 KM", label: "Per Day" },
  { value: "₹10/KM", label: "Extra Distance" },
  { value: "100 KM/H", label: "Speed Limit" },
];

export const rentalHighlights: Highlight[] = [
  { index: "01", value: "24 Hours", description: "Full 24-hour rental period." },
  { index: "02", value: "300 KM", description: "300 KM included per day." },
  { index: "03", value: "₹10/KM", description: "Extra distance charged at ₹10/km." },
  { index: "04", value: "100 KM/H", description: "Maximum permitted speed." },
  { index: "05", value: "₹1,000", description: "Overspeed fine." },
];

export const rentalRules = [
  { title: "Speed Limit", value: "100 KM/H" },
  { title: "Overspeed Fine", value: "₹1,000" },
  { title: "Advance Payment", value: "Non-refundable" },
  { title: "Extra Distance", value: "₹10/KM" },
];

export const requirements = [
  { index: "01", title: "Original Driving License" },
  { index: "02", title: "Aadhaar Card" },
  { index: "03", title: "Bike + RC Book" },
];

export const noBikeSteps = [
  { index: "01", title: "Original Ration Card / Passport" },
  { index: "02", title: "₹10,000 Security Deposit" },
  { index: "03", title: "Vehicle Return" },
  { index: "04", title: "Refundable Security Deposit", note: "if there are no damages" },
];

export const processSteps = [
  { index: "01", title: "Choose", description: "Choose your car." },
  { index: "02", title: "Enquire", description: "Send your rental details through WhatsApp." },
  {
    index: "03",
    title: "Drive",
    description: "Complete the rental process and start your journey.",
  },
];
