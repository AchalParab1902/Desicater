import { FaStar } from "react-icons/fa";


export default function HeroSection() {
 
  return (
    <section id="hero" className="w-full h-screen bg-gradient-to-r from-orange-50 to-yellow-50 flex flex-col lg:flex-row justify-between items-center p-10 lg:p-16">
      {/* --- Left Text Section --- */}
      <div className="lg:w-1/2 space-y-6">
        <h1 className="text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
          Order Delicious <br />
          Indian Food <br />
          Anytime, Anywhere 🍛
        </h1>

        <p className="text-gray-600 text-lg leading-relaxed">
          Experience authentic Indian flavors delivered fresh to your doorstep.
          From traditional biryanis to creamy curries, we bring the taste of India to you.
        </p>

        <div className="flex gap-4">
          <button className="bg-orange-500 text-white px-6 py-3 rounded-md font-semibold shadow-md hover:bg-orange-600 transition">
            Order Now
          </button>
          <button  onClick={() => {
          const section = document.getElementById("menu");
          section?.scrollIntoView({ behavior: "smooth" });
            }} className="border border-orange-400 text-orange-500 px-6 py-3 rounded-md font-semibold hover:bg-orange-50 transition" >
            Explore Menu
          </button>
        </div>
      </div>

      {/* --- Right Image Section --- */}
      <div className="lg:w-1/2 relative mt-10 lg:mt-0">
        <img
          src="indianThali.webp"
          alt="Indian Thali"
          className="rounded-2xl shadow-lg w-full max-w-md mx-auto"
        />

        {/* Rating Box */}
        <div className="absolute top-4 left-4 bg-white shadow-md rounded-lg px-3 py-2 flex items-center gap-2">
          <FaStar className="text-yellow-400" />
          <span className="font-semibold">4.9/5</span>
          <p className="text-xs text-gray-500">1000+ Reviews</p>
        </div>

        {/* Delivery Box */}
        <div className="absolute bottom-4 right-4 bg-orange-500 text-white rounded-lg p-3 text-center shadow-md">
          <p className="text-2xl font-bold">30</p>
          <p className="text-sm">Min Delivery</p>
        </div>
      </div>
    </section>
  );
}
