import { useCallback, useEffect, useState } from "react";
import { createWhatsAppUrl, enquiryMessage } from "@/lib/whatsapp";
import type { EnquiryDetails, EnquiryErrors } from "@/types/enquiry";

export type EnquiryValues = Omit<EnquiryDetails, "carName">;
export type EnquiryField = keyof EnquiryValues;

const EMPTY: EnquiryValues = { name: "", pickupDate: "", pickupTime: "", returnDate: "" };

function validate({ name, pickupDate, pickupTime, returnDate }: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (!name.trim()) errors.name = "Please enter your name.";
  if (!pickupDate) errors.pickupDate = "Please choose a pickup date.";
  if (!pickupTime) errors.pickupTime = "Please choose a pickup time.";
  if (!returnDate) errors.returnDate = "Please choose a return date.";
  if (pickupDate && returnDate && returnDate < pickupDate) {
    errors.returnDate = "Return date cannot be before the pickup date.";
  }
  return errors;
}

function localToday() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${String(now.getDate()).padStart(2, "0")}`;
}

/** Enquiry state shared by the hero booking bar and the car modal. Nothing is stored or sent
 *  anywhere except the pre-filled WhatsApp message the visitor chooses to send. */
export function useEnquiryForm() {
  const [values, setValues] = useState<EnquiryValues>(EMPTY);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  // Set after mount: the page is prerendered, so a build-time date would break hydration.
  const [today, setToday] = useState<string>();

  useEffect(() => setToday(localToday()), []);

  const setField = useCallback((field: EnquiryField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }, []);

  const reset = useCallback(() => {
    setValues(EMPTY);
    setErrors({});
  }, []);

  /** Validates and opens WhatsApp. Returns the first invalid field, or null when sent. */
  function submit(carName: string): EnquiryField | null {
    const nextErrors = validate(values);
    setErrors(nextErrors);
    const firstInvalid = (Object.keys(nextErrors) as EnquiryField[])[0];
    if (firstInvalid) return firstInvalid;

    const url = createWhatsAppUrl(enquiryMessage({ ...values, carName, name: values.name.trim() }));
    window.open(url, "_blank", "noopener,noreferrer");
    return null;
  }

  return { values, errors, today, setField, reset, submit };
}
