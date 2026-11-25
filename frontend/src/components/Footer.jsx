import React from 'react';
import { Link } from 'react-router-dom';
import { Sprout, Mail, Phone, MapPin, Heart, ShieldCheck, Truck, RefreshCw } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-10 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Value Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-slate-800">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">Direct From Farmers</h4>
              <p className="text-xs text-slate-400 mt-0.5">100% fair prices with zero middlemen commission</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">Farm-to-Door Delivery</h4>
              <p className="text-xs text-slate-400 mt-0.5">Harvested fresh upon order and shipped quickly</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
              <RefreshCw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">Freshness Guaranteed</h4>
              <p className="text-xs text-slate-400 mt-0.5">Quality verified and verified organic certifications</p>
            </div>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 py-12">
          {/* Brand Col */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white">
                <Sprout className="w-5 h-5" />
              </div>
              <span className="text-xl font-black text-white">
                Agri<span className="text-emerald-500">Connect</span>
              </span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed">
              Empowering India's agricultural community by bridging farmers directly with retailers, wholesalers, and food-conscious families.
            </p>
            <div className="flex items-center gap-3 text-xs text-emerald-400 font-semibold">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              Live Marketplace Active
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="font-bold text-white text-sm uppercase tracking-wider mb-4">Marketplace</h5>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link to="/marketplace?category=Vegetables" className="hover:text-emerald-400 transition-colors">
                  Fresh Vegetables
                </Link>
              </li>
              <li>
                <Link to="/marketplace?category=Fruits" className="hover:text-emerald-400 transition-colors">
                  Organic Fruits & Mangoes
                </Link>
              </li>
              <li>
                <Link to="/marketplace?category=Grains%20%26%20Cereals" className="hover:text-emerald-400 transition-colors">
                  Basmati Rice & Grains
                </Link>
              </li>
              <li>
                <Link to="/marketplace?category=Dairy%20%26%20Poultry" className="hover:text-emerald-400 transition-colors">
                  A2 Desi Cow Ghee & Milk
                </Link>
              </li>
              <li>
                <Link to="/marketplace?isOrganic=true" className="hover:text-emerald-400 transition-colors">
                  Certified Organic Produce
                </Link>
              </li>
            </ul>
          </div>

          {/* User Portals */}
          <div>
            <h5 className="font-bold text-white text-sm uppercase tracking-wider mb-4">Portals & Community</h5>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link to="/register" className="hover:text-emerald-400 transition-colors">
                  Farmer Registration
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-emerald-400 transition-colors">
                  Buyer Account Login
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-emerald-400 transition-colors">
                  Our Mission & Impact
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-emerald-400 transition-colors">
                  Help Center & Support
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-emerald-400 transition-colors">
                  Admin Gateway
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h5 className="font-bold text-white text-sm uppercase tracking-wider mb-4">Reach Us</h5>
            <div className="space-y-3 text-xs text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>AgriConnect Innovation Hub, Kisan Bhawan, New Delhi 110001</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>+91 1800-AGRI-CONNECT (Toll Free)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>support@agriconnect.org</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 mt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} AgriConnect Marketplace. Built with MERN Stack.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for Farmers and Consumers
          </p>
        </div>
      </div>
    </footer>
  );
}
