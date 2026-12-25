import { BUSINESS } from "./constants";
import type { EnquiryDetails } from "@/types/enquiry";

/** Builds a wa.me URL with a URL-encoded message for the configured number. */
export function createWhatsAppUrl(message: string, number: string = BUSINESS.whatsapp.number) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const GENERAL_ENQUIRY_MESSAGE = `Hello ${BUSINESS.name} 👋

I would like to enquire about a self drive rental car.

Please share availability and booking details.`;

export function carEnquiryMessage(carName: string) {
  return `Hello ${BUSINESS.name} 👋

I would like to enquire about a rental car.

Car: ${carName}

Please share availability and booking details.`;
}

export function formatDate(value: string) {
  if (!value) return "";
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

/** Formats an "HH:MM" time value as e.g. "10:30 am". */
export function formatTime(value: string) {
  const match = /^(\d{2}):(\d{2})$/.exec(value);
  if (!match) return value;
  const hours = Number(match[1]);
  const period = hours >= 12 ? "pm" : "am";
  return `${hours % 12 || 12}:${match[2]} ${period}`;
}

export function enquiryMessage({
  carName,
  name,
  pickupDate,
  pickupTime,
  returnDate,
}: EnquiryDetails) {
  return `Hello ${BUSINESS.name} 👋

I would like to enquire about a rental car.

Car: ${carName}
Name: ${name}
Pickup Date: ${formatDate(pickupDate)}
Pickup Time: ${formatTime(pickupTime)}
Return Date: ${formatDate(returnDate)}

Please share availability and booking details.`;
}
