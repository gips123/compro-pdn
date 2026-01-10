export default function StorySection() {
  return (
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
  );
}

