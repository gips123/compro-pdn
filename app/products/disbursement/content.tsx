import DisbursementHero from "./components/DisbursementHero";
import FeaturesSection from "./components/FeaturesSection";
import UseCasesSection from "./components/UseCasesSection";
import BenefitsSection from "./components/BenefitsSection";
import DisbursementCTA from "./components/DisbursementCTA";

export default function DisbursementContent() {
  return (
    <div className="min-h-screen bg-white">
      <DisbursementHero />
      <FeaturesSection />
      <UseCasesSection />
      <BenefitsSection />
      <DisbursementCTA />
    </div>
  );
}

