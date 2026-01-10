import PaymentGatewayHero from "./components/PaymentGatewayHero";
import FeaturesSection from "./components/FeaturesSection";
import PaymentMethodsGrid from "./components/PaymentMethodsGrid";
import BenefitsSection from "./components/BenefitsSection";
import PaymentGatewayCTA from "./components/PaymentGatewayCTA";

export default function PaymentGatewayContent() {
  return (
    <div className="min-h-screen bg-white">
      <PaymentGatewayHero />
      <FeaturesSection />
      <PaymentMethodsGrid />
      <BenefitsSection />
      <PaymentGatewayCTA />
    </div>
  );
}

