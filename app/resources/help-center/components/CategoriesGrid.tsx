import { Book, Shield, CreditCard, Settings, FileText, MessageCircle, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function CategoriesGrid() {
  const categories = [
    {
      icon: CreditCard,
      title: "Getting Started",
      description: "Learn the basics of PayDashNet",
      articles: 12,
      color: "blue"
    },
    {
      icon: Book,
      title: "API & Integration",
      description: "Technical documentation",
      articles: 24,
      color: "purple"
    },
    {
      icon: Shield,
      title: "Security & Compliance",
      description: "Safety and regulations",
      articles: 8,
      color: "green"
    },
    {
      icon: Settings,
      title: "Account Management",
      description: "Manage your account",
      articles: 15,
      color: "orange"
    },
    {
      icon: FileText,
      title: "Billing & Pricing",
      description: "Payment and fees info",
      articles: 10,
      color: "red"
    },
    {
      icon: MessageCircle,
      title: "Support",
      description: "Contact our team",
      articles: 6,
      color: "teal"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
          Browse by Category
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <Link
              key={index}
              href="#"
              className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-blue-600 hover:shadow-lg transition group"
            >
              <div className={`w-12 h-12 bg-${category.color}-100 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition`}>
                <category.icon className={`w-6 h-6 text-${category.color}-600`} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition">
                {category.title}
              </h3>
              <p className="text-gray-600 mb-4">{category.description}</p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">{category.articles} articles</span>
                <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

