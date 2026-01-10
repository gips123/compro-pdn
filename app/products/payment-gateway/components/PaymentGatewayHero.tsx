import Link from "next/link";
import CheckoutPreview from "./CheckoutPreview";

export default function PaymentGatewayHero() {
  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Payment Gateway
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Terima Pembayaran Online dengan <span className="text-blue-600">Mudah</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Payment gateway yang powerful dan mudah diintegrasikan. Terima pembayaran dari berbagai metode dalam satu platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition text-center">
                Mulai Sekarang
              </Link>
              <Link href="/developers" className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-50 transition text-center">
                Lihat Dokumentasi
              </Link>
            </div>
          </div>
          <CheckoutPreview />
        </div>
      </div>
    </section>
  );
}


