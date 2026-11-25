import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  TrendingUp,
  ShoppingBag,
  Users,
  Package,
  ArrowRight,
  Activity,
  CheckCircle,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
} from 'recharts';
import { analyticsService } from '../services/analyticsService';
import OrderStatusBadge from '../components/OrderStatusBadge';
import LoadingSpinner from '../components/LoadingSpinner';

export default function AdminDashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminStats = async () => {
      try {
        setLoading(true);
        const res = await analyticsService.getAdminAnalytics();
        if (res.success) {
          setData(res);
        }
      } catch (error) {
        console.error('Failed to load admin analytics:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAdminStats();
  }, []);

  if (loading) {
    return <LoadingSpinner text="Compiling platform-wide intelligence..." />;
  }

  const stats = data?.stats || {
    grossMerchandiseValue: 0,
    totalOrders: 0,
    totalFarmers: 0,
    totalBuyers: 0,
    totalProducts: 0,
    activeProducts: 0,
  };

  const monthlySales = data?.monthlySales || [];
  const categoryDistribution = data?.categoryDistribution || [];
  const recentOrders = data?.recentOrders || [];
  const recentUsers = data?.recentUsers || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner */}
      <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-1.5 bg-amber-500/20 text-amber-400 border border-amber-500/30 px-3 py-1 rounded-full text-xs font-bold mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Master Administrator Portal</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black">Marketplace Control Center</h1>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Real-time platform oversight, user permissions, order monitoring & sales analytics
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link
            to="/dashboard/admin/users"
            className="bg-white/10 hover:bg-white/20 text-white font-bold px-4 py-2 rounded-xl text-xs transition-colors border border-white/10"
          >
            Manage Users
          </Link>
          <Link
            to="/dashboard/admin/products"
            className="bg-white/10 hover:bg-white/20 text-white font-bold px-4 py-2 rounded-xl text-xs transition-colors border border-white/10"
          >
            Moderate Listings
          </Link>
          <Link
            to="/dashboard/admin/orders"
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl text-xs transition-colors shadow-md shadow-emerald-600/30"
          >
            All Orders
          </Link>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-1">
          <span className="text-xs font-bold text-slate-400">Platform GMV</span>
          <p className="text-2xl font-black text-slate-900">₹{stats.grossMerchandiseValue.toLocaleString()}</p>
          <span className="text-[10px] text-emerald-600 font-bold">Gross Volume</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-1">
          <span className="text-xs font-bold text-slate-400">Total Orders</span>
          <p className="text-2xl font-black text-slate-900">{stats.totalOrders}</p>
          <span className="text-[10px] text-blue-600 font-bold">{stats.deliveredOrders} Completed</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-1">
          <span className="text-xs font-bold text-slate-400">Registered Farmers</span>
          <p className="text-2xl font-black text-slate-900">{stats.totalFarmers}</p>
          <span className="text-[10px] text-emerald-600 font-bold">Verified Growers</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-1">
          <span className="text-xs font-bold text-slate-400">Registered Buyers</span>
          <p className="text-2xl font-black text-slate-900">{stats.totalBuyers}</p>
          <span className="text-[10px] text-purple-600 font-bold">Active Consumers</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-1 col-span-2 lg:col-span-1">
          <span className="text-xs font-bold text-slate-400">Live Listings</span>
          <p className="text-2xl font-black text-slate-900">{stats.totalProducts}</p>
          <span className="text-[10px] text-amber-600 font-bold">{stats.activeProducts} In Stock</span>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* GMV Sales Trend */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Gross Merchandise Volume (GMV)</h2>
              <p className="text-xs text-slate-400">Monthly trading volume processed across the platform</p>
            </div>
            <span className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
              Past 6 Months
            </span>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlySales}>
                <defs>
                  <linearGradient id="adminGmv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#059669" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#059669" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v}`} />
                <Tooltip
                  formatter={(val) => [`₹${val}`, 'Gross Revenue']}
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#059669" strokeWidth={3} fillOpacity={1} fill="url(#adminGmv)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Produce Distribution */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">Category Distribution</h2>
            <p className="text-xs text-slate-400">Total active listings by produce type</p>
          </div>

          <div className="space-y-2.5 pt-2">
            {categoryDistribution.slice(0, 6).map((cat, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold text-slate-700">
                  <span>{cat.name}</span>
                  <span className="text-slate-400">{cat.count} listings</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full bg-emerald-600 rounded-full"
                    style={{
                      width: `${Math.min(100, (cat.count / (stats.totalProducts || 1)) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders & Users Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">Recent Platform Orders</h2>
            <Link to="/dashboard/admin/orders" className="text-xs font-bold text-emerald-700 hover:underline">
              View All →
            </Link>
          </div>

          <div className="divide-y divide-slate-100 text-xs">
            {recentOrders.map((ord) => (
              <div key={ord._id} className="py-3 flex items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-slate-900">#{ord._id.slice(-6).toUpperCase()}</span>
                    <OrderStatusBadge status={ord.orderStatus} size="sm" />
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Buyer: {ord.buyer?.name || 'Customer'} • ₹{ord.totalPrice}
                  </p>
                </div>
                <span className="text-[10px] text-slate-400">
                  {new Date(ord.createdAt).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Registered Users */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">New Registered Accounts</h2>
            <Link to="/dashboard/admin/users" className="text-xs font-bold text-emerald-700 hover:underline">
              Manage Users →
            </Link>
          </div>

          <div className="divide-y divide-slate-100 text-xs">
            {recentUsers.map((u) => (
              <div key={u._id} className="py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src={u.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&q=80'}
                    alt=""
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-bold text-slate-900">{u.name}</p>
                    <p className="text-[11px] text-slate-400">{u.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                      u.role === 'farmer'
                        ? 'bg-emerald-100 text-emerald-800'
                        : u.role === 'admin'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}
                  >
                    {u.role}
                  </span>
                  <span
                    className={`w-2 h-2 rounded-full ${
                      u.isActive ? 'bg-emerald-500' : 'bg-rose-500'
                    }`}
                    title={u.isActive ? 'Active' : 'Deactivated'}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
