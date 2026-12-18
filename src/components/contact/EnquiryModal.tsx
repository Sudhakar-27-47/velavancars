import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { Button } from "@/components/ui/action-button";
import { createWhatsAppUrl, enquiryMessage } from "@/lib/whatsapp";
import type { Car } from "@/types/car";
import type { EnquiryErrors } from "@/types/enquiry";
import { EASE } from "@/animations/transitions";

export function EnquiryModal({ car, onClose }: { car: Car | null; onClose: () => void }) {
  const [name, setName] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const ids = useId();

  useEffect(() => {
    if (!car) return;
    setName("");
    setPickupDate("");
    setPickupTime("");
    setReturnDate("");
    setErrors({});
  }, [car]);

  useEffect(() => {
    if (!car) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [car, onClose]);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!car) return;

    const nextErrors: EnquiryErrors = {};
    if (!name.trim()) nextErrors.name = "Please enter your name.";
    if (!pickupDate) nextErrors.pickupDate = "Please choose a pickup date.";
    if (!pickupTime) nextErrors.pickupTime = "Please choose a pickup time.";
    if (!returnDate) nextErrors.returnDate = "Please choose a return date.";
    if (pickupDate && returnDate && returnDate < pickupDate) {
      nextErrors.returnDate = "Return date cannot be before the pickup date.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const url = createWhatsAppUrl(
      enquiryMessage({ carName: car.name, name: name.trim(), pickupDate, pickupTime, returnDate }),
    );
    window.open(url, "_blank", "noopener,noreferrer");
    onClose();
  }

  const fieldClass =
    "h-12 w-full rounded-xl border border-input bg-background/70 px-4 text-sm text-foreground outline-none transition-colors duration-200 placeholder:text-muted-foreground/70 focus:border-primary/70";

  return (
    <AnimatePresence>
      {car ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EASE }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-background/80 p-4 backdrop-blur-md sm:items-center"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${ids}-title`}
            initial={{ opacity: 0, y: 32, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="surface-panel relative w-full max-w-md p-6 shadow-[var(--shadow-elevate)] sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close enquiry form"
              className="absolute top-4 right-4 rounded-full border border-border p-2 text-muted-foreground transition-colors duration-200 hover:text-foreground"
            >
              <X size={16} aria-hidden="true" />
            </button>

            <p className="eyebrow">Enquire about</p>
            <h3 id={`${ids}-title`} className="display-md mt-2 text-foreground">
              {car.name}
            </h3>
            <p className="mt-3 text-sm text-muted-foreground">
              We'll open WhatsApp with your details so we can confirm availability.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-7 flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <label htmlFor={`${ids}-name`} className="eyebrow text-[0.65rem]">
                  Your Name
                </label>
                <input
                  id={`${ids}-name`}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Enter your name"
                  className={fieldClass}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name ? (
                  <p className="text-xs text-primary">{errors.name}</p>
                ) : null}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor={`${ids}-pickup`} className="eyebrow text-[0.65rem]">
                    Pickup Date
                  </label>
                  <input
                    id={`${ids}-pickup`}
                    type="date"
                    value={pickupDate}
                    onChange={(event) => setPickupDate(event.target.value)}
                    className={fieldClass}
                    aria-invalid={Boolean(errors.pickupDate)}
                  />
                  {errors.pickupDate ? (
                    <p className="text-xs text-primary">{errors.pickupDate}</p>
                  ) : null}
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor={`${ids}-pickup-time`} className="eyebrow text-[0.65rem]">
                    Pickup Time
                  </label>
                  <input
                    id={`${ids}-pickup-time`}
                    type="time"
                    value={pickupTime}
                    onChange={(event) => setPickupTime(event.target.value)}
                    className={fieldClass}
                    aria-invalid={Boolean(errors.pickupTime)}
                  />
                  {errors.pickupTime ? (
                    <p className="text-xs text-primary">{errors.pickupTime}</p>
                  ) : null}
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor={`${ids}-return`} className="eyebrow text-[0.65rem]">
                    Return Date
                  </label>
                  <input
                    id={`${ids}-return`}
                    type="date"
                    value={returnDate}
                    min={pickupDate || undefined}
                    onChange={(event) => setReturnDate(event.target.value)}
                    className={fieldClass}
                    aria-invalid={Boolean(errors.returnDate)}
                  />
                  {errors.returnDate ? (
                    <p className="text-xs text-primary">{errors.returnDate}</p>
                  ) : null}
                </div>
              </div>

              <Button type="submit" variant="whatsapp" size="full">
                Continue to WhatsApp
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                Nothing is stored. This only opens a pre-filled WhatsApp message.
              </p>
            </form>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
