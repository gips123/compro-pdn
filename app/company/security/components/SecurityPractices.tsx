import { CheckCircle2, AlertTriangle } from "lucide-react";

export default function SecurityPractices() {
  const practices = [
    "End-to-end encryption for all transactions",
    "Regular security training for all employees",
    "Incident response team available 24/7",
    "Data backup and disaster recovery plans",
    "Secure development lifecycle practices",
    "Regular vulnerability assessments",
    "Third-party security audits",
    "Compliance with international standards"
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-8 border border-gray-200">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Incident Response</h3>
            </div>
            <p className="text-gray-600 mb-6">
              Our dedicated security team monitors threats 24/7 and responds to incidents immediately. We have comprehensive procedures to handle any security event.
            </p>
            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">{"< 15 min"}</div>
                <div className="text-gray-600">Average Response Time</div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Our Security Practices
            </h2>
            <div className="space-y-4">
              {practices.map((practice, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                  <span className="text-lg text-gray-700">{practice}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

