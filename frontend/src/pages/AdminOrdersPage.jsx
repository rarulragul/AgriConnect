import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  Filter,
  ArrowRight,
  ArrowLeft,
  Calendar,
  User,
  Truck,
} from 'lucide-react';
import { orderService } from '../services/orderService';
import { useToast } from '../context/ToastContext';
import OrderStatusBadge from '../components/OrderStatusBadge';
import LoadingSpinner from '../components/LoadingSpinner';

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');
  const [updatingId, setUpdatingId] = useState(null);
  const toast = useToast();

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const params = {};
      if (statusFilter !== 'All') params.status = statusFilter;

      const res = await orderService.getAllOrdersAdmin(params);
      if (res.success) {
        setOrders(res.orders || []);
        setTotal(res.total || 0);
      }
    } catch (error) {
      console.error('Failed to load admin orders:', error);
      toast.error('Could not load orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [statusFilter]);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      setUpdatingId(orderId);
      const res = await orderService.updateOrderStatus(orderId, {
        status: newStatus,
        note: `Platform Administrator updated order status to ${newStatus}`,
      });
      if (res.success) {
        toast.success(`Order status changed to ${newStatus}`);
        fetchOrders();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update order status');
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Back button */}
      <Link
        to="/dashboard/admin"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-emerald-700"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Admin Overview</span>
      </Link>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900">Platform Orders Oversight</h1>
          <p className="text-slate-500 text-xs mt-1">
            Track and moderate transactions, shipping statuses, and customer fulfillment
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
            <option value="Processing">Processing</option>
            <option value="Shipped">Shipped</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      {loading ? (
        <LoadingSpinner text="Retrieving orders..." />
      ) : orders.length === 0 ? (
        <div className="bg-white rounded-3xl border border-dashed border-slate-300 p-12 text-center text-xs text-slate-500">
          No orders found for selected criteria.
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-400 uppercase font-extrabold text-[10px] tracking-wider border-b border-slate-100">
                <tr>
                  <th className="py-3.5 px-4">Order ID</th>
                  <th className="py-3.5 px-4">Buyer</th>
                  <th className="py-3.5 px-4">Items</th>
                  <th className="py-3.5 px-4">Total Amount</th>
                  <th className="py-3.5 px-4">Payment</th>
                  <th className="py-3.5 px-4">Current Status</th>
                  <th className="py-3.5 px-4">Admin Action</th>
                  <th className="py-3.5 px-4 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {orders.map((ord) => (
                  <tr key={ord._id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-slate-900">
                      #{ord._id.slice(-8).toUpperCase()}
                    </td>

                    <td className="py-3 px-4">
                      <p className="font-bold text-slate-900">{ord.buyer?.name || ord.shippingAddress?.fullName}</p>
                      <p className="text-[11px] text-slate-400">{ord.shippingAddress?.city}, {ord.shippingAddress?.state}</p>
                    </td>

                    <td className="py-3 px-4 text-slate-700">
                      {ord.items?.length || 1} produce items
                    </td>

                    <td className="py-3 px-4 font-black text-slate-900">
                      ₹{ord.totalPrice}
                    </td>

                    <td className="py-3 px-4">
                      <span className="font-semibold text-slate-700">
                        {ord.paymentMethod === 'COD' ? 'Cash On Delivery' : 'Simulated Online'}
                      </span>
                      <span className={`block text-[10px] font-bold ${ord.isPaid ? 'text-emerald-600' : 'text-amber-600'}`}>
                        {ord.isPaid ? 'Paid' : 'Unpaid'}
                      </span>
                    </td>

                    <td className="py-3 px-4">
                      <OrderStatusBadge status={ord.orderStatus} size="sm" />
                    </td>

                    <td className="py-3 px-4">
                      <select
                        disabled={updatingId === ord._id}
                        value={ord.orderStatus}
                        onChange={(e) => handleStatusChange(ord._id, e.target.value)}
                        className="bg-slate-100 border border-slate-200 text-[11px] font-bold text-slate-800 rounded-lg px-2 py-1 focus:outline-none focus:border-emerald-500"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>

                    <td className="py-3 px-4 text-right">
                      <Link
                        to={`/orders/${ord._id}`}
                        className="text-emerald-700 font-bold hover:underline"
                      >
                        View →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
