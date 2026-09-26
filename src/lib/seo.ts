import { BUSINESS } from "@/lib/constants";
import { cars } from "@/data/cars";
import { faqs } from "@/data/faq";

export const SEO = {
  title: `${BUSINESS.name} | Self Drive Cars in ${BUSINESS.location.label}`,
  description: `Self drive car rental in ${BUSINESS.location.label}. Rent a Tata Punch or Maruti WagonR at ₹2,000 per 24 hours with 300 KM per day included. Book on WhatsApp.`,
  keywords: [
    "self drive car rental Madurai",
    "self drive cars Tirumangalam",
    "car rental Tirumangalam",
    "rent a car Madurai",
    "Tata Punch rental Madurai",
    "Maruti WagonR rental Madurai",
    "Velavan self drive",
  ].join(", "),
  image: `${BUSINESS.siteUrl}/og-image.jpg`,
  imageAlt: `${BUSINESS.name} in ${BUSINESS.location.label}`,
} as const;

export function absoluteUrl(path = "/") {
  return new URL(path, BUSINESS.siteUrl).toString();
}

const businessId = `${BUSINESS.siteUrl}/#business`;

/** Structured data for the home page: the rental business, its cars as offers, and the FAQ. */
export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AutoRental",
        "@id": businessId,
        name: BUSINESS.name,
        url: absoluteUrl("/"),
        image: SEO.image,
        logo: absoluteUrl("/icon-512.png"),
        description: SEO.description,
        telephone: `+${BUSINESS.whatsapp.number}`,
        priceRange: "₹₹",
        currenciesAccepted: "INR",
        areaServed: [BUSINESS.location.area, BUSINESS.location.city],
        address: {
          "@type": "PostalAddress",
          addressLocality: BUSINESS.location.area,
          addressRegion: BUSINESS.location.state,
          postalCode: BUSINESS.location.postalCode,
          addressCountry: BUSINESS.location.country,
        },
        sameAs: [BUSINESS.instagram.url],
        makesOffer: cars.map((car) => ({
          "@type": "Offer",
          name: `${car.name} self drive rental`,
          price: car.price,
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: car.price,
            priceCurrency: "INR",
            unitCode: "DAY",
          },
          itemOffered: {
            "@type": "Car",
            name: car.name,
            bodyType: car.category,
            image: absoluteUrl(car.image),
          },
        })),
      },
      {
        "@type": "WebSite",
        "@id": `${BUSINESS.siteUrl}/#website`,
        url: absoluteUrl("/"),
        name: BUSINESS.name,
        inLanguage: "en-IN",
        publisher: { "@id": businessId },
      },
      {
        "@type": "FAQPage",
        "@id": `${BUSINESS.siteUrl}/#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };
}
