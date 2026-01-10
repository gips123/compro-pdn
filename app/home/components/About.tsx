import { CheckCircle } from "lucide-react";

export default function About() {
  const benefits = [
    "Transaksi real-time dengan notifikasi instant",
    "Reconciliation otomatis untuk memudahkan pembukuan",
    "Multi-currency support untuk bisnis global",
    "Fraud detection system yang canggih",
    "Customizable checkout page sesuai brand Anda",
    "API webhooks untuk integrasi penuh",
  ];

  return (
    <section className="py-20 bg-white" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Solusi Payment Gateway untuk{" "}
              <span className="text-blue-600">Semua Bisnis</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              PayDashNet adalah platform payment gateway yang dirancang khusus
              untuk memudahkan bisnis Indonesia dalam menerima pembayaran digital.
              Dari startup hingga enterprise, kami punya solusinya.
            </p>

            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
                Pelajari Lebih Lanjut
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl p-8">
              <div className="w-full h-full bg-white rounded-xl shadow-lg p-6 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl font-bold text-blue-600 mb-2">50M+</div>
                  <div className="text-gray-600 text-lg">Transaksi per Bulan</div>
                  <div className="mt-8 grid grid-cols-2 gap-6">
                    <div>
                      <div className="text-3xl font-bold text-gray-900">99.9%</div>
                      <div className="text-sm text-gray-600">Uptime</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-gray-900">24/7</div>
                      <div className="text-sm text-gray-600">Support</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-500/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-600/20 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}



