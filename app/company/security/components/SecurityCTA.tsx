import { Shield } from "lucide-react";
import Link from "next/link";

export default function SecurityCTA() {
  return (
    <>
      {/* Responsible Disclosure */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-8 border-2 border-gray-200">
            <div className="flex items-start gap-4 mb-6">
              <Shield className="w-12 h-12 text-green-600 flex-shrink-0" />
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Responsible Disclosure Program
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  We welcome security researchers to report vulnerabilities through our responsible disclosure program. We're committed to working with the security community to keep PayDashNet safe.
                </p>
                <Link href="/contact" className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition">
                  Report a Vulnerability
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-green-600 to-green-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Questions About Security?
          </h2>
          <p className="text-xl text-green-100 mb-8">
            Our security team is here to answer your questions
          </p>
          <Link href="/contact" className="inline-block bg-white text-green-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-50 transition">
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}

