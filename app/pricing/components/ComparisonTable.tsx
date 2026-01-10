import { Check, X } from "lucide-react";

export default function ComparisonTable() {
  const comparisonData = [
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
  ];

  return (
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
                {comparisonData.map((row, index) => (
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
  );
}

