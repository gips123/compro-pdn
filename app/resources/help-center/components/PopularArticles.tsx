import { ChevronRight } from "lucide-react";
import Link from "next/link";

export default function PopularArticles() {
  const popularArticles = [
    "How do I get started with PayDashNet?",
    "What payment methods are supported?",
    "How long does settlement take?",
    "How do I integrate the API?",
    "What are the transaction fees?",
    "How secure is PayDashNet?",
    "Can I test in sandbox mode?",
    "How do I handle refunds?",
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Popular Articles
        </h2>
        <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-200">
          {popularArticles.map((article, index) => (
            <Link
              key={index}
              href="#"
              className="flex items-center justify-between p-5 hover:bg-gray-50 transition group"
            >
              <span className="text-gray-900 group-hover:text-blue-600 transition">
                {article}
              </span>
              <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

