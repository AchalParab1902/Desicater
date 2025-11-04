// src/pages/CheckoutPage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaRegClock, FaLock, FaPhoneAlt } from "react-icons/fa";
import { useCart } from "../context/CartContext";

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cartItems, cartTotal, clearCart } = useCart();

  const deliveryFee = cartItems.length > 0 ? 40 : 0;
  const tax = Math.round(cartTotal * 0.05);
  const total = cartTotal + deliveryFee + tax;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    landmark: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
  // conditional payment fields
  const [card, setCard] = useState({ number: "", name: "", exp: "", cvv: "" });
  const [upiId, setUpiId] = useState("");
  const [agreeTOS, setAgreeTOS] = useState(true);

  const handleChange = (e) =>
    setFormData((s) => ({ ...s, [e.target.name]: e.target.value }));

 const handlePlaceOrder = () => {
  if (!formData.phone.trim() || !formData.address.trim()) {
    alert("Please enter phone number and delivery address.");
    return;
  }

  const orderId = "DC" + Math.random().toString(36).substring(2, 8).toUpperCase();

  navigate("/order-success", {
    state: {
      orderId,
      total,
      paymentMethod,
    },
  });
};


  return (
    <div className="min-h-screen bg-[#FFF2DC] font-[Poppins] p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-4xl font-extrabold text-[#4B2E05]">Checkout</h1>
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/cart")}
            className="flex items-center gap-2 bg-[#FF8B00] text-white px-4 py-2 rounded-md hover:bg-[#FF7500] transition"
          >
            <FaArrowLeft /> Back to Cart
          </button>
        </div>
      </div>

      <p className="text-gray-600 mb-8 text-lg">Complete your order details</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT: Delivery Info + Payment Method */}
        <div className="lg:col-span-2 space-y-6">
          {/* Delivery Info */}
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-bold mb-6 text-[#4B2E05] flex items-center gap-2">
              📦 Delivery Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold mb-1">Full Name *</label>
                <input
                  className="w-full border rounded-lg px-4 py-2 bg-gray-100"
                  name="name"
                  value={formData.name}
                   onChange={handleChange}
                  placeholder="Enter Full Name"
                 
                  
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  className="w-full border rounded-lg px-4 py-2"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">Email Address</label>
                <input
                  className="w-full border rounded-lg px-4 py-2 bg-gray-100"
                  name="email"
                  value={formData.email}
                   onChange={handleChange}
                  placeholder="Enter Email address"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-semibold mb-1">Delivery Address *</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter your complete address"
                  className="w-full border rounded-lg px-4 py-2 h-24 resize-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-semibold mb-1">Landmark (Optional)</label>
                <input
                  name="landmark"
                  value={formData.landmark}
                  onChange={handleChange}
                  placeholder="Nearby landmark for easy delivery"
                  className="w-full border rounded-lg px-4 py-2"
                />
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-bold mb-4 text-[#4B2E05] flex items-center gap-2">💳 Payment Method</h2>

            <label className="block text-sm text-gray-700 mb-2">Select payment method</label>
            <div className="relative">
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full border rounded-lg px-4 py-3 appearance-none"
              >
                <option>Cash on Delivery</option>
                <option>Credit/Debit Card</option>
                <option>UPI Payment</option>
                <option>Digital Wallet</option>
              </select>
              {/* arrow */}
              <div className="pointer-events-none absolute right-3 top-3 text-gray-400">▾</div>
            </div>

            {/* conditional payment details */}
            <div className="mt-4">
              {paymentMethod === "Credit/Debit Card" && (
                <div className="space-y-3">
                  <input
                    placeholder="Cardholder name"
                    value={card.name}
                    onChange={(e) => setCard((s) => ({ ...s, name: e.target.value }))}
                    className="w-full border rounded-lg px-4 py-2"
                  />
                  <input
                    placeholder="Card number (xxxx xxxx xxxx xxxx)"
                    value={card.number}
                    onChange={(e) => setCard((s) => ({ ...s, number: e.target.value }))}
                    className="w-full border rounded-lg px-4 py-2"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      placeholder="MM/YY"
                      value={card.exp}
                      onChange={(e) => setCard((s) => ({ ...s, exp: e.target.value }))}
                      className="w-full border rounded-lg px-4 py-2"
                    />
                    <input
                      placeholder="CVV"
                      value={card.cvv}
                      onChange={(e) => setCard((s) => ({ ...s, cvv: e.target.value }))}
                      className="w-full border rounded-lg px-4 py-2"
                    />
                  </div>
                </div>
              )}

              {paymentMethod === "UPI Payment" && (
                <div className="space-y-3">
                  <input
                    placeholder="example@bank or example@upi"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="w-full border rounded-lg px-4 py-2"
                  />
                  <p className="text-sm text-gray-500">
                    After placing order you will be redirected (or receive instructions) to complete UPI payment.
                  </p>
                </div>
              )}

              {paymentMethod === "Digital Wallet" && (
                <div className="space-y-2">
                  <p className="text-sm text-gray-600">Select your wallet at payment step (Paytm / PhonePe / Google Pay).</p>
                </div>
              )}

              {paymentMethod === "Cash on Delivery" && (
                <div className="text-sm text-gray-600">Pay with cash to the delivery partner. Exact change appreciated 😊</div>
              )}
            </div>

            {/* order notes */}
            <div className="mt-6">
              <label className="block text-sm font-semibold mb-2">Order notes (optional)</label>
              <textarea placeholder="Any special requests (e.g., less spicy, extra sauce)" className="w-full border rounded-lg px-4 py-2 h-24 resize-none"></textarea>
            </div>
          </div>
        </div>

        {/* RIGHT: Order Summary */}
        <aside className="bg-white p-6 rounded-xl shadow-lg h-fit">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-[#4B2E05]">🧾 Order Summary</h2>

          <div className="space-y-2 mb-3">
            {cartItems.map((it) => (
              <div key={it.id} className="flex justify-between text-gray-700">
                <div>
                  <p className="font-medium">{it.name}</p>
                  <p className="text-sm text-gray-500">₹{it.price} × {it.quantity}</p>
                </div>
                <p className="font-semibold">₹{it.price * it.quantity}</p>
              </div>
            ))}
          </div>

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

          <div className="flex justify-between font-bold text-xl mb-6">
            <p>Total</p>
            <p className="text-[#FF8B00]">₹{total}</p>
          </div>

          <div className="mb-4">
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" checked={agreeTOS} onChange={() => setAgreeTOS(!agreeTOS)} className="w-4 h-4" />
              <span className="text-sm text-gray-600">I agree to the terms & conditions</span>
            </label>
          </div>

          <button
            disabled={!agreeTOS}
            onClick={handlePlaceOrder}
            className={`w-full py-3 rounded-lg font-semibold text-white ${agreeTOS ? "bg-[#FF8B00] hover:bg-[#FF7500]" : "bg-gray-300 cursor-not-allowed"}`}
          >
            Place Order – ₹{total}
          </button>

          <div className="mt-4 text-gray-500 text-sm space-y-2">
            <div className="flex items-center gap-2"><FaRegClock /> Estimated delivery: 25–35 minutes</div>
            <div className="flex items-center gap-2"><FaLock /> Your order and payment details are secure</div>
            <div className="flex items-center gap-2"><FaPhoneAlt /> You'll receive order updates via SMS</div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default CheckoutPage;
