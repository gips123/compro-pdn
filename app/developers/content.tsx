import DevelopersHero from "./components/DevelopersHero";
import ResourcesGrid from "./components/ResourcesGrid";
import SDKsSection from "./components/SDKsSection";
import APIStatusSection from "./components/APIStatusSection";
import DevelopersCTA from "./components/DevelopersCTA";

export default function DevelopersContent() {
  return (
    <div className="min-h-screen bg-white">
      <DevelopersHero />
      <ResourcesGrid />
      <SDKsSection />
      <APIStatusSection />
      <DevelopersCTA />
    </div>
  );
}

