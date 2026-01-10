import PricingHero from "./components/PricingHero";
import PricingCards from "./components/PricingCards";
import ComparisonTable from "./components/ComparisonTable";
import FAQSection from "./components/FAQSection";
import PricingCTA from "./components/PricingCTA";

export default function PricingContent() {
  return (
    <div className="min-h-screen bg-white">
      <PricingHero />
      <PricingCards />
      <ComparisonTable />
      <FAQSection />
      <PricingCTA />
    </div>
  );
}

