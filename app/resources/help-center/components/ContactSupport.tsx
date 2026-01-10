import { MessageCircle } from "lucide-react";
import Link from "next/link";

export default function ContactSupport() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 md:p-12 border border-gray-200">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Can't find what you're looking for?
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Our support team is here to help. Get in touch and we'll get back to you as soon as possible.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-700">
                  <MessageCircle className="w-5 h-5 text-blue-600" />
                  <span>Live Chat (24/7)</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <MessageCircle className="w-5 h-5 text-blue-600" />
                  <span>support@paydashnet.com</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <MessageCircle className="w-5 h-5 text-blue-600" />
                  <span>+62 21 1234 5678</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <Link
                href="/contact"
                className="bg-blue-600 text-white px-8 py-4 rounded-lg text-center font-semibold hover:bg-blue-700 transition"
              >
                Contact Support
              </Link>
              <Link
                href="/developers"
                className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg text-center font-semibold hover:bg-blue-50 transition"
              >
                View Documentation
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

