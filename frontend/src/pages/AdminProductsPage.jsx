import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  Search,
  Star,
  Trash2,
  ExternalLink,
  ShieldCheck,
  ArrowLeft,
  Sparkles,
} from 'lucide-react';
import { productService } from '../services/productService';
import { useToast } from '../context/ToastContext';
import LoadingSpinner from '../components/LoadingSpinner';

export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState('');
  const toast = useToast();

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await productService.getProducts({
        limit: 50,
        keyword: keyword.trim() || undefined,
      });
      if (res.success) {
        setProducts(res.products || []);
      }
    } catch (error) {
      console.error('Failed to load listings:', error);
      toast.error('Could not fetch products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Admin: Are you sure you want to delete listing "${title}"?`)) {
      return;
    }

    try {
      const res = await productService.deleteProduct(id);
      if (res.success) {
        toast.success('Listing deleted by Admin');
        setProducts((prev) => prev.filter((p) => p._id !== id));
      }
    } catch (error) {
      toast.error('Failed to delete listing');
    }
  };

  const handleToggleFeatured = async (product) => {
    try {
      const nextFeatured = !product.isFeatured;
      const res = await productService.updateProduct(product._id, {
        isFeatured: nextFeatured,
      });
      if (res.success) {
        toast.success(`Listing ${nextFeatured ? 'marked as Featured' : 'unfeatured'}`);
        setProducts((prev) =>
          prev.map((p) => (p._id === product._id ? { ...p, isFeatured: nextFeatured } : p))
        );
      }
    } catch (error) {
      toast.error('Failed to toggle featured status');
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
          <h1 className="text-3xl font-black text-slate-900">Listings Moderation</h1>
          <p className="text-slate-500 text-xs mt-1">
            Review, feature, or remove agricultural listings across all farmers
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchProducts();
          }}
          className="relative max-w-sm w-full"
        >
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder="Search crop or farmer..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="w-full bg-white text-xs text-slate-800 placeholder-slate-400 pl-9 pr-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-500"
          />
        </form>
      </div>

      {/* Table */}
      {loading ? (
        <LoadingSpinner text="Retrieving marketplace listings..." />
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-400 uppercase font-extrabold text-[10px] tracking-wider border-b border-slate-100">
                <tr>
                  <th className="py-3.5 px-4">Produce Title</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Farmer / Producer</th>
                  <th className="py-3.5 px-4">Price</th>
                  <th className="py-3.5 px-4">Stock</th>
                  <th className="py-3.5 px-4">Featured</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {products.map((p) => {
                  const imgSrc =
                    p.images && p.images.length > 0
                      ? p.images[0]
                      : 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=100&q=80';

                  return (
                    <tr key={p._id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={imgSrc}
                            alt=""
                            className="w-10 h-10 rounded-xl object-cover shrink-0 border border-slate-100"
                          />
                          <div>
                            <Link
                              to={`/products/${p._id}`}
                              className="font-bold text-slate-900 hover:text-emerald-700 transition-colors block line-clamp-1"
                            >
                              {p.title}
                            </Link>
                            <span className="text-[10px] text-slate-400">
                              {p.location?.city}, {p.location?.state}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="py-3 px-4 font-semibold text-slate-700">{p.category}</td>

                      <td className="py-3 px-4 text-slate-700">
                        {p.farmer?.farmDetails?.farmName || p.farmer?.name || 'Local Farmer'}
                      </td>

                      <td className="py-3 px-4 font-bold text-slate-900">
                        ₹{p.price}/{p.unit}
                      </td>

                      <td className="py-3 px-4 font-semibold text-slate-600">
                        {p.stock} {p.unit}s
                      </td>

                      <td className="py-3 px-4">
                        <button
                          onClick={() => handleToggleFeatured(p)}
                          className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded transition-colors ${
                            p.isFeatured
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                          }`}
                        >
                          <Star
                            className={`w-3 h-3 ${p.isFeatured ? 'fill-amber-400 text-amber-600' : ''}`}
                          />
                          <span>{p.isFeatured ? 'Featured' : 'Standard'}</span>
                        </button>
                      </td>

                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            to={`/products/${p._id}`}
                            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100"
                            title="View Public Page"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </Link>
                          <button
                            onClick={() => handleDelete(p._id, p.title)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50"
                            title="Delete Listing"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
