import { MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/action-button";
import { createWhatsAppUrl, GENERAL_ENQUIRY_MESSAGE } from "@/lib/whatsapp";

export function WhatsAppButton({
  label = "WhatsApp Enquiry",
  message = GENERAL_ENQUIRY_MESSAGE,
  size = "md",
  variant = "whatsapp",
  className,
}: {
  label?: string;
  message?: string;
  size?: "sm" | "md" | "lg" | "full";
  variant?: "whatsapp" | "outline" | "primary";
  className?: string;
}) {
  return (
    <ButtonLink
      href={createWhatsAppUrl(message)}
      external
      variant={variant}
      size={size}
      className={className}
      aria-label={`${label} on WhatsApp`}
    >
      <MessageCircle size={17} aria-hidden="true" />
      {label}
    </ButtonLink>
  );
}
