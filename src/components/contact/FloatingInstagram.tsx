import { motion } from "motion/react";
import { Instagram } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { EASE } from "@/animations/transitions";

/** Follow button stacked directly above FloatingWhatsApp; offsets match that button's size. */
export function FloatingInstagram() {
  const label = `Follow ${BUSINESS.instagram.handle} on Instagram`;

  return (
    <motion.a
      href={BUSINESS.instagram.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      initial={{ y: 30, opacity: 0, scale: 0.9 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      transition={{ delay: 1.25, duration: 0.6, ease: EASE }}
      whileHover={{ y: -4, scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      className="fixed right-4 bottom-[calc(max(1rem,env(safe-area-inset-bottom))+4.25rem)] z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[image:var(--gradient-instagram)] text-white shadow-elevate sm:right-6 sm:bottom-[calc(max(1.5rem,env(safe-area-inset-bottom))+4.75rem)] sm:h-16 sm:w-16"
    >
      <Instagram size={26} strokeWidth={2.2} aria-hidden="true" />
    </motion.a>
  );
}
