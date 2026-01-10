import CareersHero from "./components/CareersHero";
import CompanyValues from "./components/CompanyValues";
import BenefitsSection from "./components/BenefitsSection";
import OpenPositions from "./components/OpenPositions";
import CareersCTA from "./components/CareersCTA";

export default function CareersContent() {
  return (
    <div className="min-h-screen bg-white">
      <CareersHero />
      <CompanyValues />
      <BenefitsSection />
      <OpenPositions />
      <CareersCTA />
    </div>
  );
}

