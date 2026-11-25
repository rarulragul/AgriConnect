import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Upload,
  Plus,
  Trash2,
  ShieldCheck,
  Package,
  Calendar,
  Sparkles,
  Link as LinkIcon,
} from 'lucide-react';
import { productService } from '../services/productService';
import { useToast } from '../context/ToastContext';
import LoadingSpinner from '../components/LoadingSpinner';

const CATEGORIES = [
  'Vegetables',
  'Fruits',
  'Grains & Cereals',
  'Pulses & Legumes',
  'Dairy & Poultry',
  'Spices & Herbs',
  'Seeds & Seedlings',
  'Organic Fertilizers',
];

const UNITS = ['kg', 'quintal', 'ton', 'crate', 'dozen', 'bunch', 'bag', 'liter', 'box'];

export default function AddEditProductPage() {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();
  const toast = useToast();

  const [loading, setLoading] = useState(isEditMode);
  const [saving, setSaving] = useState(false);

  // Form Fields
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Vegetables');
  const [subCategory, setSubCategory] = useState('');
  const [price, setPrice] = useState('');
  const [originalPrice, setOriginalPrice] = useState('');
  const [unit, setUnit] = useState('kg');
  const [stock, setStock] = useState('');
  const [minOrderQuantity, setMinOrderQuantity] = useState('1');
  const [isOrganic, setIsOrganic] = useState(false);
  const [certification, setCertification] = useState('');
  const [harvestDate, setHarvestDate] = useState(new Date().toISOString().split('T')[0]);
  const [shelfLifeDays, setShelfLifeDays] = useState('7');
  const [description, setDescription] = useState('');
  const [images, setImages] = useState([]);
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);

  useEffect(() => {
    if (isEditMode) {
      const fetchProduct = async () => {
        try {
          setLoading(true);
          const res = await productService.getProductById(id);
          if (res.success && res.product) {
            const p = res.product;
            setTitle(p.title || '');
            setCategory(p.category || 'Vegetables');
            setSubCategory(p.subCategory || '');
            setPrice(p.price?.toString() || '');
            setOriginalPrice(p.originalPrice ? p.originalPrice.toString() : '');
            setUnit(p.unit || 'kg');
            setStock(p.stock?.toString() || '0');
            setMinOrderQuantity(p.minOrderQuantity?.toString() || '1');
            setIsOrganic(Boolean(p.isOrganic));
            setCertification(p.certification || '');
            setHarvestDate(
              p.harvestDate
                ? new Date(p.harvestDate).toISOString().split('T')[0]
                : new Date().toISOString().split('T')[0]
            );
            setShelfLifeDays(p.shelfLifeDays?.toString() || '7');
            setDescription(p.description || '');
            setImages(p.images || []);
          }
        } catch (error) {
          console.error('Failed to load product:', error);
          toast.error('Could not load product details');
          navigate('/dashboard/farmer/products');
        } finally {
          setLoading(false);
        }
      };

      fetchProduct();
    }
  }, [id, isEditMode]);

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploadingImage(true);
      const res = await productService.uploadImage(file);
      if (res.success && res.url) {
        setImages((prev) => [...prev, res.url]);
        toast.success('Image uploaded successfully');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Image upload failed');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleAddImageUrl = () => {
    if (imageUrlInput.trim()) {
      setImages((prev) => [...prev, imageUrlInput.trim()]);
      setImageUrlInput('');
    }
  };

  const handleRemoveImage = (indexToRemove) => {
    setImages((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !price || !stock || !description.trim()) {
      toast.error('Please fill in title, price, stock, and description');
      return;
    }

    try {
      setSaving(true);
      const payload = {
        title: title.trim(),
        category,
        subCategory: subCategory.trim(),
        price: Number(price),
        originalPrice: originalPrice ? Number(originalPrice) : null,
        unit,
        stock: Number(stock),
        minOrderQuantity: Number(minOrderQuantity) || 1,
        isOrganic,
        certification: isOrganic ? certification.trim() : '',
        harvestDate: new Date(harvestDate),
        shelfLifeDays: Number(shelfLifeDays) || 7,
        description: description.trim(),
        images:
          images.length > 0
            ? images
            : ['https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80'],
      };

      if (isEditMode) {
        const res = await productService.updateProduct(id, payload);
        if (res.success) {
          toast.success('Harvest listing updated successfully!');
          navigate('/dashboard/farmer/products');
        }
      } else {
        const res = await productService.createProduct(payload);
        if (res.success) {
          toast.success('Harvest listing published to marketplace!');
          navigate('/dashboard/farmer/products');
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save listing');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <LoadingSpinner text="Loading listing information..." />;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Back button */}
      <button
        onClick={() => navigate('/dashboard/farmer/products')}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-emerald-700"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to My Listings</span>
      </button>

      {/* Header */}
      <div>
        <h1 className="text-3xl font-black text-slate-900">
          {isEditMode ? 'Edit Farm Harvest Listing' : 'List New Farm Harvest'}
        </h1>
        <p className="text-slate-500 text-xs mt-1">
          Provide accurate details to attract verified buyers, restaurants, and wholesalers
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Details Card */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-5">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-700 border-b border-slate-100 pb-3">
            Produce Identification
          </h2>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Produce / Crop Title *</label>
            <input
              type="text"
              required
              placeholder="e.g. Farm Fresh Organic Red Tomatoes (Residue Free)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Subcategory / Variety</label>
              <input
                type="text"
                placeholder="e.g. Sharbati, Ratnagiri Alphonso, Desi Gir"
                value={subCategory}
                onChange={(e) => setSubCategory(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white"
              />
            </div>
          </div>
        </div>

        {/* Pricing & Stock Card */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-5">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-700 border-b border-slate-100 pb-3">
            Pricing, Unit & Inventory
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Price (₹) *</label>
              <input
                type="number"
                required
                min="0"
                step="any"
                placeholder="e.g. 45"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Original Price (₹) (Optional Discount)</label>
              <input
                type="number"
                min="0"
                step="any"
                placeholder="e.g. 55"
                value={originalPrice}
                onChange={(e) => setOriginalPrice(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Selling Unit *</label>
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white"
              >
                {UNITS.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Available Stock ({unit}s) *</label>
              <input
                type="number"
                required
                min="0"
                placeholder="e.g. 500"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Minimum Order Quantity ({unit}s)</label>
              <input
                type="number"
                min="1"
                placeholder="e.g. 2"
                value={minOrderQuantity}
                onChange={(e) => setMinOrderQuantity(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white"
              />
            </div>
          </div>
        </div>

        {/* Harvest & Quality Certifications Card */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-5">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-700 border-b border-slate-100 pb-3">
            Harvest & Organic Certification
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Harvest Date</label>
              <input
                type="date"
                value={harvestDate}
                onChange={(e) => setHarvestDate(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Estimated Shelf Life (Days)</label>
              <input
                type="number"
                min="1"
                placeholder="e.g. 10"
                value={shelfLifeDays}
                onChange={(e) => setShelfLifeDays(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white"
              />
            </div>
          </div>

          <div className="p-4 bg-emerald-50/60 border border-emerald-100 rounded-2xl space-y-3">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isOrganic}
                onChange={(e) => setIsOrganic(e.target.checked)}
                className="w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500"
              />
              <span className="text-xs font-bold text-emerald-900 flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                This Produce is Certified Organic / Residue Free
              </span>
            </label>

            {isOrganic && (
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Certification Authority / Program Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Jaivik Bharat, NPOP Certified, Prakritik Kheti"
                  value={certification}
                  onChange={(e) => setCertification(e.target.value)}
                  className="w-full bg-white border border-emerald-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500"
                />
              </div>
            )}
          </div>
        </div>

        {/* Media & Images Card */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-5">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-700 border-b border-slate-100 pb-3">
            Product Images
          </h2>

          <div className="flex flex-col sm:flex-row gap-4">
            {/* Direct Upload button */}
            <label className="flex-1 flex flex-col items-center justify-center p-6 border-2 border-dashed border-slate-200 rounded-2xl hover:border-emerald-500 cursor-pointer bg-slate-50 hover:bg-emerald-50/30 transition-colors">
              <Upload className="w-8 h-8 text-emerald-600 mb-2" />
              <span className="text-xs font-bold text-slate-800">
                {uploadingImage ? 'Uploading Image...' : 'Click to Upload from Device'}
              </span>
              <span className="text-[10px] text-slate-400 mt-1">JPG, PNG, WEBP up to 5MB</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                disabled={uploadingImage}
                className="hidden"
              />
            </label>

            {/* URL Input */}
            <div className="flex-1 space-y-2">
              <label className="block text-xs font-bold text-slate-700">Or Paste Image URL</label>
              <div className="flex gap-2">
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={imageUrlInput}
                  onChange={(e) => setImageUrlInput(e.target.value)}
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white"
                />
                <button
                  type="button"
                  onClick={handleAddImageUrl}
                  className="bg-slate-900 text-white px-3 py-2 rounded-xl text-xs font-bold hover:bg-slate-800"
                >
                  Add
                </button>
              </div>
              <p className="text-[10px] text-slate-400">High-resolution produce images increase buyer trust</p>
            </div>
          </div>

          {/* Uploaded Thumbnails */}
          {images.length > 0 && (
            <div className="flex gap-3 overflow-x-auto pt-2">
              {images.map((img, idx) => (
                <div key={idx} className="relative w-24 h-24 rounded-2xl overflow-hidden border border-slate-200 shrink-0 group">
                  <img src={img} alt="" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(idx)}
                    className="absolute top-1 right-1 p-1 bg-rose-600 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Description Card */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-5">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-700 border-b border-slate-100 pb-3">
            Description & Farming Notes
          </h2>

          <div>
            <textarea
              required
              rows={5}
              placeholder="Describe taste, soil type, irrigation method, packaging, and culinary uses..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs text-slate-800 leading-relaxed focus:outline-none focus:border-emerald-500 focus:bg-white"
            />
          </div>
        </div>

        {/* Submit Bar */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate('/dashboard/farmer/products')}
            className="px-5 py-3 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-3 rounded-xl text-xs shadow-md shadow-emerald-600/25 transition-all disabled:opacity-50 active:scale-95"
          >
            {saving ? 'Saving Harvest...' : isEditMode ? 'Update Listing' : 'Publish Listing'}
          </button>
        </div>
      </form>
    </div>
  );
}
