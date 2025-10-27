import AboutSection from "@/components/about-section";
import ConsultingSection from "@/components/consulting-section";
import ContactSection from "@/components/contact-section";
import FeatureCardsSection from "@/components/feature-cards-section";
import HeroSection from "@/components/hero-section";
import ManagementSection from "@/components/management-section";
import PricingSection from "@/components/pricing-section";
import SolutionSection from "@/components/solution-section";
import StrategySection from "@/components/strategy-section";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <FeatureCardsSection/>
      <ConsultingSection/>
      <AboutSection />
      <StrategySection />
      <SolutionSection />
      <ManagementSection />
      <PricingSection />
      <ContactSection />
    </main>
  )
}
