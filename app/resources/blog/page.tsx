import { Metadata } from "next";
import BlogContent from "./content";

export const metadata: Metadata = {
  title: "Blog - Latest News & Updates",
  description: "Stay updated with the latest news, product updates, and insights from PDN.",
};

export default function BlogPage() {
  return <BlogContent />;
}
