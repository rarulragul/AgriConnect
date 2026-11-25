import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Star, MapPin, ShoppingBag, ShieldCheck, User } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { isAuthenticated, isBuyer } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      toast.info('Please log in as a buyer to add items to your cart');
      navigate('/login');
      return;
    }

    if (!isBuyer) {
      toast.error('Only buyer accounts can purchase products. Switch or register a buyer account.');
      return;
    }

    try {
      await addToCart(product._id, 1);
      toast.success(`Added 1 ${product.unit} of "${product.title}" to cart!`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not add to cart');
    }
  };

  const imageSrc =
    product.images && product.images.length > 0
      ? product.images[0]
      : 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80';

  const isOutOfStock = product.stock <= 0;

  return (
    <div className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-emerald-200 transition-all duration-300 flex flex-col overflow-hidden">
      {/* Product Image Header */}
      <Link to={`/products/${product._id}`} className="relative block overflow-hidden aspect-[4/3] bg-slate-100">
        <img
          src={imageSrc}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Badges Overlay */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {product.isOrganic && (
            <span className="inline-flex items-center gap-1 bg-emerald-600/90 text-white text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm backdrop-blur-sm">
              <ShieldCheck className="w-3.5 h-3.5" />
              Organic
            </span>
          )}
          <span className="bg-slate-900/70 text-white text-xs px-2.5 py-1 rounded-full backdrop-blur-sm">
            {product.category}
          </span>
        </div>

        {/* Stock status indicator */}
        <div className="absolute bottom-3 right-3">
          {isOutOfStock ? (
            <span className="bg-rose-500/90 text-white text-xs font-semibold px-2 py-0.5 rounded-full shadow-sm">
              Out of Stock
            </span>
          ) : product.stock <= 10 ? (
            <span className="bg-amber-500/90 text-white text-xs font-semibold px-2 py-0.5 rounded-full shadow-sm">
              Only {product.stock} left
            </span>
          ) : null}
        </div>
      </Link>

      {/* Product Content Body */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Location and Rating */}
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
            <span className="flex items-center gap-1 truncate max-w-[60%]">
              <MapPin className="w-3 h-3 text-emerald-600 shrink-0" />
              {product.location?.city || 'Local Farm'}, {product.location?.state || 'India'}
            </span>
            <div className="flex items-center gap-1 font-semibold text-amber-500">
              <Star className="w-3.5 h-3.5 fill-amber-400 stroke-none" />
              <span>{product.ratingsAverage || 5.0}</span>
              <span className="text-slate-400 font-normal">({product.ratingsQuantity || 0})</span>
            </div>
          </div>

          {/* Title */}
          <Link
            to={`/products/${product._id}`}
            className="font-bold text-slate-800 text-base line-clamp-1 hover:text-emerald-700 transition-colors"
          >
            {product.title}
          </Link>

          {/* Farmer attribution */}
          {product.farmer && (
            <Link
              to={`/farmer/${product.farmer._id || product.farmer}`}
              className="mt-1 flex items-center gap-1.5 text-xs text-slate-600 hover:text-emerald-700 transition-colors"
            >
              <User className="w-3.5 h-3.5 text-slate-400" />
              <span className="truncate">
                {product.farmer.farmDetails?.farmName || product.farmer.name || 'Verified Farmer'}
              </span>
            </Link>
          )}
        </div>

        {/* Price & Action Row */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl font-extrabold text-emerald-700">₹{product.price}</span>
              <span className="text-xs text-slate-500 font-medium">/{product.unit}</span>
            </div>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xs text-slate-400 line-through">₹{product.originalPrice}</span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold shadow-sm transition-all duration-200 ${
              isOutOfStock
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white hover:shadow-emerald-600/25 active:scale-95'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
}
