import { Briefcase, MapPin, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function OpenPositions() {
  const openPositions = [
    {
      title: "Senior Backend Engineer",
      department: "Engineering",
      location: "Jakarta / Remote",
      type: "Full-time",
      description: "Build scalable payment systems that process millions of transactions"
    },
    {
      title: "Product Manager",
      department: "Product",
      location: "Jakarta",
      type: "Full-time",
      description: "Define and drive product strategy for our payment gateway platform"
    },
    {
      title: "Senior Frontend Engineer",
      department: "Engineering",
      location: "Jakarta / Remote",
      type: "Full-time",
      description: "Create beautiful and intuitive user interfaces for our dashboard"
    },
    {
      title: "DevOps Engineer",
      department: "Engineering",
      location: "Jakarta / Remote",
      type: "Full-time",
      description: "Build and maintain our infrastructure and deployment pipelines"
    },
    {
      title: "Customer Success Manager",
      department: "Customer Success",
      location: "Jakarta",
      type: "Full-time",
      description: "Help our merchants succeed and grow their business"
    },
    {
      title: "Marketing Manager",
      department: "Marketing",
      location: "Jakarta",
      type: "Full-time",
      description: "Drive growth through creative marketing campaigns"
    }
  ];

  return (
    <section id="positions" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Open Positions
          </h2>
          <p className="text-xl text-gray-600">
            Find your next opportunity
          </p>
        </div>

        <div className="space-y-4">
          {openPositions.map((position, index) => (
            <div
              key={index}
              className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-purple-600 hover:shadow-lg transition group"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start gap-4 mb-3">
                    <Briefcase className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-1 group-hover:text-purple-600 transition">
                        {position.title}
                      </h3>
                      <p className="text-gray-600 mb-3">{position.description}</p>
                      <div className="flex flex-wrap gap-3 text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                          <Briefcase className="w-4 h-4" />
                          {position.department}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {position.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {position.type}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <Link
                  href="#"
                  className="bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition flex items-center gap-2 whitespace-nowrap w-fit"
                >
                  Apply Now
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* No Position Found */}
        <div className="mt-12 text-center bg-gray-50 rounded-xl p-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Don't see a position that fits?
          </h3>
          <p className="text-gray-600 mb-4">
            We're always looking for talented people. Send us your resume and we'll keep you in mind for future opportunities.
          </p>
          <Link href="/contact" className="inline-flex items-center gap-2 text-purple-600 font-semibold hover:gap-3 transition-all">
            Send Your Resume
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

