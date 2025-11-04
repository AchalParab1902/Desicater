import React, { useState } from "react";
import { FaHome, FaUtensils, FaShoppingCart, FaSearch, FaFilter } from "react-icons/fa";
import biryaniImg from '../assets/Chiken-Biryani.jpg';
import PaneerButterMasala from '../assets/Paneer-Butter-Masala.webp';
import VegetableSamosa from '../assets/vegetable-samosa.webp';
import specialVegThali from '../assets/special-veg-thali.png';
import Gulabjamun from '../assets/GulabJamun.webp';
import ButterNaan from '../assets/ButterNaan.jpg';
import VanilaMilkShake from '../assets/VanilaMilkShake.jpg';
import { useCart } from "../context/CartContext"; 

const dishes = [
  {
    id: 1,
    name: "Chicken Biryani",
    category: "Main Course",
    price: 199,
    desc: "Aromatic basmati rice cooked with tender chicken pieces",
    image: biryaniImg,
  },
  {
    id: 2,
    name: "Paneer Butter Masala",
    category: "Main Course",
    price: 179,
    desc: "Creamy tomato gravy with soft paneer cubes",
    image: PaneerButterMasala,
  },
  {
    id: 3,
    name: "Vegetable Samosa",
    category: "Starters",
    price: 49,
    desc: "Crispy fried pastry stuffed with spiced potatoes and peas",
    image: VegetableSamosa,
  },
  {
    id: 4,
    name: "Special Thali",
    category: "Main Course",
    price: 249,
    desc: "Traditional Indian platter with multiple curries and bread",
    image: specialVegThali,
  },
  {
    id: 5,
    name: "Gulab Jamun",
    category: "Desserts",
    price: 129,
    desc: "Sweet milk balls in sugar syrup",
    image: Gulabjamun,
  },
  {
    id: 6,
    name: "Butter Naan",
    category: "Main Course",
    price: 59,
    desc: "Soft Indian bread brushed with butter",
    image: ButterNaan,
  },
   {
    id: 7,
    name: "Vanila MilkShake",
    category: "Beverages",
    price: 120,
    desc: "sweet beverage made by blending milk, ice cream",
    image: VanilaMilkShake,
  },
];

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
   const { addToCart } = useCart(); 

  const categories = ["All", "Starters", "Main Course", "Desserts", "Beverages"];

  const filteredDishes = dishes.filter((dish) => {
    const matchesCategory = activeCategory === "All" || dish.category === activeCategory;
    const matchesSearch = dish.name.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div id="menu" className="bg-orange-50 min-h-screen font-[Poppins]">
     
      {/* --- Header Section --- */}
      <div className="text-center py-12">
        <h2 className="text-4xl font-extrabold text-gray-900 mb-3">Our Menu</h2>
        <p className="text-lg text-gray-700 mb-6">
          Discover authentic Indian flavors crafted with love
        </p>

        {/* Search Bar */}
        <div className="flex justify-center">
          <div className="relative w-full max-w-md">
            <FaSearch className="absolute top-3 left-3 text-gray-500" />
            <input
              type="text"
              placeholder="Search for dishes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}//This runs every time the user types something.
              className="pl-10 pr-4 py-2 w-full rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-400 outline-none"
            />
          </div>
        </div>
      </div>

      {/* --- Category Tabs --- */}
      <div className="flex justify-center items-center mb-8">
        <div className="flex rounded-full bg-white shadow-sm overflow-hidden">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}//This means it changes the selected category to whatever you clicked.
              className={`px-6 py-2 font-medium ${
                activeCategory === cat
                  ? "bg-orange-500 text-white"
                  : "bg-white text-gray-700 hover:bg-orange-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* --- Items Count and Filter --- */}
      <div className="flex justify-between px-8 mb-6 text-gray-700">
        <p>Showing {filteredDishes.length} items</p>
        <p className="flex items-center space-x-1">
          <FaFilter /> <span>Category: {activeCategory}</span>
        </p>
      </div>

      {/* --- Menu Grid --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-8 pb-16">
        {filteredDishes.map((dish) => (
          <div
            key={dish.id}
            className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden"
          >
            <div className="relative">
              <img
                src={dish.image}
                alt={dish.name}
                className="w-full h-56 object-cover"
              />
              <span className="absolute top-3 left-3 bg-orange-500 text-white text-sm px-3 py-1 rounded-full">
                {dish.category}
              </span>
            </div>
            <div className="p-5 space-y-2">
              <h3 className="text-lg font-semibold text-gray-800">{dish.name}</h3>
              <p className="text-sm text-gray-600">{dish.desc}</p>
              <div className="flex justify-between items-center mt-3">
                <div>
                  <p className="text-orange-600 font-bold text-lg">₹{dish.price}</p>
                  <p className="text-xs text-gray-500">per serving</p>
                </div>
                <button onClick={() => addToCart(dish)} className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-medium">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* --- Chef's Special Section --- */}
      {/* <div className="bg-orange-100 mx-8 mb-16 rounded-2xl p-10 text-center">
        <h3 className="text-2xl font-bold text-gray-800 mb-3">
          Can't decide what to order?
        </h3>
        <p className="text-gray-600 mb-6">
          Try our chef's special combination meals for the perfect Indian dining
          experience.
        </p>
        <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold">
          View Chef’s Special
        </button>
      </div> */}
    </div>
  );
}
