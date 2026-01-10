export default function CTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Siap Mulai Terima Pembayaran Digital?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Bergabung dengan ribuan bisnis Indonesia yang sudah mempercayai
            PayDashNet sebagai solusi payment gateway mereka.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-50 transition shadow-lg">
              Coba Gratis 30 Hari
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white/10 transition">
              Jadwalkan Demo
            </button>
          </div>
          <p className="mt-6 text-blue-100 text-sm">
            Gratis selama 30 hari. Tidak perlu kartu kredit.
          </p>
        </div>
      </div>
    </section>
  );
}



