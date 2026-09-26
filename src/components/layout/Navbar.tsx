import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Container } from "@/components/ui/container-x";
import { WhatsAppButton } from "@/components/contact/WhatsAppButton";
import { MobileNav } from "./MobileNav";
import { BrandLogo } from "./BrandLogo";
import { navItems } from "@/data/navigation";
import { BUSINESS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (value) => setScrolled(value > 24));

  return (
    <motion.header
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
        scrolled || open
          ? "border-b border-border bg-background/75 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <Container className="flex h-18 items-center justify-between py-4">
        <a href="#top" aria-label={`${BUSINESS.name} — back to top`} className="flex items-center">
          <BrandLogo className="h-11 sm:h-12" />
          <span className="font-display text-xl font-bold tracking-[0.18em] uppercase m-3">
            {BUSINESS.shortName}
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
        </a>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative font-display text-[0.75rem] font-medium tracking-[0.18em] text-muted-foreground uppercase transition-colors duration-200 after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:text-foreground hover:after:origin-left hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <WhatsAppButton label="WhatsApp" size="sm" />
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="rounded-full border border-border p-2.5 text-foreground md:hidden"
        >
          {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
        </button>
      </Container>

      <MobileNav open={open} onClose={() => setOpen(false)} />
    </motion.header>
  );
}
