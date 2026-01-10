import HelpCenterHero from "./components/HelpCenterHero";
import CategoriesGrid from "./components/CategoriesGrid";
import PopularArticles from "./components/PopularArticles";
import ContactSupport from "./components/ContactSupport";

export default function HelpCenterContent() {
  return (
    <div className="min-h-screen bg-white">
      <HelpCenterHero />
      <CategoriesGrid />
      <PopularArticles />
      <ContactSupport />
    </div>
  );
}

