import EnterpriseHero from "./components/EnterpriseHero";
import FeaturesSection from "./components/FeaturesSection";
import EnterpriseCTA from "./components/EnterpriseCTA";

export default function EnterpriseContent() {
  return (
    <div className="min-h-screen bg-white">
      <EnterpriseHero />
      <FeaturesSection />
      <EnterpriseCTA />
    </div>
  );
}

