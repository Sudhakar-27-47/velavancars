import { motion } from "motion/react";

export function VehicleImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative aspect-[16/11] overflow-hidden rounded-t-2xl">
      <motion.img
        src={src}
        alt={alt}
        width={1600}
        height={1104}
        loading="lazy"
        decoding="async"
        variants={{ rest: { scale: 1 }, hover: { scale: 1.03 } }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="h-full w-full object-cover"
      />
      <motion.div
        variants={{ rest: { opacity: 0.55 }, hover: { opacity: 0.25 } }}
        transition={{ duration: 0.4 }}
        className="absolute inset-0 bg-gradient-to-t from-foreground/10 to-transparent"
        aria-hidden="true"
      />
    </div>
  );
}
