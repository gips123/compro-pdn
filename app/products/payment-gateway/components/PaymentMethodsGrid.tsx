import Image from "next/image";
import { QrCode, CreditCard, Store } from "lucide-react";

export default function PaymentMethodsGrid() {
  const paymentMethods = [
    {
      category: "E-Wallet",
      methods: [
        { name: "GoPay", logo: "/payment-channels/ewallet/Gopay.svg" },
        { name: "OVO", logo: "/payment-channels/ewallet/OVO.svg" },
        { name: "DANA", logo: "/payment-channels/ewallet/Dana.svg" },
        { name: "ShopeePay", logo: "/payment-channels/ewallet/Shoppepay.svg" },
        { name: "LinkAja", logo: "/payment-channels/ewallet/LinkAja.svg" },
      ],
    },
    {
      category: "Bank Transfer",
      methods: [
        { name: "BCA", logo: "/payment-channels/bank/BCA.svg" },
        { name: "Mandiri", logo: "/payment-channels/bank/mandiri.svg" },
        { name: "BNI", logo: "/payment-channels/bank/BNI.svg" },
        { name: "BRI", logo: "/payment-channels/bank/BRI.svg" },
        { name: "Permata", logo: "/payment-channels/bank/Permata.svg" },
        { name: "CIMB Niaga", logo: "/payment-channels/bank/CIMB Niaga.svg" },
        { name: "BTN", logo: "/payment-channels/bank/BTN.svg" },
        { name: "Danamon", logo: "/payment-channels/bank/Danamon.svg" },
      ],
    },
    {
      category: "Card Payment",
      methods: [
        { name: "Visa", logo: null },
        { name: "Mastercard", logo: null },
        { name: "JCB", logo: null },
        { name: "AMEX", logo: null },
      ],
    },
    {
      category: "Other",
      methods: [
        { name: "QRIS", logo: null },
        { name: "Alfamart", logo: null },
        { name: "Indomaret", logo: null },
      ],
    },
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
              <h3 className="text-lg font-semibold text-gray-900 mb-4 pb-3 border-b border-gray-100">
                {category.category}
              </h3>
              <div className="space-y-3">
                {category.methods.map((method, methodIndex) => (
                  <div
                    key={methodIndex}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition"
                  >
                    {method.logo ? (
                      <div className="relative w-12 h-8 flex-shrink-0 flex items-center justify-center bg-white border border-gray-200 rounded">
                        <Image
                          src={method.logo}
                          alt={method.name}
                          width={40}
                          height={24}
                          className="object-contain max-h-6"
                        />
                      </div>
                    ) : (
                      <div className="w-12 h-8 flex-shrink-0 flex items-center justify-center bg-gray-100 rounded">
                        {category.category === "Other" && method.name === "QRIS" ? (
                          <QrCode className="w-5 h-5 text-gray-600" />
                        ) : category.category === "Card Payment" ? (
                          <CreditCard className="w-5 h-5 text-gray-600" />
                        ) : (
                          <Store className="w-5 h-5 text-gray-600" />
                        )}
                      </div>
                    )}
                    <span className="text-sm font-medium text-gray-700">{method.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


