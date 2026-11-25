import React, { useState, useEffect } from 'react';
import {
  ShoppingBag,
  Package,
  Calendar,
  MapPin,
  Phone,
  User,
  CheckCircle,
  Truck,
  ArrowRight,
  Filter,
} from 'lucide-react';
import { orderService } from '../services/orderService';
import { useToast } from '../context/ToastContext';
import OrderStatusBadge from '../components/OrderStatusBadge';
import LoadingSpinner from '../components/LoadingSpinner';

export default function FarmerOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');
  const [updatingId, setUpdatingId] = useState(null);
  const toast = useToast();

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await orderService.getFarmerOrders();
      if (res.success) {
        setOrders(res.orders || []);
      }
    } catch (error) {
      console.error('Failed to load farmer orders:', error);
      toast.error('Could not fetch orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      setUpdatingId(orderId);
      const res = await orderService.updateOrderStatus(orderId, {
        status: newStatus,
        note: `Farmer updated dispatch status to ${newStatus}`,
      });
      if (res.success) {
        toast.success(`Order marked as ${newStatus}`);
        fetchOrders();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Status update failed');
    } finally {
      setUpdatingId(null);
    }
  };

  const filtered =
    statusFilter === 'All'
      ? orders
      : orders.filter((o) => o.orderStatus === statusFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900">Incoming Customer Orders</h1>
          <p className="text-slate-500 text-xs mt-1">
            Prepare, harvest, pack, and mark consignment dispatch for customer orders
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-white border border-slate-200 text-xs font-bold text-slate-700 rounded-xl px-3 py-2 focus:outline-none focus:border-emerald-500"
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Processing">Processing / Harvesting</option>
            <option value="Shipped">Shipped</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {loading ? (
        <LoadingSpinner text="Retrieving received orders..." />
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-3xl border border-dashed border-slate-300 p-12 text-center space-y-3">
          <Package className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-800">No {statusFilter !== 'All' ? statusFilter : ''} orders</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            When buyers place orders for your produce, they will immediately appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((order) => (
            <div
              key={order._id}
              className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-5"
            >
              {/* Order Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 text-xs">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Order Reference</span>
                  <span className="font-mono font-bold text-slate-900 text-sm">
                    #{order._id.slice(-8).toUpperCase()}
                  </span>
                  <span className="text-slate-400 ml-2">
                    Placed {new Date(order.createdAt).toLocaleString()}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <OrderStatusBadge status={order.orderStatus} />
                  <span className="font-extrabold text-slate-900 text-sm">
                    Total: ₹{order.myTotal}
                  </span>
                </div>
              </div>

              {/* Items in this order */}
              <div className="space-y-3">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Produce Ordered from Your Farm
                </h4>
                <div className="divide-y divide-slate-100 border border-slate-100 rounded-2xl overflow-hidden">
                  {order.myItems?.map((item, idx) => (
                    <div key={idx} className="p-3.5 flex items-center justify-between gap-4 bg-slate-50/50">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.image || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=100&q=80'}
                          alt={item.title}
                          className="w-10 h-10 rounded-xl object-cover border border-slate-200"
                        />
                        <div>
                          <p className="font-bold text-slate-900 text-xs">{item.title}</p>
                          <span className="text-[11px] text-slate-500 font-medium">
                            {item.quantity} {item.unit} × ₹{item.price}
                          </span>
                        </div>
                      </div>
                      <span className="font-bold text-slate-900 text-xs">₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Buyer & Delivery Details + Status Action Bar */}
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-3 border-t border-slate-100 text-xs">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <User className="w-3.5 h-3.5 text-slate-400" />
                    <span className="font-bold text-slate-800">{order.buyer?.name || order.shippingAddress?.fullName}</span>
                    <span className="text-slate-400">•</span>
                    <span className="text-slate-600">{order.shippingAddress?.phone}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-500">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>
                      {order.shippingAddress?.street}, {order.shippingAddress?.city}, {order.shippingAddress?.state} - {order.shippingAddress?.zipCode}
                    </span>
                  </div>
                </div>

                {/* Change Status Action Controls */}
                <div className="flex items-center gap-2 w-full md:w-auto">
                  <span className="text-slate-500 font-bold shrink-0">Update Status:</span>
                  <select
                    disabled={updatingId === order._id}
                    value={order.orderStatus}
                    onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                    className="bg-slate-100 border border-slate-200 font-bold text-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-emerald-500 disabled:opacity-50"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Processing">Processing (Harvesting)</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
