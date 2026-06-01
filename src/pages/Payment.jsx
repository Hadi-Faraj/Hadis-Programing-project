import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Payment = () => {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('credit');

  const handlePayment = (e) => {
    e.preventDefault();
    console.log('Processing payment...');
    // Add success routing here later
  };

  return (
    <div className="min-h-screen bg-[#111111] text-gray-300 font-sans pb-20">
      
      {/* Minimal Header / Breadcrumb */}
      <div className="border-b border-white/5 bg-[#161616]">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <Link to="/" className="text-2xl font-serif text-white tracking-[0.3em] uppercase block mb-6 hover:text-[#d4af37] transition-colors w-max">
            A U R A
          </Link>
          <div className="flex items-center text-[10px] tracking-[0.2em] uppercase font-semibold text-gray-500 space-x-3">
            <span className="text-[#d4af37]">Cart</span>
            <span>/</span>
            <span className="text-[#d4af37]">Information</span>
            <span>/</span>
            <span className="text-white">Payment</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pt-12 flex flex-col lg:flex-row gap-16">
        
        {/* Left Column: Checkout Form */}
        <div className="flex-1">
          <form onSubmit={handlePayment}>
            
            {/* Contact Section */}
            <div className="mb-12">
              <h2 className="text-xl font-serif text-white mb-6 tracking-wide flex items-center justify-between">
                Contact
                <span className="text-[11px] font-sans text-gray-500 tracking-widest uppercase">Already have an account? <Link to="/login" className="text-[#d4af37] hover:underline">Log in</Link></span>
              </h2>
              <div className="relative">
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full bg-[#1a1a1a] border border-[#333] rounded-lg px-4 py-4 text-sm focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] text-white transition-all placeholder-[#555]"
                  required
                />
              </div>
            </div>

            {/* Shipping Section */}
            <div className="mb-12">
              <h2 className="text-xl font-serif text-white mb-6 tracking-wide">Shipping Address</h2>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="First Name" className="w-full bg-[#1a1a1a] border border-[#333] rounded-lg px-4 py-4 text-sm focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] text-white transition-all placeholder-[#555]" required />
                  <input type="text" placeholder="Last Name" className="w-full bg-[#1a1a1a] border border-[#333] rounded-lg px-4 py-4 text-sm focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] text-white transition-all placeholder-[#555]" required />
                </div>
                <input type="text" placeholder="Street Address" className="w-full bg-[#1a1a1a] border border-[#333] rounded-lg px-4 py-4 text-sm focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] text-white transition-all placeholder-[#555]" required />
                <input type="text" placeholder="Apartment, suite, etc. (optional)" className="w-full bg-[#1a1a1a] border border-[#333] rounded-lg px-4 py-4 text-sm focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] text-white transition-all placeholder-[#555]" />
                <div className="grid grid-cols-3 gap-4">
                  <input type="text" placeholder="City" className="w-full bg-[#1a1a1a] border border-[#333] rounded-lg px-4 py-4 text-sm focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] text-white transition-all placeholder-[#555] col-span-1" required />
                  <select className="w-full bg-[#1a1a1a] border border-[#333] rounded-lg px-4 py-4 text-sm focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] text-white transition-all col-span-1 appearance-none">
                    <option>United States</option>
                    <option>United Kingdom</option>
                    <option>Canada</option>
                    <option>Lebanon</option>
                  </select>
                  <input type="text" placeholder="ZIP Code" className="w-full bg-[#1a1a1a] border border-[#333] rounded-lg px-4 py-4 text-sm focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] text-white transition-all placeholder-[#555] col-span-1" required />
                </div>
              </div>
            </div>

            {/* Payment Section */}
            <div className="mb-10">
              <h2 className="text-xl font-serif text-white mb-2 tracking-wide">Payment</h2>
              <p className="text-xs text-gray-500 mb-6">All transactions are secure and encrypted.</p>
              
              <div className="border border-[#333] rounded-lg overflow-hidden bg-[#1a1a1a]">
                {/* Credit Card Option */}
                <div className="p-4 border-b border-[#333] bg-[#222]">
                  <label className="flex items-center cursor-pointer">
                    <input type="radio" name="payment" checked={paymentMethod === 'credit'} onChange={() => setPaymentMethod('credit')} className="w-4 h-4 text-[#d4af37] bg-black border-[#555] focus:ring-[#d4af37]" />
                    <span className="ml-3 text-sm font-semibold text-white">Credit Card</span>
                    <div className="ml-auto flex gap-1">
                      {/* Fake Card Icons */}
                      <div className="w-8 h-5 bg-[#333] rounded flex items-center justify-center text-[8px] font-bold text-white">VISA</div>
                      <div className="w-8 h-5 bg-[#333] rounded flex items-center justify-center text-[8px] font-bold text-white">MC</div>
                    </div>
                  </label>
                </div>
                
                {/* Card Details (Only shows if credit is selected) */}
                {paymentMethod === 'credit' && (
                  <div className="p-6 bg-[#161616] space-y-4">
                    <input type="text" placeholder="Card Number" className="w-full bg-[#1a1a1a] border border-[#333] rounded-lg px-4 py-4 text-sm focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] text-white transition-all placeholder-[#555] tracking-widest" required />
                    <div className="grid grid-cols-2 gap-4">
                      <input type="text" placeholder="Expiration date (MM/YY)" className="w-full bg-[#1a1a1a] border border-[#333] rounded-lg px-4 py-4 text-sm focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] text-white transition-all placeholder-[#555]" required />
                      <input type="text" placeholder="Security code (CVC)" className="w-full bg-[#1a1a1a] border border-[#333] rounded-lg px-4 py-4 text-sm focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] text-white transition-all placeholder-[#555]" required />
                    </div>
                    <input type="text" placeholder="Name on card" className="w-full bg-[#1a1a1a] border border-[#333] rounded-lg px-4 py-4 text-sm focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] text-white transition-all placeholder-[#555]" required />
                  </div>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-3 bg-[#d4af37] hover:bg-[#c29f2f] text-black font-bold tracking-[0.15em] uppercase py-5 rounded-lg transition-colors text-sm shadow-[0_0_20px_rgba(212,175,55,0.2)]"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Pay Now
            </button>
            <div className="text-center mt-4 text-[10px] text-gray-600 uppercase tracking-widest">
              By placing your order, you agree to our Terms of Service.
            </div>
          </form>
        </div>

        {/* Right Column: Order Summary (Sticky) */}
        <div className="w-full lg:w-[420px]">
          <div className="bg-[#161616] border border-[#333] rounded-xl p-6 lg:sticky lg:top-8">
            <h2 className="text-lg font-serif text-white mb-6 border-b border-[#333] pb-4">Order Summary</h2>
            
            {/* Mock Cart Items */}
            <div className="space-y-4 mb-6 border-b border-[#333] pb-6">
              
              {/* Item 1 */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-20 bg-[#222] rounded flex-shrink-0 relative border border-[#333]">
                  {/* Badge */}
                  <span className="absolute -top-2 -right-2 bg-gray-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">1</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-sm text-white font-medium">Signature Wool Overcoat</h3>
                  <p className="text-xs text-gray-500 mt-1">Midnight Black / M</p>
                </div>
                <div className="text-sm text-white font-medium">$450.00</div>
              </div>

              {/* Item 2 */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-20 bg-[#222] rounded flex-shrink-0 relative border border-[#333]">
                  <span className="absolute -top-2 -right-2 bg-gray-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">1</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-sm text-white font-medium">Cashmere Turtleneck</h3>
                  <p className="text-xs text-gray-500 mt-1">Ivory / L</p>
                </div>
                <div className="text-sm text-white font-medium">$185.00</div>
              </div>

            </div>

            {/* Discount Code */}
            <div className="flex gap-2 mb-6 border-b border-[#333] pb-6">
              <input type="text" placeholder="Discount code" className="flex-1 bg-[#1a1a1a] border border-[#333] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#d4af37] text-white placeholder-[#555]" />
              <button className="bg-[#333] hover:bg-[#444] text-white px-4 rounded-lg text-sm font-semibold transition-colors">Apply</button>
            </div>

            {/* Totals */}
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-gray-400">
                <span>Subtotal</span>
                <span className="text-white">$635.00</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Shipping</span>
                <span className="text-white">Free</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Estimated taxes</span>
                <span className="text-white">$44.45</span>
              </div>
            </div>

            <div className="flex justify-between text-xl font-serif text-white mt-6 pt-6 border-t border-[#333]">
              <span>Total</span>
              <span className="text-[#d4af37]"><span className="text-sm text-gray-500 mr-2 font-sans">USD</span>$679.45</span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Payment;