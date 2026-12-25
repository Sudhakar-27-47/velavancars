import { Camera } from "lucide-react";

export function VehicleImage({
  src,
  alt,
  name,
}: {
  src: string | undefined;
  alt: string;
  name: string;
}) {
  if (!src) {
    return (
      <div className="theme-dark grid-lines flex aspect-[16/11] flex-col items-center justify-center gap-3 rounded-[1.375rem] bg-background p-6 text-center text-foreground">
        <Camera size={32} strokeWidth={1.6} className="text-accent-ink" aria-hidden="true" />
        <p className="font-display text-xl font-semibold">{name}</p>
        <p className="text-sm text-muted-foreground">Photo coming soon</p>
      </div>
    );
  }

  return (
    <div className="aspect-[16/11] overflow-hidden rounded-[1.375rem] bg-surface-2">
      <img
        src={src}
        alt={alt}
        width={1600}
        height={1104}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
    </div>
  );
}
