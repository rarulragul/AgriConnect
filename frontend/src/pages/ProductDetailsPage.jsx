import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Star,
  MapPin,
  Calendar,
  ShieldCheck,
  ShoppingBag,
  Clock,
  ArrowLeft,
  User,
  Plus,
  Minus,
  MessageSquare,
  CheckCircle,
} from 'lucide-react';
import { productService } from '../services/productService';
import { reviewService } from '../services/reviewService';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user, isAuthenticated, isBuyer } = useAuth();
  const toast = useToast();

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [activeImage, setActiveImage] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  // Review form state
  const [ratingInput, setRatingInput] = useState(5);
  const [commentInput, setCommentInput] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await productService.getProductById(id);
        if (res.success && res.product) {
          setProduct(res.product);
          setReviews(res.reviews || []);
          setRelatedProducts(res.relatedProducts || []);
          setActiveImage(
            res.product.images && res.product.images.length > 0
              ? res.product.images[0]
              : 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80'
          );
          setQuantity(res.product.minOrderQuantity || 1);
        }
      } catch (error) {
        console.error('Error fetching product details:', error);
        toast.error('Product not found or unavailable');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
    window.scrollTo(0, 0);
  }, [id]);

  const handleQuantityChange = (delta) => {
    const min = product.minOrderQuantity || 1;
    const max = product.stock;
    const newQty = quantity + delta;
    if (newQty >= min && newQty <= max) {
      setQuantity(newQty);
    }
  };

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      toast.info('Please log in as a buyer to purchase items');
      navigate('/login');
      return;
    }

    if (!isBuyer) {
      toast.error('Only buyer accounts can place orders');
      return;
    }

    try {
      await addToCart(product._id, quantity);
      toast.success(`Added ${quantity} ${product.unit} of "${product.title}" to cart!`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add item to cart');
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!commentInput.trim()) {
      toast.error('Please write a brief comment');
      return;
    }

    try {
      setSubmittingReview(true);
      const res = await reviewService.createReview({
        productId: product._id,
        rating: ratingInput,
        comment: commentInput.trim(),
      });

      if (res.success) {
        toast.success(res.message);
        // Refresh product to update ratings
        const updated = await productService.getProductById(product._id);
        if (updated.success) {
          setProduct(updated.product);
          setReviews(updated.reviews || []);
        }
        setCommentInput('');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not submit review');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return <LoadingSpinner text="Harvesting product information..." />;
  }

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto py-20 px-4 text-center">
        <h2 className="text-2xl font-bold text-slate-800">Product Not Found</h2>
        <Link to="/marketplace" className="mt-4 inline-block text-emerald-600 font-bold hover:underline">
          Return to Marketplace
        </Link>
      </div>
    );
  }

  const isOutOfStock = product.stock <= 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-emerald-700 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to listings</span>
      </button>

      {/* Main Product Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        {/* Images Gallery */}
        <div className="space-y-4">
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-slate-100 border border-slate-200/80 shadow-md">
            <img
              src={activeImage}
              alt={product.title}
              className="w-full h-full object-cover"
            />
            {product.isOrganic && (
              <div className="absolute top-4 left-4 bg-emerald-600/95 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                <span>Certified Organic</span>
              </div>
            )}
          </div>

          {/* Thumbnails */}
          {product.images && product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(img)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                    activeImage === img ? 'border-emerald-600 ring-2 ring-emerald-500/30' : 'border-slate-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Details & Ordering Card */}
        <div className="space-y-6">
          {/* Category & Location */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              {product.category}
            </span>
            <span className="flex items-center gap-1 text-slate-500 font-medium">
              <MapPin className="w-3.5 h-3.5 text-emerald-600" />
              {product.location?.city}, {product.location?.state}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
            {product.title}
          </h1>

          {/* Ratings & Orders */}
          <div className="flex items-center gap-3 text-sm">
            <div className="flex items-center gap-1 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-lg font-bold text-amber-700">
              <Star className="w-4 h-4 fill-amber-400 stroke-none" />
              <span>{product.ratingsAverage || 5.0}</span>
            </div>
            <span className="text-slate-500 text-xs font-medium">
              ({product.ratingsQuantity || 0} reviews verified by buyers)
            </span>
          </div>

          {/* Price Box */}
          <div className="bg-emerald-50/70 border border-emerald-100 rounded-2xl p-5 flex items-baseline justify-between">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-emerald-800">₹{product.price}</span>
                <span className="text-sm font-bold text-slate-500">per {product.unit}</span>
              </div>
              {product.originalPrice && product.originalPrice > product.price && (
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-slate-400 line-through">₹{product.originalPrice}</span>
                  <span className="text-xs font-bold text-emerald-600">
                    Save ₹{product.originalPrice - product.price} (
                    {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% off)
                  </span>
                </div>
              )}
            </div>

            <div className="text-right">
              {isOutOfStock ? (
                <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-1 rounded-md border border-rose-200">
                  Out of Stock
                </span>
              ) : (
                <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-md">
                  In Stock: {product.stock} {product.unit}s
                </span>
              )}
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-2">Description</h3>
            <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-line">{product.description}</p>
          </div>

          {/* Crop Specs Grid */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
              <div className="flex items-center gap-1.5 text-slate-400 text-xs mb-1">
                <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                <span>Harvest Date</span>
              </div>
              <p className="text-xs font-bold text-slate-800">
                {product.harvestDate ? new Date(product.harvestDate).toLocaleDateString() : 'Fresh Daily'}
              </p>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
              <div className="flex items-center gap-1.5 text-slate-400 text-xs mb-1">
                <Clock className="w-3.5 h-3.5 text-emerald-600" />
                <span>Shelf Life</span>
              </div>
              <p className="text-xs font-bold text-slate-800">{product.shelfLifeDays || 7} Days</p>
            </div>
          </div>

          {/* Quantity Selector & Add to Cart */}
          <div className="pt-4 border-t border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700">
                Quantity ({product.unit}s): <span className="text-slate-400 font-normal">(Min: {product.minOrderQuantity || 1})</span>
              </span>
              <div className="flex items-center border border-slate-200 rounded-xl bg-white shadow-xs">
                <button
                  type="button"
                  onClick={() => handleQuantityChange(-1)}
                  disabled={isOutOfStock || quantity <= (product.minOrderQuantity || 1)}
                  className="p-2 text-slate-600 hover:text-emerald-700 disabled:opacity-40"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 text-sm font-bold text-slate-800">{quantity}</span>
                <button
                  type="button"
                  onClick={() => handleQuantityChange(1)}
                  disabled={isOutOfStock || quantity >= product.stock}
                  className="p-2 text-slate-600 hover:text-emerald-700 disabled:opacity-40"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className={`flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl font-bold text-sm shadow-md transition-all active:scale-98 ${
                  isOutOfStock
                    ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/25'
                }`}
              >
                <ShoppingBag className="w-5 h-5" />
                <span>Add {quantity} {product.unit} to Cart — ₹{product.price * quantity}</span>
              </button>
            </div>
          </div>

          {/* Farmer Card */}
          {product.farmer && (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={product.farmer.avatar || 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=150&q=80'}
                  alt={product.farmer.name}
                  className="w-12 h-12 rounded-xl object-cover ring-2 ring-emerald-500/30"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="font-bold text-slate-900 text-sm">{product.farmer.farmDetails?.farmName || product.farmer.name}</p>
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                  </div>
                  <p className="text-xs text-slate-500">
                    Grower: {product.farmer.name} • {product.farmer.address?.state || 'India'}
                  </p>
                </div>
              </div>
              <Link
                to={`/farmer/${product.farmer._id}`}
                className="text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-white border border-slate-200 hover:border-emerald-300 px-3 py-1.5 rounded-xl shadow-xs transition-colors"
              >
                View Farm Profile
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Reviews Section */}
      <section className="border-t border-slate-200 pt-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black text-slate-900">Buyer Reviews & Ratings</h2>
            <p className="text-slate-500 text-xs mt-0.5">Verified feedback from customers who bought this harvest</p>
          </div>
        </div>

        {/* Add Review Form (for logged in buyers) */}
        {isAuthenticated && isBuyer ? (
          <form
            onSubmit={handleReviewSubmit}
            className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4 max-w-2xl"
          >
            <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              <span>Leave a Review</span>
            </h3>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Your Rating</label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setRatingInput(star)}
                    className="p-1 focus:outline-none"
                  >
                    <Star
                      className={`w-6 h-6 transition-colors ${
                        star <= ratingInput
                          ? 'fill-amber-400 stroke-none'
                          : 'stroke-slate-300 fill-none hover:stroke-amber-400'
                      }`}
                    />
                  </button>
                ))}
                <span className="text-xs font-bold text-slate-600 ml-2">{ratingInput} of 5 Stars</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Your Feedback</label>
              <textarea
                rows={3}
                placeholder="Share your thoughts on freshness, packing, taste, delivery..."
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <button
              type="submit"
              disabled={submittingReview}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl text-xs shadow-sm transition-all disabled:opacity-50"
            >
              {submittingReview ? 'Submitting...' : 'Post Review'}
            </button>
          </form>
        ) : (
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-600">
            {isAuthenticated ? (
              <span>Only buyer accounts can leave reviews.</span>
            ) : (
              <span>
                Want to share your review?{' '}
                <Link to="/login" className="font-bold text-emerald-700 hover:underline">
                  Log in as a buyer
                </Link>
                .
              </span>
            )}
          </div>
        )}

        {/* Reviews List */}
        <div className="space-y-4">
          {reviews.length > 0 ? (
            reviews.map((r) => (
              <div key={r._id} className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={r.user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&q=80'}
                      alt={r.user?.name}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-xs font-bold text-slate-900">{r.user?.name || 'Verified Buyer'}</p>
                      <p className="text-[10px] text-slate-400">
                        {r.createdAt ? new Date(r.createdAt).toLocaleDateString() : 'Recently'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5 text-amber-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < r.rating ? 'fill-amber-400 stroke-none' : 'fill-slate-100 stroke-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed pt-1">{r.comment}</p>
              </div>
            ))
          ) : (
            <div className="bg-white p-8 rounded-2xl border border-dashed border-slate-200 text-center text-xs text-slate-500">
              No reviews yet. Be the first buyer to review this produce!
            </div>
          )}
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-slate-200 pt-10 space-y-6">
          <div>
            <h2 className="text-2xl font-black text-slate-900">Similar Farm Produce</h2>
            <p className="text-slate-500 text-xs">More fresh crops from the {product.category} category</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((rp) => (
              <ProductCard key={rp._id} product={rp} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
