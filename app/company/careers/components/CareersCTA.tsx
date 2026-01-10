import Link from "next/link";

export default function CareersCTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-purple-600 to-purple-700">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold text-white mb-6">
          Ready to Join Us?
        </h2>
        <p className="text-xl text-purple-100 mb-8">
          Take the next step in your career
        </p>
        <Link href="#positions" className="inline-block bg-white text-purple-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-purple-50 transition">
          View All Positions
        </Link>
      </div>
    </section>
  );
}

