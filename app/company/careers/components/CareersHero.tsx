import Link from "next/link";

export default function CareersHero() {
  const stats = [
    { value: "50+", label: "Team Members" },
    { value: "15+", label: "Departments" },
    { value: "3", label: "Office Locations" },
    { value: "4.8/5", label: "Employee Rating" }
  ];

  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-purple-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Build the Future of <span className="text-purple-600">Payments</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Join our team of talented individuals and help shape the future of digital payments in Indonesia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="#positions" className="bg-purple-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-purple-700 transition">
              View Open Positions
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-8 mt-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

