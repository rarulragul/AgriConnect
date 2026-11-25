import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin,
  ShieldCheck,
  Star,
  Package,
  Calendar,
  Phone,
  ArrowLeft,
  Building,
} from 'lucide-react';
import { userService } from '../services/userService';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';

export default function FarmerProfilePage() {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const res = await userService.getFarmerPublicProfile(id);
        if (res.success) {
          setProfile(res);
        }
      } catch (error) {
        console.error('Failed to load farmer profile:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [id]);

  if (loading) {
    return <LoadingSpinner text="Visiting farm..." />;
  }

  if (!profile || !profile.farmer) {
    return (
      <div className="max-w-2xl mx-auto py-20 px-4 text-center">
        <h2 className="text-2xl font-bold text-slate-800">Farmer Profile Not Found</h2>
        <Link to="/marketplace" className="text-emerald-600 font-bold hover:underline mt-4 inline-block">
          Return to Marketplace
        </Link>
      </div>
    );
  }

  const farmer = profile.farmer;
  const stats = profile.stats || {};
  const products = profile.products || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Back link */}
      <Link
        to="/marketplace"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-emerald-700"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to marketplace</span>
      </Link>

      {/* Hero Farm Header Banner */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <img
            src={farmer.avatar || 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=300&q=80'}
            alt={farmer.name}
            className="w-24 h-24 rounded-3xl object-cover ring-4 ring-emerald-500/20 shadow-md"
          />
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
                {farmer.farmDetails?.farmName || `${farmer.name}'s Farm`}
              </h1>
              {farmer.farmDetails?.isVerified && (
                <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Verified Grower
                </span>
              )}
            </div>

            <p className="text-xs text-slate-500 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-600" />
              <span>{farmer.farmDetails?.location || `${farmer.address?.city}, ${farmer.address?.state}`}</span>
              <span>•</span>
              <span>Grower: {farmer.name}</span>
            </p>

            <p className="text-xs text-slate-600 max-w-xl pt-1 leading-relaxed">
              {farmer.farmDetails?.bio || 'Dedicated to sustainable, residue-free farming practices.'}
            </p>
          </div>
        </div>

        {/* Quick Stats Pill Grid */}
        <div className="grid grid-cols-3 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-100 shrink-0 text-center w-full md:w-auto">
          <div>
            <span className="block text-xl font-black text-slate-900">{stats.totalListings || 0}</span>
            <span className="text-[10px] uppercase font-bold text-slate-400">Products</span>
          </div>
          <div>
            <div className="flex items-center justify-center gap-1">
              <Star className="w-3.5 h-3.5 fill-amber-400 stroke-none" />
              <span className="text-xl font-black text-slate-900">{stats.avgRating || 5.0}</span>
            </div>
            <span className="text-[10px] uppercase font-bold text-slate-400">Rating</span>
          </div>
          <div>
            <span className="block text-xl font-black text-slate-900">{farmer.farmDetails?.farmSize || '15 Ac'}</span>
            <span className="text-[10px] uppercase font-bold text-slate-400">Farm Size</span>
          </div>
        </div>
      </div>

      {/* Primary Crops Badges */}
      {farmer.farmDetails?.primaryCrops && farmer.farmDetails.primaryCrops.length > 0 && (
        <div className="bg-emerald-50/60 border border-emerald-100 rounded-2xl p-4 flex items-center gap-3">
          <span className="text-xs font-extrabold text-emerald-800 uppercase tracking-wider shrink-0">
            Specialized Crops:
          </span>
          <div className="flex flex-wrap gap-2">
            {farmer.farmDetails.primaryCrops.map((crop, idx) => (
              <span
                key={idx}
                className="bg-white border border-emerald-200 text-emerald-700 text-xs font-bold px-3 py-1 rounded-xl shadow-xs"
              >
                {crop}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Listings from this farmer */}
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-black text-slate-900">
            Current Farm Harvests ({products.length})
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Order directly from this farmer with transparent doorstep delivery
          </p>
        </div>

        {products.length === 0 ? (
          <div className="bg-white p-12 text-center rounded-2xl border border-dashed border-slate-300 text-xs text-slate-500">
            This farmer does not have any active listings right now.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((p) => (
              <ProductCard key={p._id} product={{ ...p, farmer }} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
