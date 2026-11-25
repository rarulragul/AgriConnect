const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please enter product title'],
      trim: true,
      maxlength: [120, 'Product title cannot exceed 120 characters'],
    },
    description: {
      type: String,
      required: [true, 'Please enter product description'],
      maxlength: [3000, 'Description cannot exceed 3000 characters'],
    },
    category: {
      type: String,
      required: [true, 'Please select a category'],
      enum: [
        'Vegetables',
        'Fruits',
        'Grains & Cereals',
        'Pulses & Legumes',
        'Dairy & Poultry',
        'Spices & Herbs',
        'Seeds & Seedlings',
        'Organic Fertilizers',
      ],
      index: true,
    },
    subCategory: {
      type: String,
      default: '',
    },
    price: {
      type: Number,
      required: [true, 'Please specify product price'],
      min: [0, 'Price must be positive'],
    },
    originalPrice: {
      type: Number,
      default: null, // For showing discounts if applicable
    },
    unit: {
      type: String,
      required: [true, 'Please specify unit (e.g., kg, ton, quintal, crate)'],
      enum: ['kg', 'quintal', 'ton', 'crate', 'dozen', 'bunch', 'bag', 'liter', 'box'],
      default: 'kg',
    },
    stock: {
      type: Number,
      required: [true, 'Please specify available stock'],
      min: [0, 'Stock cannot be negative'],
      default: 0,
    },
    minOrderQuantity: {
      type: Number,
      default: 1,
      min: [1, 'Minimum order quantity must be at least 1'],
    },
    images: [
      {
        type: String,
        required: true,
      },
    ],
    farmer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    location: {
      city: { type: String, required: true },
      state: { type: String, required: true },
      country: { type: String, default: 'India' },
    },
    isOrganic: {
      type: Boolean,
      default: false,
    },
    certification: {
      type: String,
      default: '', // e.g., 'NPOP Certified', 'Jaivik Bharat'
    },
    harvestDate: {
      type: Date,
      default: Date.now,
    },
    shelfLifeDays: {
      type: Number,
      default: 7,
    },
    ratingsAverage: {
      type: Number,
      default: 4.5,
      min: [1, 'Rating must be at least 1.0'],
      max: [5, 'Rating cannot exceed 5.0'],
      set: (val) => Math.round(val * 10) / 10,
    },
    ratingsQuantity: {
      type: Number,
      default: 0,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      enum: ['active', 'out_of_stock', 'inactive'],
      default: 'active',
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Compound text index for search
productSchema.index({ title: 'text', description: 'text', category: 'text' });

module.exports = mongoose.model('Product', productSchema);
