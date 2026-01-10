import Link from "next/link";

export default function DevelopersCTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-700">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold text-white mb-6">
          Ready to Start Building?
        </h2>
        <p className="text-xl text-blue-100 mb-8">
          Dapatkan API key dan mulai integrasi hari ini
        </p>
        <Link href="/contact" className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-50 transition">
          Get API Key
        </Link>
      </div>
    </section>
  );
}

