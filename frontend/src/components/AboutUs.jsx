export default function AboutUs() {
  return (
    <section id="about-us" className="w-full bg-white py-20 px-6 lg:px-16">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-10">
        
        {/* --- Left Image Section --- */}
        <div className="lg:w-1/2">
          <img
            src="AboutUs.avif"
            alt="About DesiCater"
            className="rounded-2xl shadow-lg w-full object-cover"
          />
        </div>

        {/* --- Right Text Section --- */}
        <div className="lg:w-1/2 space-y-6">
          <h2 className="text-4xl font-extrabold text-gray-900">About DesiCater</h2>

          <p className="text-gray-700 leading-relaxed text-lg">
            Founded with a passion for authentic Indian cuisine, DesiCater brings the rich flavors 
            and traditions of India to your table. Our experienced chefs use traditional recipes 
            and the finest ingredients to create memorable dining experiences.
          </p>

          <p className="text-gray-700 leading-relaxed text-lg">
            Whether you're craving a simple meal or planning a grand celebration, we're here 
            to serve you with excellence. From intimate dinners to large catering events, 
            DesiCater is your trusted partner for all occasions.
          </p>

          {/* --- Stats Section --- */}
          <div className="flex flex-col sm:flex-row gap-6 pt-4">
            <div className="bg-orange-50 border border-orange-100 rounded-xl shadow-md px-8 py-6 text-center">
              <h3 className="text-3xl font-bold text-orange-600">5000+</h3>
              <p className="text-gray-600 font-medium">Happy Customers</p>
            </div>

            <div className="bg-orange-50 border border-orange-100 rounded-xl shadow-md px-8 py-6 text-center">
              <h3 className="text-3xl font-bold text-orange-600">50+</h3>
              <p className="text-gray-600 font-medium">Menu Items</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
