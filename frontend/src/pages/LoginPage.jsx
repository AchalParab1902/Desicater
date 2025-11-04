import React, { useState } from "react";
import {
  FaEnvelope,
  FaLock,
  FaUser,
  FaStar,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

export default function LoginPage() {
  const [activeTab, setActiveTab] = useState("login"); // "login" or "signup"

  // form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [remember, setRemember] = useState(false);

  // password visibility
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSubmit = async (e) => {
  e.preventDefault();
  if (activeTab === "signup" && password !== confirmPassword) {
  alert("Passwords do not match!");
  return;
}


  try {
    const url = "http://localhost:5000/api/auth/";
    const endpoint = activeTab === "login" ? "login" : "signup";

    const response = await fetch(url + endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include", // ✅ include cookies (important for JWT auth)
      body: JSON.stringify(//This means we are sending some data to the server (in JSON format)....JSON.stringify() converts JavaScript data into a JSON string
        activeTab === "login"
          ? { email, password }
          : { name, email, password }
      ),
    });

    const data = await response.json();

    if (!response.ok) throw new Error(data.message || "Something went wrong");

    // ✅ Set token and user temporarily (for frontend display)
    localStorage.setItem("user", JSON.stringify(data.user));

    // ✅ Show correct success message
    if (activeTab === "signup") {
      alert("Registered successfully! Please login now.");
      setActiveTab("login"); // Switch to login tab automatically
    } else {
      alert("Login successful!");
      window.location.href = "/"; // Redirect to home or dashboard
    }
  } catch (err) {
    alert(err.message);
  }
};




  return (
    <div className="min-h-screen bg-[#FFF5E9] flex flex-col items-center px-6 lg:px-20 py-10">
      {/* Heading Section */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-[#4B2E05]">
          Welcome to <span className="text-orange-600">DesiCater</span>
        </h1>
        <p className="text-gray-600 mt-2 text-lg">
          Sign in to your account or create a new one
        </p>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex flex-col lg:flex-row justify-center items-start gap-10 w-full max-w-6xl">
        {/* LEFT SIDE - FORM BOX */}
        <div className="bg-white w-full lg:w-[45%] rounded-2xl shadow-md p-8 border border-[#f5f0e8]">
          <h2 className="text-2xl font-bold text-center text-[#4B2E05] mb-2">
            Get Started
          </h2>
          <p className="text-center text-gray-600 mb-6">
            Access your account to place orders and track deliveries
          </p>

          {/* Tabs */}
          <div className="flex justify-center bg-[#FFF0D9] rounded-full w-64 mx-auto mb-6 p-1">
            <button
              onClick={() => setActiveTab("login")}
              className={`flex-1 py-2 rounded-full font-semibold transition-all ${
                activeTab === "login"
                  ? "bg-white text-orange-600 shadow-sm"
                  : "text-gray-500"
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setActiveTab("signup")}
              className={`flex-1 py-2 rounded-full font-semibold transition-all ${
                activeTab === "signup"
                  ? "bg-white text-orange-600 shadow-sm"
                  : "text-gray-500"
              }`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Full Name - only for signup */}
            {activeTab === "signup" && (
              <>
                <label className="block text-gray-700 font-medium mb-1">
                  Full Name
                </label>
                <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 mb-4">
                  <FaUser className="text-gray-400 mr-2" />
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full outline-none text-gray-700"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required={activeTab === "signup"}
                  />
                </div>
              </>
            )}

            {/* Email Field */}
            <label className="block text-gray-700 font-medium mb-1">
              Email Address
            </label>
            <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 mb-4">
              <FaEnvelope className="text-gray-400 mr-2" />
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full outline-none text-gray-700"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Password Field */}
            <label className="block text-gray-700 font-medium mb-1">
              Password
            </label>
            <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 mb-4">
              <FaLock className="text-gray-400 mr-2" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="w-full outline-none text-gray-700"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="ml-2 text-gray-500"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            {/* Confirm Password - only for signup */}
            {activeTab === "signup" && (
              <>
                <label className="block text-gray-700 font-medium mb-1">
                  Confirm Password
                </label>
                <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 mb-4">
                  <FaLock className="text-gray-400 mr-2" />
                  <input
                    type={showConfirm ? "text" : "password"}
                    placeholder="Confirm your password"
                    className="w-full outline-none text-gray-700"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required={activeTab === "signup"}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((s) => !s)}
                    className="ml-2 text-gray-500"
                    aria-label={
                      showConfirm ? "Hide confirm password" : "Show confirm password"
                    }
                  >
                    {showConfirm ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </>
            )}

            {/* Remember & Forgot (only on login show Remember) */}
            <div className="flex justify-between items-center text-sm mb-5">
              <label className="flex items-center gap-2 text-gray-600">
                <input
                  type="checkbox"
                  className="accent-orange-500"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                Remember me
              </label>
              {activeTab === "login" ? (
                <a href="#" className="text-orange-500 font-medium hover:underline">
                  Forgot password?
                </a>
              ) : (
                <div />
              )}
            </div>

            {/* Primary Action Button */}
            <button
              type="submit"
              className="w-full bg-[#FF8B00] hover:bg-[#FF7500] text-white font-semibold py-3 rounded-lg shadow-md transition-all"
            >
              {activeTab === "login" ? "Sign In" : "Create Account"}
            </button>
          </form>

          {/* Demo Credentials */}
          

          <p className="text-xs text-gray-400 text-center mt-3">
            By continuing, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>

        {/* RIGHT SIDE - IMAGE SECTION (unchanged) */}
        <div className="relative lg:w-[50%] flex justify-center mt-24">
          <img
            src="/Login.jpg"
            alt="Indian Food"
            className="rounded-2xl shadow-xl w-full max-w-lg object-cover"
          />

          {/* Top Badge */}
          <div className="absolute top-4 right-4 bg-white shadow-md rounded-xl px-6 py-3 text-center">
            <h3 className="text-orange-600 text-2xl font-bold">5000+</h3>
            <p className="text-gray-600 text-sm">Happy Customers</p>
          </div>

          {/* Bottom Badge */}
          <div className="absolute bottom-6 left-6 bg-[#FF8B00] text-white rounded-xl px-3 py-2 flex flex-col items-center shadow-lg">
            <div className="flex items-center gap-1">
              <FaStar className="text-yellow-300" />
              <span className="font-bold text-lg">4.9★</span>
            </div>
            <p className="text-xs font-medium">Rating</p>
          </div>

          {/* Text Overlay */}
          <div className="absolute bottom-20 left-8 text-white drop-shadow-md">
            <h2 className="text-2xl font-bold leading-snug">
              Authentic Indian Flavors
            </h2>
            <p className="text-sm font-light mt-1">
              Join thousands of food lovers who trust DesiCater for authentic Indian cuisine
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
