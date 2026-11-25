import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sprout,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  Truck,
  Users,
  Search,
  CheckCircle2,
  Sparkles,
  ShoppingBag,
  Star,
  Leaf,
} from 'lucide-react';
import { productService } from '../services/productService';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [heroSearch, setHeroSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [featRes, catRes] = await Promise.all([
          productService.getFeatured(),
          productService.getCategories(),
        ]);
        if (featRes.success) setFeaturedProducts(featRes.products || []);
        if (catRes.success) setCategories(catRes.categories || []);
      } catch (error) {
        console.error('Error loading homepage data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    if (heroSearch.trim()) {
      navigate(`/marketplace?keyword=${encodeURIComponent(heroSearch.trim())}`);
    } else {
      navigate('/marketplace');
    }
  };

  const categoryIcons = {
    'Vegetables': '🥦',
    'Fruits': '🥭',
    'Grains & Cereals': '🌾',
    'Pulses & Legumes': '🫘',
    'Dairy & Poultry': '🥛',
    'Spices & Herbs': '🌶️',
    'Seeds & Seedlings': '🌱',
    'Organic Fertilizers': '🍂',
  };

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-900 via-emerald-800 to-green-900 text-white pt-20 pb-28">
        {/* Decorative background glow */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-green-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            {/* Pill */}
            <div className="inline-flex items-center gap-2 bg-emerald-700/60 border border-emerald-500/40 text-emerald-200 px-4 py-1.5 rounded-full text-xs font-semibold backdrop-blur-sm shadow-sm animate-fade-in">
              <Sparkles className="w-4 h-4 text-emerald-300" />
              <span>Direct Farm-to-Consumer Agricultural Platform</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.15]">
              Empowering Farmers. <br />
              <span className="text-emerald-300">Delivering Fresh Harvests.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-emerald-100/90 leading-relaxed max-w-2xl mx-auto">
              Skip middlemen markups. Connect directly with verified organic growers, grain producers, and dairy farmers across the nation with 100% transparent pricing.
            </p>

            {/* Hero Search Bar */}
            <form onSubmit={handleHeroSearch} className="max-w-xl mx-auto pt-2">
              <div className="relative flex items-center bg-white rounded-2xl p-2 shadow-2xl shadow-emerald-950/40 border border-emerald-500/30">
                <Search className="w-5 h-5 text-slate-400 ml-3 shrink-0" />
                <input
                  type="text"
                  placeholder="Search fresh mangoes, basmati, organic spinach..."
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  className="w-full px-3 py-2 text-sm sm:text-base text-slate-800 placeholder-slate-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-2.5 rounded-xl text-sm transition-all shadow-md active:scale-95 shrink-0"
                >
                  Search
                </button>
              </div>
            </form>

            {/* CTA action buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link
                to="/marketplace"
                className="inline-flex items-center gap-2 bg-white text-emerald-800 hover:bg-emerald-50 font-bold px-6 py-3 rounded-xl text-sm shadow-lg shadow-black/10 transition-all hover:scale-105 active:scale-95"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Explore Marketplace</span>
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 bg-emerald-700/80 hover:bg-emerald-700 text-white font-bold px-6 py-3 rounded-xl text-sm border border-emerald-500/30 transition-all hover:scale-105 active:scale-95"
              >
                <Sprout className="w-4 h-4 text-emerald-300" />
                <span>Sell As Farmer</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Live Stats Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-lg shadow-slate-200/50 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700 shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-black text-slate-900">1,250+</p>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Verified Farmers</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-lg shadow-slate-200/50 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-700 shrink-0">
              <Leaf className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-black text-slate-900">4,800+</p>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Crops & Products</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-lg shadow-slate-200/50 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center text-amber-700 shrink-0">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-black text-slate-900">15,000+</p>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Orders Delivered</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-lg shadow-slate-200/50 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center text-purple-700 shrink-0">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-black text-slate-900">100%</p>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Direct Fair Trade</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-emerald-700 font-bold text-xs uppercase tracking-widest mb-1">
              <Sprout className="w-4 h-4" />
              <span>Explore Categories</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Fresh Agricultural Produce</h2>
          </div>
          <Link
            to="/marketplace"
            className="inline-flex items-center gap-1 text-sm font-bold text-emerald-600 hover:text-emerald-700"
          >
            <span>View all products</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
          {[
            'Vegetables',
            'Fruits',
            'Grains & Cereals',
            'Pulses & Legumes',
            'Dairy & Poultry',
            'Spices & Herbs',
            'Seeds & Seedlings',
            'Organic Fertilizers',
          ].map((catName) => (
            <Link
              key={catName}
              to={`/marketplace?category=${encodeURIComponent(catName)}`}
              className="group bg-white p-4 rounded-2xl border border-slate-200/80 hover:border-emerald-500 shadow-sm hover:shadow-md transition-all text-center flex flex-col items-center justify-center hover:-translate-y-1"
            >
              <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">
                {categoryIcons[catName] || '🌾'}
              </div>
              <span className="text-xs font-bold text-slate-800 group-hover:text-emerald-700 transition-colors leading-tight line-clamp-2">
                {catName}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-emerald-700 font-bold text-xs uppercase tracking-widest mb-1">
              <Star className="w-4 h-4 fill-emerald-600 text-emerald-600" />
              <span>Top Quality Harvest</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Featured Farm Produce</h2>
            <p className="text-slate-500 text-sm mt-1">High-demand crops and produce rated best by buyers</p>
          </div>
          <Link
            to="/marketplace"
            className="inline-flex items-center gap-1 text-sm font-bold text-emerald-600 hover:text-emerald-700"
          >
            <span>Browse Full Marketplace</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner text="Fetching fresh products from the fields..." />
        ) : featuredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="bg-white p-12 text-center rounded-2xl border border-dashed border-slate-300">
            <p className="text-slate-500 font-medium">No featured products currently available.</p>
          </div>
        )}
      </section>

      {/* How AgriConnect Works */}
      <section className="bg-emerald-50/70 border-y border-emerald-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase font-extrabold text-emerald-700 tracking-wider">
              Transparent & Direct
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">How AgriConnect Works</h2>
            <p className="text-slate-600 text-sm mt-2">
              Transforming traditional agricultural trading through direct farm connectivity
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm relative">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white font-extrabold flex items-center justify-center mb-4 text-base">
                1
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Farmers List Produce</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Farmers set their own fair prices, specify units (kg, ton, crate), upload photos, and highlight organic certifications with zero registration fees.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm relative">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white font-extrabold flex items-center justify-center mb-4 text-base">
                2
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Buyers Order Directly</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Consumers, grocery retailers, and wholesalers search produce by category, state, and price. Add directly to cart with transparent shipping rates.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm relative">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white font-extrabold flex items-center justify-center mb-4 text-base">
                3
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Fresh Harvest & Delivery</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Produce is harvested right when you order, packaged securely in farm crates, and dispatched straight to your doorstep with end-to-end tracking.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Farmer Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-emerald-800 to-green-950 text-white p-8 sm:p-12 lg:p-16 shadow-xl">
          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="inline-block bg-emerald-600/80 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase">
              Join Our Grower Network
            </span>
            <h2 className="text-3xl sm:text-4xl font-black leading-tight">
              Are you a Farmer or Agricultural Producer?
            </h2>
            <p className="text-emerald-100 text-sm sm:text-base leading-relaxed">
              Sell your harvest directly to thousands of retailers and households. Enjoy timely payments, real-time demand insights, and zero agent commissions.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/register"
                className="bg-white text-emerald-900 hover:bg-emerald-50 font-bold px-6 py-3 rounded-xl text-sm transition-all shadow-md active:scale-95"
              >
                Register Farm Today
              </Link>
              <Link
                to="/contact"
                className="bg-emerald-700/60 hover:bg-emerald-700 text-white font-semibold px-6 py-3 rounded-xl text-sm border border-emerald-500/30 transition-all"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
