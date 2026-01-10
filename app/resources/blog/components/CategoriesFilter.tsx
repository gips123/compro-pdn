export default function CategoriesFilter() {
  const categories = [
    "All Posts",
    "Product Updates",
    "Best Practices",
    "Security",
    "Developer",
    "Case Study",
    "Industry Insights"
  ];

  return (
    <section className="py-8 border-b border-gray-200 sticky top-16 bg-white z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category, index) => (
            <button
              key={index}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${
                index === 0
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

