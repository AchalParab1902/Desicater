import { FaClock, FaUsers, FaStar } from "react-icons/fa";

export default function WhyChooseSection() {
  return (
    <section id="why-choose" className="bg-white py-20 h-screen">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
          Why Choose DesiCater?
        </h2>
        <p className="text-lg text-gray-600">
          We're committed to delivering the best Indian food experience
        </p>
      </div>

      {/* --- Cards Section --- */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-6">
        
        {/* --- Card 1 --- */}
        <div className="bg-white border border-orange-100 rounded-2xl shadow-sm p-8 text-center transition transform hover:scale-105 hover:shadow-lg hover:border-orange-300 duration-300">
          <div className="flex justify-center mb-4">
            <div className="bg-orange-50 p-4 rounded-full">
              <FaClock className="text-orange-500 text-3xl" />
            </div>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">🛵 Fast Delivery</h3>
          <p className="text-gray-600">
            Get your food delivered within 30 minutes
          </p>
        </div>

        {/* --- Card 2 --- */}
        <div className="bg-white border border-orange-100 rounded-2xl shadow-sm p-8 text-center transition transform hover:scale-105 hover:shadow-lg hover:border-orange-300 duration-300">
          <div className="flex justify-center mb-4">
            <div className="bg-orange-50 p-4 rounded-full">
              <FaUsers className="text-orange-500 text-3xl" />
            </div>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">
           👨‍🍳 Catering Services
          </h3>
          <p className="text-gray-600">
            Perfect for events, parties, and gatherings
          </p>
        </div>

        {/* --- Card 3 --- */}
        <div className="bg-white border border-orange-100 rounded-2xl shadow-sm p-8 text-center transition transform hover:scale-105 hover:shadow-lg hover:border-orange-300 duration-300">
          <div className="flex justify-center mb-4">
            <div className="bg-orange-50 p-4 rounded-full">
              <FaStar className="text-orange-500 text-3xl" />
            </div>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2"> ⭐ Quality Food</h3>
          <p className="text-gray-600">
            Fresh ingredients and authentic Indian flavors
          </p>
        </div>
      </div>
    </section>
  );
}
