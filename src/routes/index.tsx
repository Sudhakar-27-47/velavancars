import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppMotionConfig } from "@/animations/motionConfig";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/hero/Hero";
import { QuickStats } from "@/components/hero/QuickStats";
import { FleetSection } from "@/components/fleet/FleetSection";
import { RentalHighlights } from "@/components/rental/RentalHighlights";
import { PricingSection } from "@/components/pricing/PricingSection";
import { RentalRules } from "@/components/rental/RentalRules";
import { Requirements } from "@/components/rental/Requirements";
import { NoBikeProcedure } from "@/components/rental/NoBikeProcedure";
import { HowItWorks } from "@/components/process/HowItWorks";
import { FAQ } from "@/components/faq/FAQ";
import { InstagramSection } from "@/components/social/InstagramSection";
import { LocationSection } from "@/components/contact/LocationSection";
import { FinalCTA } from "@/components/contact/FinalCTA";
import { FloatingWhatsApp } from "@/components/contact/FloatingWhatsApp";
import { EnquiryModal } from "@/components/contact/EnquiryModal";
import type { Car } from "@/types/car";
import { BUSINESS } from "@/lib/constants";
import { SEO, absoluteUrl, homeJsonLd } from "@/lib/seo";

const CANONICAL = absoluteUrl("/");

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: SEO.title },
      { name: "description", content: SEO.description },
      { name: "keywords", content: SEO.keywords },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "geo.region", content: "IN-TN" },
      { name: "geo.placename", content: BUSINESS.location.label },
      { property: "og:title", content: SEO.title },
      { property: "og:description", content: SEO.description },
      { property: "og:url", content: CANONICAL },
      { property: "og:image", content: SEO.image },
      { property: "og:image:alt", content: SEO.imageAlt },
      { property: "og:image:width", content: "1920" },
      { property: "og:image:height", content: "1088" },
      { name: "twitter:title", content: SEO.title },
      { name: "twitter:description", content: SEO.description },
      { name: "twitter:image", content: SEO.image },
      { name: "twitter:image:alt", content: SEO.imageAlt },
    ],
    links: [{ rel: "canonical", href: CANONICAL }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(homeJsonLd()) }],
  }),
});

function Index() {
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);

  return (
    <AppMotionConfig>
      <Navbar />
      <main>
        <Hero />
        <QuickStats />
        <FleetSection onEnquire={setSelectedCar} />
        <RentalHighlights />
        <PricingSection />
        <RentalRules />
        <Requirements />
        <NoBikeProcedure />
        <HowItWorks />
        <FAQ />
        <InstagramSection />
        <LocationSection />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <EnquiryModal car={selectedCar} onClose={() => setSelectedCar(null)} />
    </AppMotionConfig>
  );
}
