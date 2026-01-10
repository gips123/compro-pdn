import Link from "next/link";

export default function EcommerceCTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-purple-600 to-purple-700">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold text-white mb-6">
          Siap Tingkatkan Penjualan?
        </h2>
        <p className="text-xl text-purple-100 mb-8">
          Bergabung dengan ribuan merchant yang sudah percaya
        </p>
        <Link href="/contact" className="inline-block bg-white text-purple-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-purple-50 transition">
          Hubungi Kami
        </Link>
      </div>
    </section>
  );
}

