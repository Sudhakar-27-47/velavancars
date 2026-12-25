import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { useEffect, useId, useRef } from "react";
import { Button } from "@/components/ui/action-button";
import { Eyebrow } from "@/components/ui/decor";
import { useEnquiryForm, type EnquiryField } from "@/hooks/useEnquiryForm";
import { cn } from "@/lib/utils";
import type { Car } from "@/types/car";
import { EASE } from "@/animations/transitions";

const fields: { name: EnquiryField; label: string; type: string; wide?: boolean }[] = [
  { name: "name", label: "Your Name", type: "text", wide: true },
  { name: "pickupDate", label: "Pickup Date", type: "date" },
  { name: "pickupTime", label: "Pickup Time", type: "time" },
  { name: "returnDate", label: "Return Date", type: "date", wide: true },
];

export function EnquiryModal({ car, onClose }: { car: Car | null; onClose: () => void }) {
  return (
    <AnimatePresence>
      {car ? <EnquiryDialog key={car.id} car={car} onClose={onClose} /> : null}
    </AnimatePresence>
  );
}

/** Mounted once per opening, so the form always starts empty. */
function EnquiryDialog({ car, onClose }: { car: Car; onClose: () => void }) {
  const { values, errors, today, setField, submit } = useEnquiryForm();
  const dialogRef = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    const opener = document.activeElement;
    dialogRef.current?.querySelector("input")?.focus({ preventScroll: true });
    return () => {
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>("button, input");
      const first = focusable?.[0];
      const last = focusable?.[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const invalid = submit(car.name);
    if (invalid) document.getElementById(`${id}-${invalid}`)?.focus();
    else onClose();
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: EASE }}
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/70 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:items-center"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${id}-title`}
        data-lenis-prevent
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.35, ease: EASE }}
        className="surface-panel relative max-h-[calc(100svh-1.5rem)] w-full max-w-lg overflow-y-auto overscroll-contain p-6 shadow-[var(--shadow-elevate)] sm:p-9"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close enquiry form"
          className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors duration-300 hover:bg-foreground"
        >
          <X size={20} aria-hidden="true" />
        </button>

        <Eyebrow>Enquire about</Eyebrow>
        <h2 id={`${id}-title`} className="display-md mt-2 pr-14">
          {car.name}
        </h2>
        <p className="mt-2 text-base text-muted-foreground">
          We'll open WhatsApp with your details so we can confirm availability.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
          {fields.map(({ name, label, type, wide }) => {
            const error = errors[name];
            const min =
              name === "pickupDate"
                ? today
                : name === "returnDate"
                  ? values.pickupDate || today
                  : undefined;
            return (
              <div
                key={name}
                className={cn("flex min-w-0 flex-col gap-2", wide && "sm:col-span-2")}
              >
                <label htmlFor={`${id}-${name}`} className="font-display font-semibold">
                  {label}
                </label>
                <input
                  id={`${id}-${name}`}
                  type={type}
                  value={values[name]}
                  min={min}
                  placeholder={name === "name" ? "Enter your name" : undefined}
                  autoComplete={name === "name" ? "name" : "off"}
                  onChange={(event) => setField(name, event.target.value)}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? `${id}-${name}-error` : undefined}
                  className="h-13 w-full min-w-0 rounded-full border border-input bg-background px-5 text-base transition-colors duration-200 placeholder:text-muted-foreground focus:border-primary"
                />
                {error ? (
                  <p id={`${id}-${name}-error`} className="text-sm text-destructive">
                    {error}
                  </p>
                ) : null}
              </div>
            );
          })}

          <Button type="submit" variant="whatsapp" size="full" className="sm:col-span-2">
            Continue to WhatsApp
          </Button>
          <p className="text-center text-sm text-muted-foreground sm:col-span-2">
            Nothing is stored. This only opens a pre-filled WhatsApp message.
          </p>
        </form>
      </motion.div>
    </motion.div>
  );
}
