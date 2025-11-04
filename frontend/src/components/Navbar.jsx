import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { useCart } from "../context/CartContext"; 

export default function Navbar() {
  const { cartCount } = useCart();
  const [user, setUser] = useState(null); //user → Stores the logged-in user’s info (like name and email).setUser → Function used to change the user value.
  const navigate = useNavigate();//useNavigate() → Used to redirect to another page after logout.

  //  When navbar loads, check if user is logged in
  useEffect(() => { //runs the code inside once when the Navbar appears on the page.
      fetch("http://localhost:5000/api/auth/me", {
        method: "GET",
        credentials: "include",//makes the browser send cookies (your auth token) with the request.
      })
        .then((res) => res.json()) //Turns the response into JSON so we can use the data.
        .then((data) => {
          if (data.user) setUser(data.user);
        }) //If the response contains data.user, store that object into user.
        .catch((err) => console.error("Fetch user error:", err));

  }, []);

  // ✅ Logout function
  const handleLogout = async () => {
    await fetch("http://localhost:5000/api/auth/logout", {
      method: "POST",
      credentials: "include",
    });
    Cookies.remove("token");
    setUser(null);
    navigate("/login"); //Redirects the user to the /login page after logout. Ends the handleLogout function.
  };

  return (
    <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-8 py-4 shadow-md bg-white z-50">
      {/* Logo */}
      <Link
        to="/"
        className="flex items-center gap-2 text-orange-500 font-extrabold text-2xl cursor-pointer"
      >
        🍴 DesiCater
      </Link>

      {/* Center Links */}
      <ul className="flex gap-8 text-gray-800 font-medium">
        <li className="hover:text-orange-500 transition">
          <a href="#hero">🏠 Home</a>
        </li>
        <li className="hover:text-orange-500 transition">
          <a href="#why-choose">🍽️ Why Choose DesiCater?</a>
        </li>
        <li className="hover:text-orange-500 transition">
          <a href="#about-us">📖 About Us</a>
        </li>
        <li className="hover:text-orange-500 transition">
          <a href="#menu">🥗 Menu</a>
        </li>
        <li  className="hover:text-orange-500 transition">
          <Link to="/Cart">🛒 Cart {cartCount > 0 && <span>{cartCount}</span>}  </Link> 
        </li>
      </ul>

      {/* Right Side (Login or Welcome) */}
      {user ? (
        <div className="flex items-center gap-4">
          <span className="text-gray-700 font-medium">
            Welcome, <span className="text-orange-500 font-semibold">{user.name}</span>
          </span>
          <button
            onClick={handleLogout}
            className="text-gray-700 font-medium hover:text-orange-600 transition"
          >
            Logout
          </button>
        </div>
      ) : (
        <Link
          to="/login"
          className="bg-orange-500 text-white px-5 py-2 rounded-md hover:bg-orange-600 transition font-semibold"
        >
          Login
        </Link>
      )}
    </nav>
  );
}
