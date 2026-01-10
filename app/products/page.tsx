import { Metadata } from "next";
import { CreditCard, BarChart3, Link2, Shield, MessageCircle, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "Produk & Layanan - PayDashNet",
  description: "Lihat berbagai produk dan layanan payment gateway dari PayDashNet",
};

export default function ProductsPage() {
  const features = [
    {
      icon: CreditCard,
      title: "Payment Gateway",
      description: "Terima pembayaran dari berbagai metode: kartu kredit, virtual account, e-wallet, QRIS, dan lainnya.",
      benefits: ["Multi-channel", "Real-time processing", "Auto settlement"]
    },
    {
      icon: BarChart3,
      title: "Dashboard Analytics",
      description: "Monitor semua transaksi dengan dashboard yang lengkap dan mudah dipahami.",
      benefits: ["Real-time reports", "Export data", "Visual charts"]
    },
    {
      icon: Link2,
      title: "API Integration",
      description: "Integrasi mudah dengan dokumentasi lengkap dan code examples yang jelas.",
      benefits: ["RESTful API", "Webhook support", "SDK tersedia"]
    },
    {
      icon: Shield,
      title: "Security & Compliance",
      description: "Keamanan tingkat enterprise dengan enkripsi dan compliance standar internasional.",
      benefits: ["PCI DSS compliant", "256-bit encryption", "Fraud detection"]
    },
    {
      icon: MessageCircle,
      title: "Customer Support",
      description: "Tim support yang siap membantu kapan aja melalui berbagai channel.",
      benefits: ["24/7 availability", "Multi-channel support", "Dedicated account manager"]
    },
    {
      icon: Zap,
      title: "Quick Setup",
      description: "Setup akun dan mulai terima pembayaran dalam hitungan menit.",
      benefits: ["No complex setup", "Easy onboarding", "Quick approval"]
    },
  ];

  const paymentMethods = [
    { name: "Virtual Account", banks: ["BCA", "Mandiri", "BNI", "BRI", "Permata"] },
    { name: "E-Wallet", providers: ["GoPay", "OVO", "DANA", "ShopeePay", "LinkAja"] },
    { name: "QRIS", description: "QR Code standar Indonesia" },
    { name: "Credit Card", providers: ["Visa", "Mastercard", "JCB"] },
    { name: "Retail", outlets: ["Indomaret", "Alfamart"] },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Produk & Layanan <span className="text-blue-600">PayDashNet</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Solusi payment gateway yang lengkap untuk berbagai kebutuhan bisnis Anda
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {feature.description}
                </p>
                <ul className="space-y-2">
                  {feature.benefits.map((benefit, idx) => {
                    const CheckCircle2 = require("lucide-react").CheckCircle2;
                    return (
                      <li key={idx} className="flex items-center text-sm text-gray-600">
                        <CheckCircle2 className="w-4 h-4 text-green-500 mr-2" />
                        {benefit}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Methods */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Metode Pembayaran
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Terima pembayaran dari berbagai channel yang paling populer di Indonesia
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paymentMethods.map((method, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {method.name}
                </h3>
                {method.banks && (
                  <div className="flex flex-wrap gap-2">
                    {method.banks.map((bank, idx) => (
                      <span key={idx} className="bg-blue-50 text-blue-700 px-3 py-1 rounded text-sm">
                        {bank}
                      </span>
                    ))}
                  </div>
                )}
                {method.providers && (
                  <div className="flex flex-wrap gap-2">
                    {method.providers.map((provider, idx) => (
                      <span key={idx} className="bg-green-50 text-green-700 px-3 py-1 rounded text-sm">
                        {provider}
                      </span>
                    ))}
                  </div>
                )}
                {method.outlets && (
                  <div className="flex flex-wrap gap-2">
                    {method.outlets.map((outlet, idx) => (
                      <span key={idx} className="bg-orange-50 text-orange-700 px-3 py-1 rounded text-sm">
                        {outlet}
                      </span>
                    ))}
                  </div>
                )}
                {method.description && (
                  <p className="text-gray-600 text-sm">{method.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-12 text-white">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">
                Integrasi Mudah dalam Hitungan Menit
              </h2>
              <p className="text-xl text-blue-100 mb-8">
                Dokumentasi lengkap, code examples, dan tim support yang siap bantu proses integrasi Anda
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition">
                  Lihat Dokumentasi
                </button>
                <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition">
                  Coba API Sandbox
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Mau Diskusi Lebih Lanjut?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Tim kami siap membantu Anda memilih solusi yang tepat untuk bisnis Anda
          </p>
          <button className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition shadow-lg">
            Hubungi Sales
          </button>
        </div>
      </section>
    </div>
  );
}





