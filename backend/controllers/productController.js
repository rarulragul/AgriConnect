const Product = require('../models/Product');
const Review = require('../models/Review');

// @desc    Get all products with filtering, search, sorting, and pagination
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res, next) => {
  try {
    const {
      keyword,
      category,
      minPrice,
      maxPrice,
      isOrganic,
      inStock,
      state,
      farmer,
      sort,
      page = 1,
      limit = 12,
    } = req.query;

    const query = {};

    // Only active products by default unless farmer looking at own
    if (!farmer) {
      query.status = { $ne: 'inactive' };
    }

    // Keyword search (title or description)
    if (keyword && keyword.trim() !== '') {
      query.$or = [
        { title: { $regex: keyword.trim(), $options: 'i' } },
        { description: { $regex: keyword.trim(), $options: 'i' } },
        { category: { $regex: keyword.trim(), $options: 'i' } },
      ];
    }

    // Category filter
    if (category && category !== 'All') {
      query.category = category;
    }

    // Price range filter
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    // Organic filter
    if (isOrganic === 'true') {
      query.isOrganic = true;
    }

    // In-stock filter
    if (inStock === 'true') {
      query.stock = { $gt: 0 };
    }

    // State / Location filter
    if (state && state !== 'All') {
      query['location.state'] = { $regex: state, $options: 'i' };
    }

    // Farmer filter
    if (farmer) {
      query.farmer = farmer;
    }

    // Sorting
    let sortOptions = { createdAt: -1 }; // default newest
    if (sort === 'price-low') {
      sortOptions = { price: 1 };
    } else if (sort === 'price-high') {
      sortOptions = { price: -1 };
    } else if (sort === 'rating') {
      sortOptions = { ratingsAverage: -1 };
    } else if (sort === 'popular') {
      sortOptions = { ratingsQuantity: -1 };
    }

    const pageNumber = Math.max(1, parseInt(page, 10));
    const pageSize = Math.max(1, parseInt(limit, 10));
    const skip = (pageNumber - 1) * pageSize;

    const total = await Product.countDocuments(query);
    const products = await Product.find(query)
      .populate('farmer', 'name avatar farmDetails phone address')
      .sort(sortOptions)
      .skip(skip)
      .limit(pageSize);

    res.status(200).json({
      success: true,
      count: products.length,
      total,
      page: pageNumber,
      pages: Math.ceil(total / pageSize),
      products,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get featured products
// @route   GET /api/products/featured
// @access  Public
const getFeaturedProducts = async (req, res, next) => {
  try {
    const products = await Product.find({ status: 'active' })
      .populate('farmer', 'name avatar farmDetails')
      .sort({ isFeatured: -1, ratingsAverage: -1, createdAt: -1 })
      .limit(8);

    res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get categories with product count
// @route   GET /api/products/categories
// @access  Public
const getCategories = async (req, res, next) => {
  try {
    const categories = await Product.aggregate([
      { $match: { status: 'active' } },
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    res.status(200).json({
      success: true,
      categories: categories.map((c) => ({ name: c._id, count: c.count })),
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single product by ID
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id).populate(
      'farmer',
      'name avatar phone address farmDetails createdAt'
    );

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    // Also fetch reviews for this product
    const reviews = await Review.find({ product: product._id })
      .populate('user', 'name avatar')
      .sort({ createdAt: -1 });

    // Also get 4 related products in same category
    const relatedProducts = await Product.find({
      category: product.category,
      _id: { $ne: product._id },
      status: 'active',
    })
      .limit(4)
      .select('title price unit images isOrganic ratingsAverage stock');

    res.status(200).json({
      success: true,
      product,
      reviews,
      relatedProducts,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new product
// @route   POST /api/products
// @access  Private (Farmer, Admin)
const createProduct = async (req, res, next) => {
  try {
    const {
      title,
      description,
      category,
      subCategory,
      price,
      originalPrice,
      unit,
      stock,
      minOrderQuantity,
      images,
      location,
      isOrganic,
      certification,
      harvestDate,
      shelfLifeDays,
      isFeatured,
    } = req.body;

    // Use user's farm details if location not provided
    const productLocation = {
      city: location?.city || req.user.address?.city || 'Nashik',
      state: location?.state || req.user.address?.state || 'Maharashtra',
      country: location?.country || 'India',
    };

    const product = await Product.create({
      title,
      description,
      category,
      subCategory: subCategory || '',
      price: Number(price),
      originalPrice: originalPrice ? Number(originalPrice) : null,
      unit: unit || 'kg',
      stock: Number(stock),
      minOrderQuantity: Number(minOrderQuantity) || 1,
      images: Array.isArray(images) && images.length > 0 ? images : [
        'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80'
      ],
      farmer: req.user._id,
      location: productLocation,
      isOrganic: Boolean(isOrganic),
      certification: certification || '',
      harvestDate: harvestDate || new Date(),
      shelfLifeDays: Number(shelfLifeDays) || 7,
      isFeatured: req.user.role === 'admin' ? Boolean(isFeatured) : false,
      status: Number(stock) > 0 ? 'active' : 'out_of_stock',
    });

    res.status(201).json({
      success: true,
      message: 'Product listing created successfully',
      product,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private (Farmer owner, Admin)
const updateProduct = async (req, res, next) => {
  try {
    let product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    // Check ownership
    if (
      product.farmer.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to update this product listing',
      });
    }

    // Update stock-related status
    if (req.body.stock !== undefined) {
      req.body.status = Number(req.body.stock) > 0 ? 'active' : 'out_of_stock';
    }

    product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      product,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private (Farmer owner, Admin)
const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    // Check ownership
    if (
      product.farmer.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to delete this product listing',
      });
    }

    await Product.findByIdAndDelete(req.params.id);
    await Review.deleteMany({ product: req.params.id });

    res.status(200).json({
      success: true,
      message: 'Product listing deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get products listed by logged-in farmer
// @route   GET /api/products/farmer/my-products
// @access  Private (Farmer)
const getFarmerProducts = async (req, res, next) => {
  try {
    const products = await Product.find({ farmer: req.user._id }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProducts,
  getFeaturedProducts,
  getCategories,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getFarmerProducts,
};
