import Link from "next/link";
import BulkTransferPreview from "./BulkTransferPreview";

export default function DisbursementHero() {
  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-green-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block bg-green-100 text-green-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Disbursement
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Kirim Dana Massal dengan <span className="text-green-600">Cepat & Aman</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Solusi disbursement otomatis untuk payroll, komisi, refund, dan pembayaran massal lainnya. Kirim ke ribuan rekening dalam sekali klik.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition text-center">
                Coba Sekarang
              </Link>
              <Link href="/developers" className="border-2 border-green-600 text-green-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-50 transition text-center">
                Lihat API Docs
              </Link>
            </div>
          </div>
          <BulkTransferPreview />
        </div>
      </div>
    </section>
  );
}


