import { motion } from "motion/react";
import { MessageCircle } from "lucide-react";
import { createWhatsAppUrl, GENERAL_ENQUIRY_MESSAGE } from "@/lib/whatsapp";
import { EASE } from "@/animations/transitions";

export function FloatingWhatsApp() {
  const href = createWhatsAppUrl(GENERAL_ENQUIRY_MESSAGE);

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp"
      title="Enquire on WhatsApp"
      initial={{ y: 30, opacity: 0, scale: 0.9 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      transition={{ delay: 1.1, duration: 0.6, ease: EASE }}
      whileHover={{ y: -4, scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-[0_18px_40px_-14px_var(--whatsapp)] transition-shadow duration-300 hover:shadow-[0_22px_48px_-12px_var(--whatsapp)] sm:right-6 sm:bottom-[max(1.5rem,env(safe-area-inset-bottom))] sm:h-16 sm:w-16"
    >
      <MessageCircle size={26} strokeWidth={2.2} aria-hidden="true" />
    </motion.a>
  );
}
