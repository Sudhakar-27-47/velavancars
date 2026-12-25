import { useState } from "react";
import { AppMotionConfig } from "@/animations/motionConfig";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { AboutSection } from "@/components/about/AboutSection";
import { Hero } from "@/components/hero/Hero";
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
import { FloatingInstagram } from "@/components/contact/FloatingInstagram";
import { FloatingWhatsApp } from "@/components/contact/FloatingWhatsApp";
import { EnquiryModal } from "@/components/contact/EnquiryModal";
import type { Car } from "@/types/car";

export function App() {
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);

  return (
    <AppMotionConfig>
      <SmoothScroll />
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <RentalHighlights />
        <FleetSection onEnquire={setSelectedCar} />
        <HowItWorks />
        <PricingSection />
        <RentalRules />
        <Requirements />
        <NoBikeProcedure />
        <FAQ />
        <InstagramSection />
        <FinalCTA />
        <LocationSection />
      </main>
      <Footer />
      <FloatingInstagram />
      <FloatingWhatsApp />
      <EnquiryModal car={selectedCar} onClose={() => setSelectedCar(null)} />
    </AppMotionConfig>
  );
}
