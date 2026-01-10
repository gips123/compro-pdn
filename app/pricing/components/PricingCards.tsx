import { Check } from "lucide-react";

export default function PricingCards() {
  const plans = [
    {
      name: "Starter",
      description: "Untuk bisnis yang baru mulai",
      price: "0",
      period: "Setup Fee",
      features: [
        "Transaction fee: 2.9% + Rp 2.000",
        "Unlimited transaksi",
        "Dashboard analytics",
        "Virtual Account & E-wallet",
        "Email support",
        "Setup dalam 1 hari",
      ],
      cta: "Mulai Gratis",
      popular: false,
    },
    {
      name: "Business",
      description: "Untuk bisnis yang sedang berkembang",
      price: "500.000",
      period: "/bulan",
      features: [
        "Transaction fee: 2.5% + Rp 1.500",
        "Unlimited transaksi",
        "Dashboard analytics premium",
        "Semua metode pembayaran",
        "Priority support (chat)",
        "API access & webhook",
        "Custom branding",
        "Dedicated account manager",
      ],
      cta: "Pilih Business",
      popular: true,
    },
    {
      name: "Enterprise",
      description: "Untuk bisnis skala besar",
      price: "Custom",
      period: "Hubungi kami",
      features: [
        "Transaction fee: Negotiable",
        "Volume tinggi",
        "Advanced analytics & reports",
        "Semua metode pembayaran",
        "24/7 dedicated support",
        "Custom API integration",
        "White-label solution",
        "SLA guarantee",
        "Fraud detection advanced",
      ],
      cta: "Hubungi Sales",
      popular: false,
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-2xl shadow-lg overflow-hidden ${
                plan.popular ? "ring-2 ring-blue-600 scale-105" : "border border-gray-200"
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-blue-600 text-white px-4 py-1 text-sm font-semibold rounded-bl-lg">
                  Popular
                </div>
              )}
              
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-600 mb-6">{plan.description}</p>
                
                <div className="mb-6">
                  <div className="flex items-baseline">
                    <span className="text-4xl font-bold text-gray-900">
                      {plan.price === "Custom" ? "" : "Rp "}
                      {plan.price === "0" ? "Free" : plan.price}
                    </span>
                    {plan.period && plan.price !== "Custom" && (
                      <span className="text-gray-600 ml-2">{plan.period}</span>
                    )}
                  </div>
                  {plan.price === "Custom" && (
                    <p className="text-gray-600 mt-2">{plan.period}</p>
                  )}
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-3 rounded-lg font-semibold transition ${
                    plan.popular
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600">
            Butuh paket custom untuk kebutuhan spesifik?{" "}
            <a href="/contact" className="text-blue-600 hover:underline font-semibold">
              Hubungi kami
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

