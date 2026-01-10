import { Shield, Zap, Globe, CreditCard, Smartphone, Building2 } from "lucide-react";

export default function FeaturesSection() {
  const features = [
    {
      icon: CreditCard,
      title: "Multiple Payment Methods",
      description: "Terima pembayaran dari kartu kredit, debit, e-wallet, virtual account, dan QRIS"
    },
    {
      icon: Shield,
      title: "Keamanan Terjamin",
      description: "PCI DSS Level 1 certified dengan 3D Secure authentication"
    },
    {
      icon: Zap,
      title: "Settlement Cepat",
      description: "Dana masuk ke rekening Anda dalam 1-2 hari kerja"
    },
    {
      icon: Globe,
      title: "Multi-Currency",
      description: "Terima pembayaran dalam berbagai mata uang untuk bisnis global"
    },
    {
      icon: Smartphone,
      title: "Mobile Optimized",
      description: "Checkout experience yang sempurna di mobile dan desktop"
    },
    {
      icon: Building2,
      title: "Enterprise Ready",
      description: "Scalable infrastructure untuk bisnis besar"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Fitur Lengkap untuk Bisnis Anda
          </h2>
          <p className="text-xl text-gray-600">
            Semua yang Anda butuhkan dalam satu platform
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


