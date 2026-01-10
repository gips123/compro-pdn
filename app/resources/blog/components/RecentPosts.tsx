import { Calendar } from "lucide-react";
import Link from "next/link";

export default function RecentPosts() {
  const posts = [
    {
      title: "How to Reduce Payment Cart Abandonment",
      excerpt: "Learn strategies to improve your checkout conversion rate and reduce cart abandonment.",
      date: "January 5, 2026",
      author: "Marketing Team",
      category: "Best Practices",
      readTime: "7 min read"
    },
    {
      title: "Understanding Payment Gateway Security",
      excerpt: "A comprehensive guide to payment security, PCI DSS compliance, and protecting customer data.",
      date: "January 3, 2026",
      author: "Security Team",
      category: "Security",
      readTime: "10 min read"
    },
    {
      title: "API v2.0 Release Notes",
      excerpt: "Major updates to our API including improved performance, new endpoints, and better error handling.",
      date: "December 28, 2025",
      author: "Engineering Team",
      category: "Developer",
      readTime: "4 min read"
    },
    {
      title: "Success Story: How XYZ Increased Revenue by 45%",
      excerpt: "Learn how XYZ Company used PayDashNet to streamline payments and boost their revenue.",
      date: "December 25, 2025",
      author: "Customer Success",
      category: "Case Study",
      readTime: "6 min read"
    },
    {
      title: "Top Payment Trends in Indonesia 2026",
      excerpt: "Explore the latest payment trends and what they mean for your business.",
      date: "December 20, 2025",
      author: "Research Team",
      category: "Industry Insights",
      readTime: "8 min read"
    },
    {
      title: "Getting Started with Disbursement API",
      excerpt: "A beginner's guide to implementing bulk payments in your application.",
      date: "December 15, 2025",
      author: "Developer Relations",
      category: "Tutorial",
      readTime: "12 min read"
    },
  ];

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Recent Posts</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <Link
              key={index}
              href="#"
              className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-lg transition group"
            >
              <div className="bg-gradient-to-br from-gray-100 to-gray-50 h-48"></div>
              <div className="p-6">
                <span className="inline-block bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-semibold mb-3">
                  {post.category}
                </span>
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {post.date}
                  </div>
                  <span>{post.readTime}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="bg-white border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition">
            Load More Posts
          </button>
        </div>
      </div>
    </section>
  );
}

