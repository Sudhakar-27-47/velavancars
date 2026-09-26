import { Container } from "@/components/ui/container-x";
import { BUSINESS } from "@/lib/constants";
import { navItems } from "@/data/navigation";
import { createWhatsAppUrl, GENERAL_ENQUIRY_MESSAGE } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="theme-dark border-t border-border bg-background pt-16 pb-24 text-foreground md:pb-16">
      <Container className="flex flex-col gap-12">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <p className="font-display text-3xl font-bold tracking-[0.16em] uppercase">
              {BUSINESS.shortName}
            </p>
            <p className="eyebrow mt-3">{BUSINESS.tagline}</p>
            <p className="mt-4 text-sm text-muted-foreground">{BUSINESS.location.label}</p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-14 gap-y-3 sm:grid-cols-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
            <a
              href={BUSINESS.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
            >
              Instagram
            </a>
            <a
              href={createWhatsAppUrl(GENERAL_ENQUIRY_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
            >
              WhatsApp
            </a>
          </nav>
        </div>

        <p className="border-t border-border pt-7 text-xs text-muted-foreground">
          © 2026 {BUSINESS.name}
        </p>
      </Container>
    </footer>
  );
}
