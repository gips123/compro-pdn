import Link from "next/link";

export default function DisbursementCTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-green-600 to-green-700">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Otomasi Pembayaran Massal Anda
        </h2>
        <p className="text-xl text-green-100 mb-8">
          Hemat waktu dan biaya operasional. Mulai gratis hari ini.
        </p>
        <Link href="/contact" className="inline-block bg-white text-green-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-50 transition">
          Hubungi Sales
        </Link>
      </div>
    </section>
  );
}


