import BlogHero from "./components/BlogHero";
import CategoriesFilter from "./components/CategoriesFilter";
import FeaturedPost from "./components/FeaturedPost";
import RecentPosts from "./components/RecentPosts";
import NewsletterSection from "./components/NewsletterSection";

export default function BlogContent() {
  return (
    <div className="min-h-screen bg-white">
      <BlogHero />
      <CategoriesFilter />
      <FeaturedPost />
      <RecentPosts />
      <NewsletterSection />
    </div>
  );
}

