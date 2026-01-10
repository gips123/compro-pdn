import { Metadata } from "next";
import { Check, X } from "lucide-react";

export const metadata: Metadata = {
  title: "Harga & Paket - PayDashNet",
  description: "Pilih paket yang sesuai dengan kebutuhan bisnis Anda",
};

export default function PricingPage() {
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

  const faqs = [
    {
      q: "Apakah ada biaya tersembunyi?",
      a: "Tidak ada biaya tersembunyi. Semua biaya sudah transparan sesuai dengan paket yang dipilih. Yang Anda bayar hanya setup fee (jika ada) dan transaction fee per transaksi."
    },
    {
      q: "Bagaimana sistem pembayaran transaction fee?",
      a: "Transaction fee dipotong otomatis dari setiap transaksi yang berhasil. Misalnya untuk paket Starter (2.9% + Rp 2.000), jika ada transaksi Rp 100.000, maka fee yang dipotong adalah Rp 4.900."
    },
    {
      q: "Apakah bisa upgrade atau downgrade paket?",
      a: "Bisa! Anda bisa upgrade atau downgrade paket kapan saja sesuai dengan kebutuhan bisnis. Hubungi tim support kami untuk proses perubahan paket."
    },
    {
      q: "Kapan settlement dana dilakukan?",
      a: "Settlement dilakukan secara otomatis setiap hari kerja (H+1). Untuk paket Enterprise, kami bisa diskusikan schedule settlement yang sesuai dengan kebutuhan Anda."
    },
    {
      q: "Apakah ada minimum transaksi per bulan?",
      a: "Untuk paket Starter dan Business tidak ada minimum transaksi. Anda bayar sesuai dengan transaksi yang terjadi. Untuk Enterprise, kita bisa diskusikan lebih lanjut."
    },
    {
      q: "Bagaimana cara pembayaran untuk subscription?",
      a: "Pembayaran subscription bulanan bisa dilakukan melalui transfer bank atau auto-debit. Kami akan mengirimkan invoice setiap bulannya."
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Harga yang <span className="text-blue-600">Jelas & Transparan</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Pilih paket yang sesuai dengan kebutuhan bisnis Anda. Tidak ada biaya tersembunyi.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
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

      {/* Comparison Table */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Perbandingan Detail Paket
            </h2>
            <p className="text-gray-600">
              Lihat perbandingan lengkap fitur di setiap paket
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Fitur</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Starter</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Business</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Enterprise</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {[
                    { feature: "Transaction Fee", starter: "2.9% + Rp 2K", business: "2.5% + Rp 1.5K", enterprise: "Custom" },
                    { feature: "Setup Fee", starter: "Gratis", business: "Rp 500K", enterprise: "Custom" },
                    { feature: "Virtual Account", starter: true, business: true, enterprise: true },
                    { feature: "E-wallet & QRIS", starter: true, business: true, enterprise: true },
                    { feature: "Credit Card", starter: false, business: true, enterprise: true },
                    { feature: "Dashboard Analytics", starter: "Basic", business: "Premium", enterprise: "Advanced" },
                    { feature: "API & Webhook", starter: false, business: true, enterprise: true },
                    { feature: "Custom Branding", starter: false, business: true, enterprise: true },
                    { feature: "Support", starter: "Email", business: "Chat", enterprise: "24/7 Dedicated" },
                    { feature: "SLA", starter: false, business: false, enterprise: true },
                  ].map((row, index) => (
                    <tr key={index}>
                      <td className="px-6 py-4 text-sm text-gray-900">{row.feature}</td>
                      <td className="px-6 py-4 text-sm text-gray-600 text-center">
                        {typeof row.starter === "boolean" ? (
                          row.starter ? (
                            <Check className="w-5 h-5 text-green-500 mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-gray-300 mx-auto" />
                          )
                        ) : (
                          row.starter
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600 text-center">
                        {typeof row.business === "boolean" ? (
                          row.business ? (
                            <Check className="w-5 h-5 text-green-500 mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-gray-300 mx-auto" />
                          )
                        ) : (
                          row.business
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600 text-center">
                        {typeof row.enterprise === "boolean" ? (
                          row.enterprise ? (
                            <Check className="w-5 h-5 text-green-500 mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-gray-300 mx-auto" />
                          )
                        ) : (
                          row.enterprise
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Pertanyaan yang Sering Ditanyakan
            </h2>
            <p className="text-gray-600">
              Punya pertanyaan lain? Hubungi tim support kami
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {faq.q}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Masih Bingung Pilih Paket?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Tim sales kami siap membantu Anda memilih paket yang tepat
          </p>
          <button className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition shadow-lg">
            Konsultasi Gratis
          </button>
        </div>
      </section>
    </div>
  );
}





