import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sprout,
  ShieldCheck,
  TrendingUp,
  Heart,
  Truck,
  Leaf,
  Users,
  Award,
} from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="space-y-16 py-12">
      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
          <Sprout className="w-4 h-4" />
          <span>Our Agricultural Purpose</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
          Reimagining How India <br />
          <span className="text-emerald-600">Grows, Buys & Eats</span>
        </h1>
        <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          AgriConnect is a decentralized Smart Agriculture Marketplace dedicated to bridging the deep economic divide between rural farmers and modern consumers.
        </p>
      </section>

      {/* Pillars Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-3xl border border-slate-200/80 p-8 shadow-xs space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">100% Fair Grower Payouts</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Traditional mandi systems extract 30-50% margins through layers of intermediaries. AgriConnect enables farmers to set their own prices and keep full earnings.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200/80 p-8 shadow-xs space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Authentic Organic Verification</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              We highlight certified Jaivik Bharat, NPOP, and traditional Prakritik Kheti growers. Buyers receive genuine residue-free food with verifiable farm provenance.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200/80 p-8 shadow-xs space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <Truck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Direct Farm-to-Door Logistics</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Produce is harvested right when you order, eliminating weeks in cold-storage warehouses. Freshness, vitamins, and taste are preserved in every crate.
            </p>
          </div>
        </div>
      </section>

      {/* Story & Impact Section */}
      <section className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              The AgriConnect Story
            </span>
            <h2 className="text-3xl font-black leading-tight">
              From Smallholder Farms to Every Kitchen in India
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Founded with the belief that technology should directly empower the backbones of our country—our farmers—AgriConnect replaces exploitative supply chains with modern web technology, transparent pricing, and instant communication.
            </p>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Whether you are an organic grain grower in Punjab, an orchardist in Nashik, a grocery store owner in Bangalore, or a family looking for pure A2 Gir Cow Ghee, AgriConnect is built for you.
            </p>
            <div className="pt-2">
              <Link
                to="/marketplace"
                className="inline-block bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold px-6 py-3 rounded-xl text-xs transition-colors"
              >
                Experience Marketplace
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 space-y-2">
              <p className="text-3xl font-black text-emerald-400">1,250+</p>
              <p className="text-xs text-slate-300 font-semibold">Farmers Partnered</p>
            </div>
            <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 space-y-2">
              <p className="text-3xl font-black text-emerald-400">₹4.2 Cr</p>
              <p className="text-xs text-slate-300 font-semibold">Direct Farmer Income</p>
            </div>
            <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 space-y-2">
              <p className="text-3xl font-black text-emerald-400">18 States</p>
              <p className="text-xs text-slate-300 font-semibold">Agricultural Coverage</p>
            </div>
            <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 space-y-2">
              <p className="text-3xl font-black text-emerald-400">0%</p>
              <p className="text-xs text-slate-300 font-semibold">Middleman Commission</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
