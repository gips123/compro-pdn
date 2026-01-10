import EcommerceHero from "./components/EcommerceHero";
import FeaturesSection from "./components/FeaturesSection";
import PlatformsSection from "./components/PlatformsSection";
import EcommerceCTA from "./components/EcommerceCTA";

export default function EcommerceContent() {
  return (
    <div className="min-h-screen bg-white">
      <EcommerceHero />
      <FeaturesSection />
      <PlatformsSection />
      <EcommerceCTA />
    </div>
  );
}

