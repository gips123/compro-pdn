import CheckIcon from "./CheckIcon";

interface PricingCardProps {
  name: string;
  description: string;
  price: string;
  priceUnit: string;
  features: string[];
  buttonText: string;
  highlighted?: boolean;
  badge?: string;
}

export default function PricingCard({
  name,
  description,
  price,
  priceUnit,
  features,
  buttonText,
  highlighted = false,
  badge,
}: PricingCardProps) {
  return (
    <div
      className={`rounded-2xl p-8 shadow-lg hover:shadow-xl transition relative ${
        highlighted
          ? "bg-blue-600 shadow-2xl hover:shadow-3xl"
          : "bg-white"
      }`}
    >
      {badge && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-gray-900 px-4 py-1 rounded-full text-sm font-bold">
          {badge}
        </div>
      )}
      <div className="text-center mb-8">
        <h3
          className={`text-2xl font-bold mb-2 ${
            highlighted ? "text-white" : "text-gray-900"
          }`}
        >
          {name}
        </h3>
        <p className={highlighted ? "text-blue-100" : "text-gray-600"}>
          {description}
        </p>
        <div className="mt-6">
          <span
            className={`text-5xl font-bold ${
              highlighted ? "text-white" : "text-gray-900"
            }`}
          >
            {price}
          </span>
          <span className={highlighted ? "text-blue-100" : "text-gray-600"}>
            {priceUnit}
          </span>
        </div>
      </div>
      <ul className="space-y-4 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <svg
              className={`w-6 h-6 flex-shrink-0 ${
                highlighted ? "text-white" : "text-green-500"
              }`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <span className={highlighted ? "text-white" : "text-gray-600"}>
              {feature}
            </span>
          </li>
        ))}
      </ul>
      <button
        className={`w-full py-4 rounded-lg font-semibold transition ${
          highlighted
            ? "bg-white text-blue-600 hover:bg-gray-100"
            : "border-2 border-blue-600 text-blue-600 hover:bg-blue-50"
        }`}
      >
        {buttonText}
      </button>
    </div>
  );
}








