import React from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaTrash } from "react-icons/fa";
import { useCart } from "../context/CartContext";

const CartPage = () => {
  const navigate = useNavigate();
  const { cartItems, cartCount, cartTotal, addToCart, decreaseQuantity, removeFromCart } = useCart();

  // Delivery & tax details (you can adjust)
  const deliveryFee = cartCount > 0 ? 40 : 0;
  const tax = Math.round(cartTotal * 0.05);
  const total = cartTotal + deliveryFee + tax;

  if (cartCount === 0) {
    // Empty cart view
    return (
      <div className="min-h-screen bg-[#FFF2DC] flex flex-col items-center justify-center px-4 py-10">
        <div className="flex flex-col items-center text-center">
          <h1 className="text-4xl font-extrabold text-[#4B2E05] mb-4">Your cart is empty</h1>
          <p className="text-gray-600 max-w-md mb-8">
            Looks like you haven’t added any delicious items to your cart yet. Let’s fix that!
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => navigate("/#menu")}
              className="flex items-center justify-center gap-2 bg-[#FF8B00] text-white px-6 py-3 rounded-md font-semibold hover:bg-[#FF7500] transition"
            >
              🥗 Browse Menu
            </button>
            <button
              onClick={() => navigate("/")}
              className="flex items-center justify-center gap-2 border border-orange-400 text-orange-600 px-6 py-3 rounded-md font-semibold hover:bg-orange-50 transition"
            >
              <FaArrowLeft /> Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Non-empty cart view
  return (
    <div className="min-h-screen bg-[#FFF2DC] p-10 font-[Poppins]">
      <h1 className="text-4xl font-extrabold text-[#4B2E05] mb-2">Your Cart</h1>
      <p className="text-gray-600 mb-8">{cartCount} item{cartCount > 1 ? "s" : ""} in your cart</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row justify-between items-center bg-white rounded-xl shadow p-5"
            >
              <div className="flex items-center gap-4">
                <img src={item.image} alt={item.name} className="w-24 h-24 rounded-lg object-cover" />
                <div>
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                  <p className="text-sm text-gray-600">{item.desc || "Delicious Indian dish"}</p>
                  <span className="inline-block bg-orange-100 text-orange-700 text-xs font-medium px-3 py-1 rounded-full mt-2">
                    {item.category}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-6 mt-4 sm:mt-0">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => decreaseQuantity(item.id)}
                    className="bg-[#FFF2DC] border border-gray-300 w-8 h-8 rounded-lg font-bold text-lg"
                  >
                    −
                  </button>
                  <span className="text-lg font-medium">{item.quantity}</span>
                  <button
                    onClick={() => addToCart(item)}
                    className="bg-[#FFF2DC] border border-gray-300 w-8 h-8 rounded-lg font-bold text-lg"
                  >
                    +
                  </button>
                </div>
                <p className="text-[#FF8B00] font-bold text-lg">₹{item.price * item.quantity}</p>
                <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700">
                  <FaTrash />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Order Summary */}
        <div className="bg-white rounded-xl shadow p-6 h-fit">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            🧾 Order Summary
          </h2>

          {cartItems.map((item) => (
            <div key={item.id} className="flex justify-between text-gray-700 mb-2">
              <p>{item.name} × {item.quantity}</p>
              <p>₹{item.price * item.quantity}</p>
            </div>
          ))}

          <hr className="my-3" />

          <div className="flex justify-between text-gray-800 mb-1">
            <p>Subtotal</p>
            <p>₹{cartTotal}</p>
          </div>
          <div className="flex justify-between text-gray-800 mb-1">
            <p>Delivery Fee</p>
            <p>₹{deliveryFee}</p>
          </div>
          <div className="flex justify-between text-gray-800 mb-3">
            <p>Tax (5%)</p>
            <p>₹{tax}</p>
          </div>

          <div className="bg-[#FFF8E1] text-[#C47F00] p-3 rounded-lg text-sm mb-4">
            💡 Add ₹{Math.max(0, 500 - total)} more for free delivery!
          </div>

          <div className="flex justify-between font-bold text-xl mb-4">
            <p>Total</p>
            <p className="text-[#FF8B00]">₹{total}</p>
          </div>

          <button onClick={() => navigate("/checkout")} className="w-full bg-[#FF8B00] hover:bg-[#FF7500] text-white py-3 rounded-lg font-semibold mb-3">
            Proceed to Checkout
          </button>

          <p className="text-gray-500 text-sm text-center">
            🚚 Estimated delivery: 25–35 minutes
            <br />
            💵 Cash on delivery available
          </p>

          <button
            onClick={() => navigate("/")}
            className="flex items-center justify-center gap-2 border border-orange-400 text-orange-600 px-6 py-3 rounded-md font-semibold hover:bg-orange-50 transition mt-6 w-full"
          >
            <FaArrowLeft /> Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
