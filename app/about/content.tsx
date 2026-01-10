import AboutHero from "./components/AboutHero";
import StorySection from "./components/StorySection";
import ValuesSection from "./components/ValuesSection";
import TeamSection from "./components/TeamSection";
import AboutCTA from "./components/AboutCTA";

export default function AboutContent() {
  return (
    <div className="min-h-screen bg-white">
      <AboutHero />
      <StorySection />
      <ValuesSection />
      <TeamSection />
      <AboutCTA />
    </div>
  );
}

