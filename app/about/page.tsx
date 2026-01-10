import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tentang Kami - PayDashNet",
  description: "Kenali lebih dekat PayDashNet, payment gateway terpercaya untuk bisnis Indonesia",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Tentang <span className="text-blue-600">PayDashNet</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Kami hadir untuk memudahkan bisnis Indonesia menerima pembayaran digital 
              dengan sistem yang aman, cepat, dan terpercaya.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Cerita Kami
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  PayDashNet dimulai dari kebutuhan sederhana: memudahkan bisnis lokal untuk 
                  menerima pembayaran digital tanpa ribet.
                </p>
                <p>
                  Kami percaya bahwa setiap bisnis, besar atau kecil, berhak mendapatkan akses 
                  ke teknologi payment yang canggih tapi gampang dipakai. Makanya kami bikin 
                  sistem yang fokus pada kemudahan dan keamanan.
                </p>
                <p>
                  Dengan tim yang berpengalaman di industri fintech dan payment, kami terus 
                  berinovasi untuk memberikan solusi terbaik buat bisnis Indonesia.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl p-8 h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl font-bold text-blue-600 mb-2">2024</div>
                <div className="text-gray-700">Tahun Berdiri</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Nilai-Nilai Kami
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Prinsip yang kami pegang dalam menjalankan bisnis dan melayani klien
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Keamanan</h3>
              <p className="text-gray-600">
                Keamanan data dan transaksi adalah prioritas utama kami. Kami menggunakan 
                teknologi enkripsi terkini untuk melindungi setiap transaksi.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Kecepatan</h3>
              <p className="text-gray-600">
                Proses transaksi yang cepat dan real-time monitoring. Bisnis Anda tidak 
                perlu menunggu lama untuk melihat hasil transaksi.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Support</h3>
              <p className="text-gray-600">
                Tim support kami siap membantu kapan saja. Punya pertanyaan? Kami selalu 
                siap untuk membantu bisnis Anda berkembang.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Tim Kami
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Kenalan dengan orang-orang di balik PayDashNet
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { name: "Ahmad Rizki", role: "CEO & Founder", initial: "AR" },
              { name: "Sarah Putri", role: "CTO", initial: "SP" },
              { name: "Budi Santoso", role: "Head of Product", initial: "BS" },
              { name: "Linda Wijaya", role: "Head of Support", initial: "LW" },
            ].map((member, index) => (
              <div key={index} className="text-center">
                <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-3xl font-bold text-white">{member.initial}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-gray-600 text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Siap Mulai Terima Pembayaran Digital?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Bergabung dengan bisnis lain yang sudah pakai PayDashNet
          </p>
          <button className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition shadow-lg">
            Hubungi Kami
          </button>
        </div>
      </section>
    </div>
  );
}


