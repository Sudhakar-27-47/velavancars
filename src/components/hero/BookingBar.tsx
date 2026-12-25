import { useId, useState } from "react";
import { Button } from "@/components/ui/action-button";
import { cars } from "@/data/cars";
import { useEnquiryForm, type EnquiryField } from "@/hooks/useEnquiryForm";
import { cn } from "@/lib/utils";

const fields: { name: EnquiryField; label: string; type: string; placeholder?: string }[] = [
  { name: "name", label: "Full Name", type: "text", placeholder: "Enter your name" },
  { name: "pickupDate", label: "Pickup Date", type: "date" },
  { name: "pickupTime", label: "Pickup Time", type: "time" },
  { name: "returnDate", label: "Return Date", type: "date" },
];

const cellClass =
  "flex min-w-0 flex-col gap-1 border-b border-border pb-4 sm:pb-4 xl:border-r xl:border-b-0 xl:pr-4 xl:pb-0";
const labelClass = "font-display text-base font-semibold text-foreground";
const controlClass =
  "h-8 w-full min-w-0 rounded-md bg-transparent text-base text-muted-foreground placeholder:text-muted-foreground xl:text-[0.9375rem]";

export function BookingBar({ className }: { className?: string }) {
  const { values, errors, today, setField, submit } = useEnquiryForm();
  const [carName, setCarName] = useState(cars[0]?.name ?? "");
  const id = useId();

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const invalid = submit(carName);
    if (invalid) document.getElementById(`${id}-${invalid}`)?.focus();
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby={`${id}-title`}
      className={cn(
        "theme-light grid gap-4 rounded-[1.875rem] border border-border bg-background p-6 text-left text-foreground sm:grid-cols-2 sm:gap-x-6 xl:grid-cols-[1.05fr_1fr_1.05fr_1.05fr_0.9fr_1.05fr_auto] xl:items-start xl:gap-4 xl:px-7",
        className,
      )}
    >
      <h2
        id={`${id}-title`}
        className="font-display text-xl leading-tight font-semibold sm:col-span-2 xl:col-span-1 xl:self-center"
      >
        Need a self drive car?
      </h2>

      <div className={cellClass}>
        <label htmlFor={`${id}-car`} className={labelClass}>
          Car
        </label>
        <select
          id={`${id}-car`}
          value={carName}
          onChange={(event) => setCarName(event.target.value)}
          className={controlClass}
        >
          {cars.map((car) => (
            <option key={car.id} value={car.name}>
              {car.name}
            </option>
          ))}
        </select>
      </div>

      {fields.map(({ name, label, type, placeholder }) => {
        const error = errors[name];
        const min =
          name === "pickupDate"
            ? today
            : name === "returnDate"
              ? values.pickupDate || today
              : undefined;
        return (
          <div key={name} className={cellClass}>
            <label htmlFor={`${id}-${name}`} className={labelClass}>
              {label}
            </label>
            <input
              id={`${id}-${name}`}
              type={type}
              value={values[name]}
              min={min}
              placeholder={placeholder}
              autoComplete={name === "name" ? "name" : "off"}
              onChange={(event) => setField(name, event.target.value)}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? `${id}-${name}-error` : undefined}
              className={controlClass}
            />
            {error ? (
              <p id={`${id}-${name}-error`} className="text-sm leading-snug text-destructive">
                {error}
              </p>
            ) : null}
          </div>
        );
      })}

      <Button
        type="submit"
        aria-label="Send enquiry on WhatsApp"
        className="mt-1 w-full sm:col-span-2 xl:col-span-1 xl:mt-0 xl:w-auto xl:self-center"
      >
        Send
      </Button>
    </form>
  );
}
