import { FileCheck } from "lucide-react";

export default function CertificationsGrid() {
  const certifications = [
    {
      name: "PCI DSS Level 1",
      description: "Payment Card Industry Data Security Standard",
      status: "Certified"
    },
    {
      name: "ISO 27001",
      description: "Information Security Management",
      status: "Certified"
    },
    {
      name: "SOC 2 Type II",
      description: "Service Organization Control",
      status: "Certified"
    },
    {
      name: "BI Regulation",
      description: "Bank Indonesia Compliance",
      status: "Compliant"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Certifications & Compliance
          </h2>
          <p className="text-xl text-gray-600">
            We meet the highest industry standards
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, index) => (
            <div key={index} className="bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-green-600 transition">
              <div className="flex items-start justify-between mb-3">
                <FileCheck className="w-8 h-8 text-green-600" />
                <span className="bg-green-100 text-green-600 text-xs px-2 py-1 rounded-full font-semibold">
                  {cert.status}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{cert.name}</h3>
              <p className="text-sm text-gray-600">{cert.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

