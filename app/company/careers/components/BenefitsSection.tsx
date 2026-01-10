export default function BenefitsSection() {
  const benefits = [
    "Competitive salary & equity",
    "Flexible working hours",
    "Remote work options",
    "Health insurance",
    "Learning & development budget",
    "Regular team outings",
    "Latest tech equipment",
    "Snacks & beverages"
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Why Work at PayDashNet?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              We believe in creating an environment where everyone can do their best work and grow their career.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                  <span className="text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gradient-to-br from-purple-100 to-purple-50 rounded-2xl p-12 h-96">
            <div className="flex items-center justify-center h-full text-gray-400">
              [Team Photo Placeholder]
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

