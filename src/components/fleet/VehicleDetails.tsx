import { CalendarClock, MapPinned, Route } from "lucide-react";
import type { Car } from "@/types/car";

export function VehicleDetails({ car }: { car: Car }) {
  const specs = [
    { icon: MapPinned, label: "Included per day", value: `${car.includedKm} KM` },
    { icon: Route, label: "Extra distance", value: `₹${car.extraKmPrice} / KM` },
    { icon: CalendarClock, label: "Rental period", value: car.duration },
  ];

  return (
    <dl className="my-5 flex flex-col gap-3">
      {specs.map(({ icon: Icon, label, value }) => (
        <div key={label} className="flex items-center justify-between gap-4">
          <dt className="flex items-center gap-3 text-muted-foreground">
            <Icon size={19} strokeWidth={1.7} className="text-accent-ink" aria-hidden="true" />
            {label}
          </dt>
          <dd className="font-semibold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
