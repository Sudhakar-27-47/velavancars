import { Instagram, MapPin, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/container-x";
import { Asterisk, Panel, Sparkle } from "@/components/ui/decor";
import { BrandLogo } from "./BrandLogo";
import { BUSINESS } from "@/lib/constants";
import { navItems } from "@/data/navigation";
import { createWhatsAppUrl, GENERAL_ENQUIRY_MESSAGE } from "@/lib/whatsapp";

const linkClass = "transition-colors duration-200 hover:text-accent-ink";
const socialClass =
  "flex h-11 w-11 items-center justify-center rounded-full border border-white/70 transition-colors duration-300 hover:border-primary hover:bg-primary";

export function Footer() {
  const whatsappUrl = createWhatsAppUrl(GENERAL_ENQUIRY_MESSAGE);

  return (
    <footer className="pb-[max(6rem,calc(env(safe-area-inset-bottom)+5.5rem))] sm:pb-12">
      <Panel tone="dark" className="pt-14 pb-6 sm:pt-16 sm:pb-6 lg:pt-16 lg:pb-6">
        <Asterisk className="absolute top-1/2 left-1/3 hidden lg:block -z-10 h-10 w-10 text-white/10" />
        <Sparkle className="absolute top-12 right-1/3 hidden lg:block -z-10 h-12 w-12 text-white/10" />
        <Container>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
            <div className="max-w-xs">
              <BrandLogo tone="dark" className="h-28" loading="lazy" />
              <p className="mt-5">
                {BUSINESS.tagline} in {BUSINESS.location.label}.
              </p>
            </div>

            <nav aria-label="Footer">
              <h2 className="text-xl font-semibold">Quick Links</h2>
              <ul className="mt-5 flex flex-col gap-2.5">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className={linkClass}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="text-xl font-semibold">Get in Touch</h2>
              <ul className="mt-5 flex flex-col gap-4">
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${linkClass} flex items-center gap-3`}
                  >
                    <MessageCircle size={18} className="text-accent-ink" aria-hidden="true" />
                    WhatsApp {BUSINESS.whatsapp.displayNumber}
                  </a>
                </li>
                <li>
                  <a
                    href={BUSINESS.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${linkClass} flex items-center gap-3`}
                  >
                    <Instagram size={18} className="text-accent-ink" aria-hidden="true" />
                    {BUSINESS.instagram.handle}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin size={18} className="text-accent-ink" aria-hidden="true" />
                  {BUSINESS.location.label}
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col-reverse items-center justify-between gap-5 border-t border-border pt-6 text-center sm:flex-row sm:text-left">
            <p>© 2026 {BUSINESS.name}</p>
            <div className="flex gap-3">
              <a
                href={BUSINESS.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className={socialClass}
              >
                <Instagram size={18} aria-hidden="true" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className={socialClass}
              >
                <MessageCircle size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </Container>
      </Panel>
    </footer>
  );
}
