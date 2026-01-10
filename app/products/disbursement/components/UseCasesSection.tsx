import { Users, Building2, Send, ArrowRight } from "lucide-react";

export default function UseCasesSection() {
  const useCases = [
    {
      icon: Users,
      title: "Payroll",
      description: "Bayar gaji karyawan ke berbagai bank sekaligus"
    },
    {
      icon: Building2,
      title: "Vendor Payment",
      description: "Bayar supplier dan vendor secara efisien"
    },
    {
      icon: Send,
      title: "Komisi & Bonus",
      description: "Distribusi komisi reseller atau bonus tim sales"
    },
    {
      icon: ArrowRight,
      title: "Refund Customer",
      description: "Proses refund otomatis ke customer"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Use Cases
          </h2>
          <p className="text-xl text-gray-600">
            Berbagai kebutuhan, satu solusi
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {useCases.map((useCase, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition">
              <useCase.icon className="w-10 h-10 text-green-600 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{useCase.title}</h3>
              <p className="text-gray-600">{useCase.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


