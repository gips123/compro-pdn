import Link from "next/link";

export default function EcommerceHero() {
  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-purple-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-block bg-purple-100 text-purple-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            E-Commerce Solution
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Payment Gateway untuk <span className="text-purple-600">Toko Online</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Tingkatkan penjualan dengan checkout yang smooth, payment method lengkap, dan integrasi mudah dengan platform e-commerce Anda.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-purple-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-purple-700 transition">
              Mulai Jualan
            </Link>
            <Link href="/products/payment-gateway" className="border-2 border-purple-600 text-purple-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-purple-50 transition">
              Lihat Fitur
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

