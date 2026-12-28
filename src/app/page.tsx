import CosmicBackground from "@/components/CosmicBackground";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ConcernStrip from "@/components/ConcernStrip";
import VedicBannerSection from "@/components/VedicBannerSection";
import CoreServicesSection from "@/components/CoreServicesSection";
import HomepageSpotlights from "@/components/HomepageSpotlights";
import NavgrahaOrbit from "@/components/NavgrahaOrbit";
import NavgrahaCardsSection from "@/components/NavgrahaCardsSection";
import WhyAstroVedaSection from "@/components/WhyAstroVedaSection";
import ZodiacSection from "@/components/ZodiacSection";
import ServicesAndKnowledge, {
  AdSlotPlaceholder,
} from "@/components/ServicesAndKnowledge";
import HomepageFaqSection from "@/components/HomepageFaqSection";
import CosmicCtaSection from "@/components/CosmicCtaSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <CosmicBackground />
      <Navbar />

      <main>
        <HeroSection />
        <ConcernStrip />
        <VedicBannerSection />
        <AdSlotPlaceholder slotName="homepage-banner" enabled={false} />
        <CoreServicesSection />
        <HomepageSpotlights />
        <NavgrahaOrbit />
        <NavgrahaCardsSection />
        <WhyAstroVedaSection />
        <ZodiacSection />
        <ServicesAndKnowledge />
        <HomepageFaqSection />
        <CosmicCtaSection />
      </main>

      <Footer />
    </div>
  );
}
