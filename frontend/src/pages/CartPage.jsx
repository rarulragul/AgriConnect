import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShieldCheck,
  Truck,
  RotateCcw,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import LoadingSpinner from '../components/LoadingSpinner';

export default function CartPage() {
  const { cart, cartCount, cartSubtotal, loading, updateQuantity, removeFromCart, clearCart } = useCart();
  const { isAuthenticated, isBuyer } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const handleUpdate = async (productId, currentQty, delta) => {
    const nextQty = currentQty + delta;
    try {
      if (nextQty <= 0) {
        await removeFromCart(productId);
        toast.info('Item removed from cart');
      } else {
        await updateQuantity(productId, nextQty);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not update item');
    }
  };

  const handleRemove = async (productId) => {
    try {
      await removeFromCart(productId);
      toast.info('Item removed');
    } catch (error) {
      toast.error('Failed to remove item');
    }
  };

  if (!isAuthenticated || !isBuyer) {
    return (
      <div className="max-w-2xl mx-auto py-20 px-4 text-center space-y-4">
        <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-black text-slate-800">Please Sign In to Access Your Cart</h2>
        <p className="text-xs text-slate-500 max-w-sm mx-auto">
          Sign in or create a Buyer account to add farm produce, manage quantities, and place direct orders.
        </p>
        <Link
          to="/login"
          className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-2.5 rounded-xl text-xs shadow-md transition-all"
        >
          Sign In Now
        </Link>
      </div>
    );
  }

  if (loading) {
    return <LoadingSpinner text="Loading your fresh cart..." />;
  }

  const items = cart.items || [];
  const freeShippingThreshold = 1000;
  const shippingFee = cartSubtotal >= freeShippingThreshold || cartSubtotal === 0 ? 0 : 50;
  const estimatedTax = Math.round(cartSubtotal * 0.05 * 100) / 100;
  const grandTotal = Math.round((cartSubtotal + shippingFee + estimatedTax) * 100) / 100;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-black text-slate-900">Your Shopping Cart</h1>
        <p className="text-slate-500 text-xs mt-1">Review your selected farm produce and quantities</p>
      </div>

      {items.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200/80 p-12 text-center space-y-4 shadow-sm max-w-lg mx-auto">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-800">Your cart is currently empty</h3>
          <p className="text-xs text-slate-500">
            Discover farm fresh fruits, organic vegetables, grains, and dairy straight from local growers.
          </p>
          <Link
            to="/marketplace"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs shadow-md transition-all"
          >
            <span>Browse Marketplace</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Items List */}
          <div className="lg:col-span-2 space-y-4">
            {/* Free shipping progress banner */}
            <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 flex items-center gap-3">
              <Truck className="w-5 h-5 text-emerald-600 shrink-0" />
              <div className="flex-1 text-xs">
                {cartSubtotal >= freeShippingThreshold ? (
                  <span className="font-bold text-emerald-800">
                    Congratulations! You qualify for Free Farm-to-Door Delivery!
                  </span>
                ) : (
                  <span className="text-slate-700">
                    Add <span className="font-bold text-emerald-700">₹{freeShippingThreshold - cartSubtotal}</span> more to unlock <span className="font-bold">Free Delivery</span>!
                  </span>
                )}
              </div>
            </div>

            {/* Cart Items Cards */}
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs divide-y divide-slate-100 overflow-hidden">
              {items.map((item) => {
                const p = item.product;
                if (!p) return null;

                const itemTotal = (p.price || item.price) * item.quantity;
                const imgSrc =
                  p.images && p.images.length > 0
                    ? p.images[0]
                    : 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=200&q=80';

                return (
                  <div key={item._id || p._id} className="p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4">
                    {/* Thumbnail */}
                    <img
                      src={imgSrc}
                      alt={p.title}
                      className="w-20 h-20 rounded-2xl object-cover shrink-0 border border-slate-100"
                    />

                    {/* Info */}
                    <div className="flex-1 min-w-0 text-center sm:text-left">
                      <Link
                        to={`/products/${p._id}`}
                        className="font-bold text-slate-800 text-sm hover:text-emerald-700 truncate block"
                      >
                        {p.title}
                      </Link>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Farmer: {p.farmer?.farmDetails?.farmName || p.farmer?.name || 'Local Farm'}
                      </p>
                      <div className="flex items-center justify-center sm:justify-start gap-2 mt-1">
                        <span className="text-xs font-bold text-emerald-700">₹{p.price || item.price}</span>
                        <span className="text-[11px] text-slate-400">/ {p.unit}</span>
                      </div>
                    </div>

                    {/* Quantity controls */}
                    <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50">
                      <button
                        onClick={() => handleUpdate(p._id, item.quantity, -1)}
                        className="p-1.5 text-slate-600 hover:text-emerald-700"
                        title="Decrease"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-xs font-bold text-slate-800">{item.quantity}</span>
                      <button
                        onClick={() => handleUpdate(p._id, item.quantity, 1)}
                        disabled={item.quantity >= p.stock}
                        className="p-1.5 text-slate-600 hover:text-emerald-700 disabled:opacity-40"
                        title="Increase"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Total & Delete */}
                    <div className="flex items-center gap-4 shrink-0">
                      <span className="font-extrabold text-slate-900 text-sm w-16 text-right">
                        ₹{itemTotal}
                      </span>
                      <button
                        onClick={() => handleRemove(p._id)}
                        className="p-2 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors"
                        title="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Actions Bar */}
            <div className="flex items-center justify-between pt-2">
              <Link
                to="/marketplace"
                className="text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1"
              >
                <span>← Continue Shopping</span>
              </Link>
              <button
                onClick={clearCart}
                className="text-xs font-semibold text-slate-400 hover:text-rose-600 flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Clear Cart</span>
              </button>
            </div>
          </div>

          {/* Order Summary Card */}
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-5">
            <h3 className="font-black text-slate-900 text-base">Order Summary</h3>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Items Subtotal ({cartCount} units)</span>
                <span className="font-bold text-slate-800">₹{cartSubtotal}</span>
              </div>

              <div className="flex justify-between text-slate-600">
                <span>Direct Farm Logistics Fee</span>
                <span className="font-bold text-slate-800">
                  {shippingFee === 0 ? <span className="text-emerald-600">FREE</span> : `₹${shippingFee}`}
                </span>
              </div>

              <div className="flex justify-between text-slate-600">
                <span>GST & Quality Verification (5%)</span>
                <span className="font-bold text-slate-800">₹{estimatedTax}</span>
              </div>

              <div className="border-t border-slate-100 pt-3 flex justify-between text-sm font-black text-slate-900">
                <span>Total Amount</span>
                <span className="text-emerald-700 text-base">₹{grandTotal}</span>
              </div>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl text-xs shadow-md shadow-emerald-600/25 transition-all flex items-center justify-center gap-2 active:scale-98"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="text-[11px] text-slate-400 space-y-1 pt-2 text-center">
              <p className="flex items-center justify-center gap-1 text-emerald-700 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Direct Fair Trade Guaranteed</span>
              </p>
              <p>Prices and stock reserved at checkout</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
