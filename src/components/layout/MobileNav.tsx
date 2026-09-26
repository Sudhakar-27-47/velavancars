import { AnimatePresence, motion } from "motion/react";
import { navItems } from "@/data/navigation";
import { WhatsAppButton } from "@/components/contact/WhatsAppButton";
import { EASE } from "@/animations/transitions";

export function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          id="mobile-menu"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3, ease: EASE }}
          className="border-t border-border bg-background/95 backdrop-blur-xl md:hidden"
        >
          <nav className="flex flex-col gap-1 px-5 py-6" aria-label="Mobile">
            {navItems.map((item, index) => (
              <motion.a
                key={item.href}
                href={item.href}
                onClick={onClose}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.06 * index, duration: 0.35, ease: EASE }}
                className="border-b border-border/60 py-4 font-display text-lg font-semibold tracking-tight uppercase"
              >
                {item.label}
              </motion.a>
            ))}
            <div className="pt-5">
              <WhatsAppButton size="full" label="WhatsApp" />
            </div>
          </nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
