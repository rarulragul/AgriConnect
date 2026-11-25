import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  ShieldCheck,
  CreditCard,
  Truck,
  MapPin,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Lock,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { orderService } from '../services/orderService';
import LoadingSpinner from '../components/LoadingSpinner';

export default function CheckoutPage() {
  const { cart, cartSubtotal, cartCount, clearCart } = useCart();
  const { user, isAuthenticated, isBuyer } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  // Shipping address form
  const [fullName, setFullName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [street, setStreet] = useState(user?.address?.street || '');
  const [city, setCity] = useState(user?.address?.city || '');
  const [state, setState] = useState(user?.address?.state || '');
  const [zipCode, setZipCode] = useState(user?.address?.zipCode || '');
  const [notes, setNotes] = useState('');

  // Payment method
  const [paymentMethod, setPaymentMethod] = useState('COD'); // 'COD' | 'Simulated_Online' | 'UPI_Test'

  useEffect(() => {
    if (!isAuthenticated || !isBuyer) {
      toast.error('Please log in with a buyer account to checkout');
      navigate('/login');
    }
  }, [isAuthenticated, isBuyer]);

  const items = cart?.items || [];
  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto py-20 px-4 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-800">Your cart is empty</h2>
        <p className="text-xs text-slate-500">Please add items to your cart before proceeding to checkout.</p>
        <Link
          to="/marketplace"
          className="inline-block bg-emerald-600 text-white font-bold px-5 py-2.5 rounded-xl text-xs"
        >
          Browse Marketplace
        </Link>
      </div>
    );
  }

  const shippingPrice = cartSubtotal >= 1000 ? 0 : 50;
  const taxPrice = Math.round(cartSubtotal * 0.05 * 100) / 100;
  const totalPrice = Math.round((cartSubtotal + shippingPrice + taxPrice) * 100) / 100;

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (!fullName || !phone || !street || !city || !state || !zipCode) {
      toast.error('Please fill in complete delivery details');
      return;
    }

    try {
      setLoading(true);

      const orderPayload = {
        items: items.map((i) => ({
          product: i.product._id,
          quantity: i.quantity,
        })),
        shippingAddress: {
          fullName,
          phone,
          street,
          city,
          state,
          zipCode,
          country: 'India',
        },
        paymentMethod,
        notes,
      };

      const res = await orderService.createOrder(orderPayload);
      if (res.success && res.order) {
        toast.success('Order placed successfully!');
        navigate(`/orders/${res.order._id}`);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-black text-slate-900">Secure Checkout</h1>
        <p className="text-slate-500 text-xs mt-1">
          Complete delivery information and choose your payment method
        </p>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Column: Delivery and Payment Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Shipping Address Section */}
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <MapPin className="w-5 h-5 text-emerald-600" />
              <h2 className="font-bold text-slate-900 text-base">Delivery Address</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Recipient Name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Contact Phone *</label>
                <input
                  type="tel"
                  required
                  placeholder="10-digit mobile number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Street Address / House / Flat *</label>
              <input
                type="text"
                required
                placeholder="e.g. Flat 304, Palm Grove Towers, Outer Ring Road"
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">City / District *</label>
                <input
                  type="text"
                  required
                  placeholder="City"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">State *</label>
                <input
                  type="text"
                  required
                  placeholder="State"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Postal / ZIP Code *</label>
                <input
                  type="text"
                  required
                  placeholder="PIN code"
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Delivery Notes (Optional)</label>
              <textarea
                rows={2}
                placeholder="Special delivery instructions, gate code, landmark..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white"
              />
            </div>
          </div>

          {/* Payment Method Section */}
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <CreditCard className="w-5 h-5 text-emerald-600" />
              <h2 className="font-bold text-slate-900 text-base">Payment Method</h2>
            </div>

            <div className="space-y-3">
              {/* COD Option */}
              <label
                className={`flex items-start gap-3.5 p-4 rounded-2xl border cursor-pointer transition-all ${
                  paymentMethod === 'COD'
                    ? 'border-emerald-600 bg-emerald-50/50 ring-2 ring-emerald-500/20'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'COD'}
                  onChange={() => setPaymentMethod('COD')}
                  className="mt-1 text-emerald-600 focus:ring-emerald-500"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-slate-900">Cash on Delivery (COD)</span>
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded">
                      Standard
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Pay in cash or UPI QR upon inspecting the fresh harvest delivered to your doorstep.
                  </p>
                </div>
              </label>

              {/* Simulated Online Card / Gateway */}
              <label
                className={`flex items-start gap-3.5 p-4 rounded-2xl border cursor-pointer transition-all ${
                  paymentMethod === 'Simulated_Online'
                    ? 'border-emerald-600 bg-emerald-50/50 ring-2 ring-emerald-500/20'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'Simulated_Online'}
                  onChange={() => setPaymentMethod('Simulated_Online')}
                  className="mt-1 text-emerald-600 focus:ring-emerald-500"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-slate-900">Simulated Online Payment (Test Mode Sandbox)</span>
                    <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded">
                      Instant Simulation
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Safe testing sandbox. Confirms payment immediately with simulated transaction reference. No real card charged.
                  </p>
                </div>
              </label>

              {/* UPI Test Simulation */}
              <label
                className={`flex items-start gap-3.5 p-4 rounded-2xl border cursor-pointer transition-all ${
                  paymentMethod === 'UPI_Test'
                    ? 'border-emerald-600 bg-emerald-50/50 ring-2 ring-emerald-500/20'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'UPI_Test'}
                  onChange={() => setPaymentMethod('UPI_Test')}
                  className="mt-1 text-emerald-600 focus:ring-emerald-500"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-slate-900">Simulated Instant UPI Test</span>
                    <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded">
                      UPI Sandbox
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Simulates instant UPI transfer from phone apps (GPay / PhonePe / Paytm).
                  </p>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Right Column: Order Review & Confirmation */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-5">
          <h2 className="font-black text-slate-900 text-base">Review Items ({cartCount})</h2>

          {/* Mini item list */}
          <div className="divide-y divide-slate-100 max-h-60 overflow-y-auto pr-1">
            {items.map((item) => (
              <div key={item._id || item.product._id} className="py-2.5 flex items-center gap-3 text-xs">
                <img
                  src={item.product?.images?.[0] || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=100&q=80'}
                  alt=""
                  className="w-10 h-10 rounded-lg object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-slate-800 truncate">{item.product?.title}</p>
                  <p className="text-[11px] text-slate-400">
                    {item.quantity} {item.product?.unit} × ₹{item.product?.price}
                  </p>
                </div>
                <span className="font-bold text-slate-900">₹{(item.product?.price || 0) * item.quantity}</span>
              </div>
            ))}
          </div>

          <div className="space-y-2.5 text-xs border-t border-slate-100 pt-3">
            <div className="flex justify-between text-slate-600">
              <span>Items Total</span>
              <span className="font-bold text-slate-800">₹{cartSubtotal}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Direct Logistics Fee</span>
              <span className="font-bold text-slate-800">
                {shippingPrice === 0 ? <span className="text-emerald-600">FREE</span> : `₹${shippingPrice}`}
              </span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>GST & Verification (5%)</span>
              <span className="font-bold text-slate-800">₹{taxPrice}</span>
            </div>
            <div className="border-t border-slate-100 pt-3 flex justify-between text-sm font-black text-slate-900">
              <span>Final Total</span>
              <span className="text-emerald-700 text-base">₹{totalPrice}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl text-xs shadow-md shadow-emerald-600/25 transition-all flex items-center justify-center gap-2 active:scale-98 disabled:opacity-50"
          >
            <Lock className="w-4 h-4" />
            <span>{loading ? 'Processing Order...' : `Place Order (₹${totalPrice})`}</span>
          </button>

          <p className="text-[11px] text-slate-400 text-center leading-relaxed">
            By placing this order you agree that stock will be reserved directly from the local farmers.
          </p>
        </div>
      </form>
    </div>
  );
}
