export const BUSINESS = {
  name: "Velavan Self Drive Car Rental",
  shortName: "VELAVAN",
  tagline: "Self Drive Car Rental",
  /** Production origin, no trailing slash. Canonical URLs, Open Graph and JSON-LD derive from it. */
  siteUrl: "https://velavancars.vercel.app",
  location: {
    area: "Tirumangalam",
    city: "Madurai",
    state: "Tamil Nadu",
    label: "Tirumangalam, Madurai",
    postalCode: "625706",
    country: "IN",
  },
  instagram: {
    handle: "@self_drivecarz_tmm58",
    url: "https://www.instagram.com/self_drivecarz_tmm58/",
  },
  /** Change this single value to switch the WhatsApp destination number. */
  whatsapp: {
    /** International format, digits only (91 = India country code). */
    number: "919345256748",
    displayNumber: "93452 56748",
  },
  /** Additional contact number supplied by the owner. */
  altPhone: "8610511766",
  /** Rental price per 24 hours, in rupees. */
  dailyPrice: 2299,
} as const;

/** Daily price formatted for display, e.g. "₹2,299". */
export const DAILY_PRICE_LABEL = `₹${BUSINESS.dailyPrice.toLocaleString("en-IN")}`;
