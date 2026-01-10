import { Users, TrendingUp, Heart, Zap } from "lucide-react";

export default function CompanyValues() {
  const values = [
    {
      icon: Users,
      title: "Collaboration",
      description: "We work together as one team to achieve great things"
    },
    {
      icon: TrendingUp,
      title: "Growth Mindset",
      description: "We continuously learn and improve ourselves"
    },
    {
      icon: Heart,
      title: "Customer First",
      description: "We put our customers at the heart of everything we do"
    },
    {
      icon: Zap,
      title: "Move Fast",
      description: "We iterate quickly and deliver value continuously"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Our Values
          </h2>
          <p className="text-xl text-gray-600">
            What drives us every day
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                <value.icon className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{value.title}</h3>
              <p className="text-gray-600">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

