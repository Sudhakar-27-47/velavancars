import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Container } from "@/components/ui/container-x";
import { SplitLink } from "@/components/ui/action-button";
import { MobileNav } from "./MobileNav";
import { BrandLogo } from "./BrandLogo";
import { navItems } from "@/data/navigation";
import { BUSINESS } from "@/lib/constants";
import { createWhatsAppUrl, GENERAL_ENQUIRY_MESSAGE } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  useMotionValueEvent(scrollY, "change", (value) => setScrolled(value > 24));

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 bg-background transition-shadow duration-300",
        (scrolled || open) && "shadow-[0_10px_30px_-18px_rgb(4_4_1/0.35)]",
      )}
    >
      <Container className="flex h-20 items-center justify-between gap-6 lg:h-24">
        <a href="#top" aria-label={`${BUSINESS.name}, back to top`} className="shrink-0">
          <BrandLogo className="h-14 lg:h-18" />
        </a>

        <nav className="hidden items-center xl:flex" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-4 py-3.5 font-semibold text-foreground transition-colors duration-200 hover:text-accent-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <SplitLink
          href={createWhatsAppUrl(GENERAL_ENQUIRY_MESSAGE)}
          external
          className="hidden xl:inline-flex"
        >
          Book on WhatsApp
        </SplitLink>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls={open ? "mobile-menu" : undefined}
          className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground xl:hidden"
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </Container>

      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-primary"
      />

      <MobileNav open={open} onClose={() => setOpen(false)} />
    </header>
  );
}
