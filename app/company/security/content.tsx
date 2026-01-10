import SecurityHero from "./components/SecurityHero";
import SecurityFeatures from "./components/SecurityFeatures";
import CertificationsGrid from "./components/CertificationsGrid";
import SecurityPractices from "./components/SecurityPractices";
import SecurityCTA from "./components/SecurityCTA";

export default function SecurityContent() {
  return (
    <div className="min-h-screen bg-white">
      <SecurityHero />
      <SecurityFeatures />
      <CertificationsGrid />
      <SecurityPractices />
      <SecurityCTA />
    </div>
  );
}

