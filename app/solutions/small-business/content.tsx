import SmallBusinessHero from "./components/SmallBusinessHero";
import FeaturesSection from "./components/FeaturesSection";
import SmallBusinessCTA from "./components/SmallBusinessCTA";

export default function SmallBusinessContent() {
  return (
    <div className="min-h-screen bg-white">
      <SmallBusinessHero />
      <FeaturesSection />
      <SmallBusinessCTA />
    </div>
  );
}

