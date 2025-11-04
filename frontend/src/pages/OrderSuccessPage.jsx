import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FaHome, FaRedo } from "react-icons/fa";

const OrderSuccessPage = () => {
  const navigate = useNavigate();
  const location = useLocation();//Get information about the current page (URL) you are on

  // Get data passed from checkout
  const { orderId, total, paymentMethod } = location.state || {
    orderId: "N/A",
    total: 0,
    paymentMethod: "N/A",
  };

  return (
    <div className="min-h-screen bg-[#FFF7E5] flex flex-col items-center justify-center font-[Poppins] px-4 py-10">
      {/* Card */}
      <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-12 w-full max-w-2xl text-center">
        {/* Success Icon */}
        <div className="w-20 h-20 bg-green-100 text-green-600 flex items-center justify-center rounded-full mx-auto mb-6">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-12 w-12"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-extrabold text-[#4B2E05] mb-2">
          Order Confirmed!
        </h1>
        <p className="text-gray-600 mb-8">
          Thank you for your order. We’re preparing your delicious food right now!
        </p>

        {/* Order details box */}
        <div className="bg-[#FFF4E0] rounded-xl p-6 text-left sm:text-center mb-8 grid sm:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Order ID:</p>
            <p className="font-semibold text-[#4B2E05]">#{orderId}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Estimated Delivery:</p>
            <p className="font-semibold text-[#4B2E05]">25–35 minutes</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Total Amount:</p>
            <p className="font-semibold text-[#FF8B00]">₹{total}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Payment:</p>
            <p className="font-semibold text-[#4B2E05] lowercase">
              {paymentMethod}
            </p>
          </div>
        </div>

        {/* Buttons */}
        <div className="space-y-3">
          <button
            onClick={() => navigate("/#menu")}
            className="w-full bg-[#FF8B00] hover:bg-[#FF7500] text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2"
          >
            <FaRedo /> Order Again
          </button>

          <button
            onClick={() => navigate("/")}
            className="w-full border border-[#FF8B00] text-[#FF8B00] py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-orange-50"
          >
            <FaHome /> Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessPage;
