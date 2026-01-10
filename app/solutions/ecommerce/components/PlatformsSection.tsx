export default function PlatformsSection() {
  const platforms = [
    "WooCommerce", "Shopify", "Magento", "PrestaShop", 
    "OpenCart", "Tokopedia", "Shopee", "Bukalapak"
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-12">
          Terintegrasi dengan Platform Populer
        </h2>
        <div className="flex flex-wrap justify-center gap-6">
          {platforms.map((platform, index) => (
            <div key={index} className="bg-white px-6 py-3 rounded-lg shadow-sm border border-gray-200">
              <span className="font-semibold text-gray-900">{platform}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

