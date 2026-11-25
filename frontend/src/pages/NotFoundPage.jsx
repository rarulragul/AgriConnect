import React from 'react';
import { Link } from 'react-router-dom';
import { Sprout, ArrowLeft, Home } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 py-16 space-y-6">
      <div className="w-20 h-20 rounded-3xl bg-emerald-100 text-emerald-700 flex items-center justify-center shadow-inner">
        <Sprout className="w-10 h-10 animate-bounce" />
      </div>

      <div className="space-y-2 max-w-md">
        <span className="text-4xl font-black text-emerald-700 tracking-tight">404</span>
        <h1 className="text-2xl font-black text-slate-900">Crop Not Found</h1>
        <p className="text-xs text-slate-500 leading-relaxed">
          The page or farm listing you are looking for may have been harvested, relocated, or does not exist.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs shadow-md transition-all"
        >
          <Home className="w-4 h-4" />
          <span>Return Home</span>
        </Link>
        <Link
          to="/marketplace"
          className="inline-flex items-center gap-2 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold px-5 py-2.5 rounded-xl text-xs shadow-xs transition-all"
        >
          <span>Browse Marketplace</span>
        </Link>
      </div>
    </div>
  );
}
