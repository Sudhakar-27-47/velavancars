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

export function App() {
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
