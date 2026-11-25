import React from 'react';
import { Clock, CheckCircle, Package, Truck, CheckCheck, XCircle } from 'lucide-react';

export default function OrderStatusBadge({ status, size = 'md' }) {
  const configs = {
    Pending: {
      bg: 'bg-amber-50 text-amber-700 border-amber-200',
      icon: Clock,
      label: 'Pending',
    },
    Confirmed: {
      bg: 'bg-blue-50 text-blue-700 border-blue-200',
      icon: CheckCircle,
      label: 'Confirmed',
    },
    Processing: {
      bg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      icon: Package,
      label: 'Harvesting / Packing',
    },
    Shipped: {
      bg: 'bg-purple-50 text-purple-700 border-purple-200',
      icon: Truck,
      label: 'In Transit',
    },
    Delivered: {
      bg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      icon: CheckCheck,
      label: 'Delivered',
    },
    Cancelled: {
      bg: 'bg-rose-50 text-rose-700 border-rose-200',
      icon: XCircle,
      label: 'Cancelled',
    },
  };

  const config = configs[status] || configs.Pending;
  const Icon = config.icon;

  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-xs gap-1' : 'px-3 py-1 text-sm gap-1.5';

  return (
    <span
      className={`inline-flex items-center font-medium rounded-full border ${config.bg} ${sizeClasses}`}
    >
      <Icon className={size === 'sm' ? 'w-3 h-3' : 'w-4 h-4'} />
      {config.label}
    </span>
  );
}
