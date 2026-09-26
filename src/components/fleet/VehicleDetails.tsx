import type { Car } from "@/types/car";

export function VehicleDetails({ car }: { car: Car }) {
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border">
      <div className="bg-surface-2/70 px-4 py-3.5">
        <dt className="eyebrow text-[0.6rem]">Included</dt>
        <dd className="mt-1 font-display text-base font-semibold">{car.includedKm} KM</dd>
      </div>
      <div className="bg-surface-2/70 px-4 py-3.5">
        <dt className="eyebrow text-[0.6rem]">Extra KM</dt>
        <dd className="mt-1 font-display text-base font-semibold">₹{car.extraKmPrice} / KM</dd>
      </div>
    </dl>
  );
}
