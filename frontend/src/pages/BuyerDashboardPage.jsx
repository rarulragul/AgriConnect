import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  Truck,
  CheckCircle2,
  Clock,
  ArrowRight,
  MapPin,
  Heart,
  TrendingUp,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { orderService } from '../services/orderService';
import OrderStatusBadge from '../components/OrderStatusBadge';
import LoadingSpinner from '../components/LoadingSpinner';

export default function BuyerDashboardPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const res = await orderService.getMyOrders();
        if (res.success) {
          setOrders(res.orders || []);
        }
      } catch (error) {
        console.error('Failed to load buyer orders:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return <LoadingSpinner text="Loading your dashboard..." />;
  }

  const activeOrders = orders.filter(
    (o) => !['Delivered', 'Cancelled'].includes(o.orderStatus)
  );

  const completedOrders = orders.filter((o) => o.orderStatus === 'Delivered');

  const totalSpent = orders.reduce((acc, curr) => acc + (curr.totalPrice || 0), 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-emerald-800 to-green-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <span className="inline-block bg-emerald-700/60 text-emerald-200 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-semibold mb-2">
            Buyer Dashboard
          </span>
          <h1 className="text-2xl sm:text-3xl font-black">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-emerald-100 text-xs sm:text-sm mt-1">
            Supporting local farmers with direct farm-to-table deliveries
          </p>
        </div>

        <Link
          to="/marketplace"
          className="inline-flex items-center gap-2 bg-white text-emerald-900 hover:bg-emerald-50 font-bold px-5 py-2.5 rounded-xl text-xs shadow-md transition-all active:scale-95 self-start sm:self-auto"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Shop Fresh Crops</span>
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">Active Shipments</span>
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
              <Truck className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900">{activeOrders.length}</p>
          <p className="text-[11px] text-slate-500">In harvesting or transit</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">Delivered Orders</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900">{completedOrders.length}</p>
          <p className="text-[11px] text-emerald-600 font-semibold">100% direct fair trade</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">Total Produce Purchased</span>
            <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900">₹{Math.round(totalSpent)}</p>
          <p className="text-[11px] text-slate-500">Paid directly to local farmers</p>
        </div>
      </div>

      {/* Active Orders in Transit */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">Active Orders In Progress</h2>
            <p className="text-xs text-slate-400">Track current fresh farm harvest shipments</p>
          </div>
          <Link
            to="/orders"
            className="text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1"
          >
            <span>All Orders ({orders.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {activeOrders.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-500 border border-dashed border-slate-200 rounded-2xl">
            You have no active orders in transit right now. Ready for fresh vegetables or mangoes?
          </div>
        ) : (
          <div className="space-y-3">
            {activeOrders.map((ord) => (
              <div
                key={ord._id}
                className="p-4 rounded-2xl border border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-50/50"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={ord.items?.[0]?.image || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=100&q=80'}
                    alt=""
                    className="w-12 h-12 rounded-xl object-cover border border-slate-200"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-slate-900 text-xs">
                        #{ord._id.slice(-8).toUpperCase()}
                      </span>
                      <OrderStatusBadge status={ord.orderStatus} size="sm" />
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {ord.items?.length || 1} items • ₹{ord.totalPrice}
                    </p>
                  </div>
                </div>

                <Link
                  to={`/orders/${ord._id}`}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl text-xs shadow-xs"
                >
                  Track Dispatch
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Delivery Address Snapshot */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 shrink-0 mt-0.5">
            <MapPin className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-sm">Default Delivery Address</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {user?.address?.street
                ? `${user.address.street}, ${user.address.city}, ${user.address.state} - ${user.address.zipCode}`
                : 'No default address saved yet'}
            </p>
          </div>
        </div>

        <Link
          to="/profile"
          className="text-xs font-bold text-emerald-700 border border-slate-200 hover:border-emerald-300 px-4 py-2 rounded-xl transition-colors shrink-0"
        >
          Update in Settings
        </Link>
      </div>
    </div>
  );
}
