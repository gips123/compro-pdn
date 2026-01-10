import { Check } from "lucide-react";

export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "Gratis",
      period: "30 hari",
      description: "Cocok untuk bisnis yang baru mulai",
      features: [
        "Hingga 100 transaksi/bulan",
        "Dashboard dasar",
        "Email support",
        "API access",
        "2 payment channels",
      ],
      cta: "Mulai Gratis",
      popular: false,
    },
    {
      name: "Business",
      price: "2.5%",
      period: "per transaksi",
      description: "Untuk bisnis yang sedang berkembang",
      features: [
        "Unlimited transaksi",
        "Dashboard lengkap",
        "Priority support 24/7",
        "Full API access",
        "Semua payment channels",
        "Custom checkout page",
        "Advanced analytics",
      ],
      cta: "Pilih Business",
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "hubungi kami",
      description: "Solusi khusus untuk enterprise",
      features: [
        "Semua fitur Business",
        "Dedicated account manager",
        "Custom integration",
        "SLA guarantee",
        "White-label solution",
        "Advanced fraud protection",
        "Custom pricing",
      ],
      cta: "Hubungi Sales",
      popular: false,
    },
  ];

  return (
    <section className="py-20 bg-white" id="pricing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Harga yang <span className="text-blue-600">Transparan</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Pilih paket yang sesuai dengan kebutuhan bisnis Anda. Tanpa biaya
            tersembunyi.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-2xl p-8 ${
                plan.popular
                  ? "bg-blue-600 text-white shadow-2xl scale-105 border-2 border-blue-600"
                  : "bg-white border-2 border-gray-200"
              }`}
            >
              {plan.popular && (
                <div className="inline-block bg-white text-blue-600 px-3 py-1 rounded-full text-sm font-semibold mb-4">
                  Paling Populer
                </div>
              )}
              <h3
                className={`text-2xl font-bold mb-2 ${
                  plan.popular ? "text-white" : "text-gray-900"
                }`}
              >
                {plan.name}
              </h3>
              <div className="mb-4">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span
                  className={`text-sm ml-2 ${
                    plan.popular ? "text-blue-100" : "text-gray-600"
                  }`}
                >
                  {plan.period}
                </span>
              </div>
              <p
                className={`mb-6 ${
                  plan.popular ? "text-blue-100" : "text-gray-600"
                }`}
              >
                {plan.description}
              </p>
              <button
                className={`w-full py-3 rounded-lg font-semibold mb-8 transition ${
                  plan.popular
                    ? "bg-white text-blue-600 hover:bg-blue-50"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                {plan.cta}
              </button>
              <ul className="space-y-4">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check
                      className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                        plan.popular ? "text-blue-200" : "text-green-500"
                      }`}
                    />
                    <span
                      className={plan.popular ? "text-blue-50" : "text-gray-700"}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600">
            Butuh bantuan memilih paket yang tepat?{" "}
            <a href="/contact" className="text-blue-600 font-semibold hover:underline">
              Hubungi tim kami
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}



