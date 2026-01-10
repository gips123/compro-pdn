import { CheckCircle2 } from "lucide-react";

export default function PaymentMethodsGrid() {
  const paymentMethods = [
    { category: "E-Wallet", methods: ["GoPay", "OVO", "DANA", "ShopeePay", "LinkAja"] },
    { category: "Bank Transfer", methods: ["BCA", "Mandiri", "BNI", "BRI", "Permata"] },
    { category: "Card Payment", methods: ["Visa", "Mastercard", "JCB", "AMEX"] },
    { category: "Other", methods: ["QRIS", "Alfamart", "Indomaret", "Kredivo"] },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Metode Pembayaran Lengkap
          </h2>
          <p className="text-xl text-gray-600">
            Satu integrasi untuk semua channel pembayaran
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {paymentMethods.map((category, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">{category.category}</h3>
              <ul className="space-y-2">
                {category.methods.map((method, methodIndex) => (
                  <li key={methodIndex} className="flex items-center gap-2 text-gray-600">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    {method}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


