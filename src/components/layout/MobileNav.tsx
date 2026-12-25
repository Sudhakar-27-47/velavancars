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
          onKeyDown={(event) => {
            if (event.key === "Escape") onClose();
          }}
          className="absolute inset-x-0 top-full max-h-[calc(100svh-5rem)] overflow-y-auto overscroll-contain rounded-b-[1.875rem] border-t border-border bg-background shadow-[var(--shadow-elevate)] xl:hidden"
        >
          <nav className="flex flex-col px-5 pt-2 pb-7 sm:px-8" aria-label="Mobile">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="border-b border-border py-3.5 font-display text-lg font-semibold transition-colors hover:text-accent-ink"
              >
                {item.label}
              </a>
            ))}
            <WhatsAppButton size="full" label="WhatsApp" className="mt-6" />
          </nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
