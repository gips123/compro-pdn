import { Lock, Shield, Server, Eye, Users, FileCheck } from "lucide-react";

export default function SecurityFeatures() {
  const securityFeatures = [
    {
      icon: Lock,
      title: "256-bit SSL Encryption",
      description: "All data is encrypted in transit using industry-standard SSL/TLS protocols"
    },
    {
      icon: Shield,
      title: "PCI DSS Level 1",
      description: "Highest level of payment card industry security certification"
    },
    {
      icon: Server,
      title: "Secure Infrastructure",
      description: "Data centers with 24/7 monitoring and redundancy"
    },
    {
      icon: Eye,
      title: "Fraud Detection",
      description: "AI-powered fraud prevention and real-time monitoring"
    },
    {
      icon: Users,
      title: "Access Control",
      description: "Role-based permissions and multi-factor authentication"
    },
    {
      icon: FileCheck,
      title: "Regular Audits",
      description: "Third-party security audits and penetration testing"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Enterprise-Grade Security
          </h2>
          <p className="text-xl text-gray-600">
            Multi-layered protection for your peace of mind
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {securityFeatures.map((feature, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-green-600" />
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

