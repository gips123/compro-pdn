import { ShoppingCart, TrendingUp, Package, Users } from "lucide-react";

export default function FeaturesSection() {
  const features = [
    {
      icon: ShoppingCart,
      title: "One-Click Checkout",
      description: "Checkout experience yang cepat untuk meningkatkan conversion"
    },
    {
      icon: Package,
      title: "Cart Integration",
      description: "Integrasi mudah dengan platform e-commerce populer"
    },
    {
      icon: Users,
      title: "Customer Management",
      description: "Kelola data customer dan riwayat transaksi"
    },
    {
      icon: TrendingUp,
      title: "Analytics Dashboard",
      description: "Monitor performa penjualan real-time"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                <feature.icon className="w-8 h-8 text-purple-600" />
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

