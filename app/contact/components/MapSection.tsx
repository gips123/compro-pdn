import { MapPin } from "lucide-react";

export default function MapSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="bg-gray-300 rounded-2xl h-96 flex items-center justify-center">
          <div className="text-center text-gray-600">
            <MapPin className="w-16 h-16 mx-auto mb-4" />
            <p className="text-lg">Google Maps akan ditampilkan di sini</p>
          </div>
        </div>
      </div>
    </section>
  );
}

