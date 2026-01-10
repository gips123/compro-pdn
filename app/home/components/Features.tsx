import { Shield, Zap, HeadphonesIcon, TrendingUp, Lock, Globe } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: Shield,
      title: "Keamanan Terjamin",
      description:
        "Sistem keamanan berlapis dengan enkripsi tingkat enterprise untuk melindungi setiap transaksi Anda.",
    },
    {
      icon: Zap,
      title: "Integrasi Cepat",
      description:
        "Setup dalam hitungan menit dengan dokumentasi lengkap dan API yang mudah digunakan.",
    },
    {
      icon: HeadphonesIcon,
      title: "Support 24/7",
      description:
        "Tim support kami siap membantu Anda kapan saja, di mana saja, dalam bahasa Indonesia.",
    },
    {
      icon: TrendingUp,
      title: "Dashboard Analytics",
      description:
        "Monitor performa bisnis Anda dengan dashboard yang informatif dan mudah dipahami.",
    },
    {
      icon: Lock,
      title: "PCI DSS Certified",
      description:
        "Sertifikasi keamanan internasional untuk memastikan data pelanggan Anda aman.",
    },
    {
      icon: Globe,
      title: "Multi Channel",
      description:
        "Terima pembayaran dari berbagai channel: kartu kredit, e-wallet, transfer bank, dan lainnya.",
    },
  ];

  return (
    <section className="py-20 bg-gray-50" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Kenapa Pilih <span className="text-blue-600">PayDashNet</span>?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Solusi lengkap untuk semua kebutuhan payment gateway bisnis Anda
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition border border-gray-100"
            >
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}



