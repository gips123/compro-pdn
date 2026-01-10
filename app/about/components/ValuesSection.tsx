import { Shield, Zap, MessageCircle } from "lucide-react";

export default function ValuesSection() {
  const values = [
    {
      icon: Shield,
      title: "Keamanan",
      description: "Keamanan data dan transaksi adalah prioritas utama kami. Kami menggunakan teknologi enkripsi terkini untuk melindungi setiap transaksi.",
      color: "blue"
    },
    {
      icon: Zap,
      title: "Kecepatan",
      description: "Proses transaksi yang cepat dan real-time monitoring. Bisnis Anda tidak perlu menunggu lama untuk melihat hasil transaksi.",
      color: "green"
    },
    {
      icon: MessageCircle,
      title: "Support",
      description: "Tim support kami siap membantu kapan saja. Punya pertanyaan? Kami selalu siap untuk membantu bisnis Anda berkembang.",
      color: "purple"
    }
  ];

  return (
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
          {values.map((value, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-sm">
              <div className={`w-12 h-12 bg-${value.color}-100 rounded-lg flex items-center justify-center mb-4`}>
                <value.icon className={`w-6 h-6 text-${value.color}-600`} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
              <p className="text-gray-600">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

