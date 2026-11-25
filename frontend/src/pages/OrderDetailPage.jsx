import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Printer,
  CheckCircle2,
  Clock,
  Truck,
  MapPin,
  CreditCard,
  Package,
  Calendar,
  ShieldCheck,
} from 'lucide-react';
import { orderService } from '../services/orderService';
import OrderStatusBadge from '../components/OrderStatusBadge';
import LoadingSpinner from '../components/LoadingSpinner';

export default function OrderDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true);
        const res = await orderService.getOrderById(id);
        if (res.success && res.order) {
          setOrder(res.order);
        }
      } catch (error) {
        console.error('Error fetching order:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  if (loading) {
    return <LoadingSpinner text="Loading order information & tracking..." />;
  }

  if (!order) {
    return (
      <div className="max-w-2xl mx-auto py-20 px-4 text-center">
        <h2 className="text-2xl font-bold text-slate-800">Order Not Found</h2>
        <Link to="/orders" className="text-emerald-600 font-bold hover:underline mt-4 inline-block">
          Return to My Orders
        </Link>
      </div>
    );
  }

  const steps = ['Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered'];
  const currentStepIndex = steps.indexOf(order.orderStatus);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top action row */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/orders')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-emerald-700"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all orders</span>
        </button>

        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-white border border-slate-200 px-3.5 py-1.5 rounded-xl hover:bg-slate-50 shadow-xs"
        >
          <Printer className="w-4 h-4 text-slate-500" />
          <span>Print Receipt</span>
        </button>
      </div>

      {/* Main Order Header Card */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Order Details
            </span>
            <h1 className="text-2xl font-black text-slate-900 font-mono mt-0.5">
              #{order._id.toUpperCase()}
            </h1>
            <p className="text-xs text-slate-500 mt-1 flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5" />
              <span>Placed on {new Date(order.createdAt).toLocaleString()}</span>
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-1.5">
            <OrderStatusBadge status={order.orderStatus} />
            <span className="text-xs text-slate-500">
              Payment: {order.paymentMethod === 'COD' ? 'Cash On Delivery' : 'Simulated Online Paid'}
            </span>
          </div>
        </div>

        {/* Tracking Progress Bar */}
        <div className="space-y-4 pt-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">Delivery Progress</h3>
          <div className="relative">
            {/* Step icons row */}
            <div className="grid grid-cols-5 gap-2 text-center">
              {steps.map((st, i) => {
                const isPassed = currentStepIndex >= i && order.orderStatus !== 'Cancelled';
                const isCurrent = currentStepIndex === i && order.orderStatus !== 'Cancelled';

                return (
                  <div key={st} className="flex flex-col items-center">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all shadow-sm ${
                        isPassed
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-100 text-slate-400 border border-slate-200'
                      }`}
                    >
                      {isPassed ? <CheckCircle2 className="w-5 h-5" /> : i + 1}
                    </div>
                    <span
                      className={`text-[11px] mt-2 font-bold ${
                        isCurrent
                          ? 'text-emerald-700'
                          : isPassed
                          ? 'text-slate-800'
                          : 'text-slate-400'
                      }`}
                    >
                      {st}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Detailed Timeline Events */}
        {order.timeline && order.timeline.length > 0 && (
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-2.5">
            <h4 className="text-xs font-bold text-slate-700">Tracking Checkpoints</h4>
            <div className="space-y-2">
              {order.timeline.map((event, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                  <div className="flex-1">
                    <span className="font-bold text-slate-800">{event.status}: </span>
                    <span className="text-slate-600">{event.note}</span>
                  </div>
                  <span className="text-[10px] text-slate-400 shrink-0">
                    {new Date(event.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Items List */}
        <div className="space-y-4 pt-4 border-t border-slate-100">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">Ordered Produce</h3>
          <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden">
            {order.items.map((item, idx) => (
              <div key={idx} className="p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src={item.image || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=100&q=80'}
                    alt={item.title}
                    className="w-12 h-12 rounded-xl object-cover border border-slate-100"
                  />
                  <div>
                    <p className="font-bold text-slate-900 text-xs sm:text-sm">{item.title}</p>
                    <p className="text-[11px] text-slate-400">
                      Farmer: {item.farmer?.farmDetails?.farmName || item.farmer?.name || 'Local Producer'}
                    </p>
                    <span className="text-[11px] text-slate-500">
                      {item.quantity} {item.unit} × ₹{item.price}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-extrabold text-slate-900 text-sm">₹{item.price * item.quantity}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Shipping & Payment Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-100 text-xs">
          {/* Shipping Address */}
          <div className="space-y-1.5">
            <h4 className="font-extrabold text-slate-700 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-600" />
              <span>Delivery Destination</span>
            </h4>
            <p className="font-bold text-slate-800">{order.shippingAddress?.fullName}</p>
            <p className="text-slate-600">{order.shippingAddress?.street}</p>
            <p className="text-slate-600">
              {order.shippingAddress?.city}, {order.shippingAddress?.state} - {order.shippingAddress?.zipCode}
            </p>
            <p className="text-slate-600">Phone: {order.shippingAddress?.phone}</p>
          </div>

          {/* Pricing Totals */}
          <div className="space-y-2 bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <div className="flex justify-between text-slate-600">
              <span>Items Total</span>
              <span className="font-bold text-slate-800">₹{order.itemsPrice}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Direct Farm Logistics</span>
              <span className="font-bold text-slate-800">
                {order.shippingPrice === 0 ? 'FREE' : `₹${order.shippingPrice}`}
              </span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Taxes & Verification (5%)</span>
              <span className="font-bold text-slate-800">₹{order.taxPrice}</span>
            </div>
            <div className="border-t border-slate-200 pt-2 flex justify-between font-black text-slate-900 text-sm">
              <span>Total Paid / Payable</span>
              <span className="text-emerald-700 text-base">₹{order.totalPrice}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
