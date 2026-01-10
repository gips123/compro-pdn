import { Calendar, User, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function FeaturedPost() {
  const featuredPost = {
    title: "Introducing New Payment Features for E-Commerce",
    excerpt: "We're excited to announce new features that make accepting payments even easier for online stores. Learn about one-click checkout, saved cards, and more.",
    date: "January 8, 2026",
    author: "Product Team",
    category: "Product Updates",
    image: "/bg-14.png",
    readTime: "5 min read"
  };

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl overflow-hidden border border-gray-200">
          <div className="grid md:grid-cols-2 gap-8 p-8">
            <div className="flex flex-col justify-center">
              <span className="inline-block bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold mb-4 w-fit">
                Featured Post
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {featuredPost.title}
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                {featuredPost.excerpt}
              </p>
              <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {featuredPost.date}
                </div>
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  {featuredPost.author}
                </div>
                <span>{featuredPost.readTime}</span>
              </div>
              <Link href="#" className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition w-fit">
                Read More
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-xl h-64 md:h-auto"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

