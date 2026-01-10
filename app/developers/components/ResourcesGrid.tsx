import { Book, Plug, Code, Terminal, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ResourcesGrid() {
  const resources = [
    {
      icon: Book,
      title: "API Documentation",
      description: "Dokumentasi lengkap REST API dengan contoh code",
      link: "#",
      badge: "Popular"
    },
    {
      icon: Plug,
      title: "SDK & Libraries",
      description: "Official SDK untuk berbagai bahasa pemrograman",
      link: "#",
      badge: "New"
    },
    {
      icon: Code,
      title: "Integration Guide",
      description: "Step-by-step guide integrasi untuk berbagai platform",
      link: "#",
      badge: null
    },
    {
      icon: Terminal,
      title: "API Testing",
      description: "Sandbox environment untuk testing API",
      link: "#",
      badge: null
    }
  ];

  return (
    <section id="docs" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Developer Resources
          </h2>
          <p className="text-xl text-gray-600">
            Semua yang Anda butuhkan untuk integrasi
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {resources.map((resource, index) => (
            <Link 
              key={index} 
              href={resource.link}
              className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-blue-600 hover:shadow-lg transition group"
            >
              {resource.badge && (
                <span className="inline-block bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded-full mb-3">
                  {resource.badge}
                </span>
              )}
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600 transition">
                <resource.icon className="w-6 h-6 text-blue-600 group-hover:text-white transition" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{resource.title}</h3>
              <p className="text-gray-600 mb-4">{resource.description}</p>
              <div className="flex items-center gap-2 text-blue-600 font-semibold group-hover:gap-3 transition-all">
                Learn more
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

