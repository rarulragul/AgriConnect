const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');
const Review = require('../models/Review');
const Cart = require('../models/Cart');

const usersData = [
  {
    name: 'Admin Master',
    email: 'admin@agriconnect.com',
    password: 'Password123!',
    role: 'admin',
    phone: '+91 98765 00000',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80',
    address: {
      street: '101 Agri Tower, Ring Road',
      city: 'New Delhi',
      state: 'Delhi',
      zipCode: '110001',
      country: 'India',
    },
    isActive: true,
  },
  {
    name: 'Ramesh Patel',
    email: 'ramesh.farmer@agriconnect.com',
    password: 'Password123!',
    role: 'farmer',
    phone: '+91 98234 11223',
    avatar: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=300&q=80',
    address: {
      street: 'Kisan Marg, Dindori Tehsil',
      city: 'Nashik',
      state: 'Maharashtra',
      zipCode: '422004',
      country: 'India',
    },
    farmDetails: {
      farmName: 'Sahyadri Organic Orchards',
      farmSize: '25 Acres',
      location: 'Nashik, Maharashtra',
      experienceYears: 18,
      primaryCrops: ['Grapes', 'Pomegranates', 'Organic Tomatoes', 'Onions'],
      bio: 'Pioneering residue-free and export-grade organic farming for over 18 years in the fertile belts of Nashik.',
      isVerified: true,
    },
    isActive: true,
  },
  {
    name: 'Sunita Deshmukh',
    email: 'sunita.farmer@agriconnect.com',
    password: 'Password123!',
    role: 'farmer',
    phone: '+91 94220 55667',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    address: {
      street: 'Village Post Baramati',
      city: 'Pune',
      state: 'Maharashtra',
      zipCode: '413102',
      country: 'India',
    },
    farmDetails: {
      farmName: 'Deshmukh Bio-Flora & Dairy',
      farmSize: '15 Acres',
      location: 'Baramati, Pune',
      experienceYears: 12,
      primaryCrops: ['A2 Gir Cow Milk', 'Fresh Spinach', 'Carrots', 'Turmeric'],
      bio: 'Dedicated to traditional cow-based natural farming (Prakritik Kheti) with pure indigenous Gir cows.',
      isVerified: true,
    },
    isActive: true,
  },
  {
    name: 'Gurpreet Singh',
    email: 'gurpreet.farmer@agriconnect.com',
    password: 'Password123!',
    role: 'farmer',
    phone: '+91 98721 33445',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    address: {
      street: 'GT Road By-Pass',
      city: 'Ludhiana',
      state: 'Punjab',
      zipCode: '141001',
      country: 'India',
    },
    farmDetails: {
      farmName: 'Golden Grain Agro Farms',
      farmSize: '50 Acres',
      location: 'Ludhiana, Punjab',
      experienceYears: 24,
      primaryCrops: ['Sharbati Wheat', 'Basmati Rice', 'Mustard Seeds', 'Corn'],
      bio: 'Multi-generation family farm producing certified authentic premium long-grain Basmati and whole wheat.',
      isVerified: true,
    },
    isActive: true,
  },
  {
    name: 'Rahul Sharma',
    email: 'rahul.buyer@agriconnect.com',
    password: 'Password123!',
    role: 'buyer',
    phone: '+91 99100 88776',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    address: {
      street: 'Flat 402, Green Glen Layout, Bellandur',
      city: 'Bengaluru',
      state: 'Karnataka',
      zipCode: '560103',
      country: 'India',
    },
    isActive: true,
  },
  {
    name: 'Ananya Mehta',
    email: 'ananya.buyer@agriconnect.com',
    password: 'Password123!',
    role: 'buyer',
    phone: '+91 98200 44556',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
    address: {
      street: 'Plot 12, Bandra West',
      city: 'Mumbai',
      state: 'Maharashtra',
      zipCode: '400050',
      country: 'India',
    },
    isActive: true,
  },
];

const sampleProducts = [
  {
    title: 'Farm Fresh Organic Red Tomatoes',
    description: 'Plump, naturally vine-ripened red tomatoes grown without synthetic chemical pesticides. Harvested early morning to lock in freshness, sweetness, and deep lycopene content. Perfect for salads, purees, and curries.',
    category: 'Vegetables',
    subCategory: 'Solanaceous Crops',
    price: 38,
    originalPrice: 48,
    unit: 'kg',
    stock: 450,
    minOrderQuantity: 2,
    images: [
      'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1546470427-0d4db154ceb7?auto=format&fit=crop&w=800&q=80',
    ],
    farmerIndex: 1, // Ramesh
    location: { city: 'Nashik', state: 'Maharashtra', country: 'India' },
    isOrganic: true,
    certification: 'Jaivik Bharat & NPOP Certified',
    shelfLifeDays: 8,
    ratingsAverage: 4.8,
    ratingsQuantity: 34,
    isFeatured: true,
  },
  {
    title: 'Crisp Green Bell Peppers (Capsicum)',
    description: 'Hydroponically and greenhouse protected bell peppers with a crisp crunch and mild sweet profile. Excellent source of Vitamin C and antioxidants.',
    category: 'Vegetables',
    subCategory: 'Greenhouse Produce',
    price: 65,
    originalPrice: 80,
    unit: 'kg',
    stock: 220,
    minOrderQuantity: 1,
    images: [
      'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=800&q=80',
    ],
    farmerIndex: 1,
    location: { city: 'Nashik', state: 'Maharashtra', country: 'India' },
    isOrganic: true,
    certification: 'NPOP Organic',
    shelfLifeDays: 10,
    ratingsAverage: 4.7,
    ratingsQuantity: 19,
    isFeatured: true,
  },
  {
    title: 'Sweet Golden Alphonso Mangoes (Ratnagiri Grade)',
    description: 'World-famous GI-tagged Ratnagiri Alphonso Mangoes. Naturally straw-ripened with mesmerizing aroma and luscious golden pulp. Free from artificial carbide ripening.',
    category: 'Fruits',
    subCategory: 'Tropical Fruits',
    price: 950,
    originalPrice: 1200,
    unit: 'dozen',
    stock: 85,
    minOrderQuantity: 1,
    images: [
      'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=800&q=80',
    ],
    farmerIndex: 1,
    location: { city: 'Ratnagiri', state: 'Maharashtra', country: 'India' },
    isOrganic: true,
    certification: 'GI Tagged & Organic Certified',
    shelfLifeDays: 7,
    ratingsAverage: 5.0,
    ratingsQuantity: 42,
    isFeatured: true,
  },
  {
    title: 'Fresh Pomegranate (Bhagwa Variety)',
    description: 'Deep ruby-red arils with soft seeds and high brix sweetness. Directly handpicked from the sunny orchards of Maharashtra.',
    category: 'Fruits',
    subCategory: 'Orchard Fruits',
    price: 140,
    originalPrice: 175,
    unit: 'kg',
    stock: 310,
    minOrderQuantity: 2,
    images: [
      'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80',
    ],
    farmerIndex: 1,
    location: { city: 'Nashik', state: 'Maharashtra', country: 'India' },
    isOrganic: false,
    shelfLifeDays: 15,
    ratingsAverage: 4.6,
    ratingsQuantity: 28,
    isFeatured: false,
  },
  {
    title: 'Traditional A2 Gir Cow Vedic Bilona Ghee',
    description: 'Handcrafted using traditional Vedic Bilona method from curd of grass-fed indigenous Gir cows. Cultured, slow-cooked in brass cauldrons to preserve medicinal attributes and nutty aroma.',
    category: 'Dairy & Poultry',
    subCategory: 'Desi Ghee',
    price: 1850,
    originalPrice: 2200,
    unit: 'liter',
    stock: 60,
    minOrderQuantity: 1,
    images: [
      'https://images.unsplash.com/photo-1631451095765-2c91616fc9e6?auto=format&fit=crop&w=800&q=80',
    ],
    farmerIndex: 2, // Sunita
    location: { city: 'Pune', state: 'Maharashtra', country: 'India' },
    isOrganic: true,
    certification: 'Prakritik Kheti & A2 Verified',
    shelfLifeDays: 180,
    ratingsAverage: 4.9,
    ratingsQuantity: 65,
    isFeatured: true,
  },
  {
    title: 'Fresh Organic Baby Spinach (Palak)',
    description: 'Crisp, iron-rich tender spinach leaves cultivated using vermicompost and cow dung manure. Washed and hygienically bundled.',
    category: 'Vegetables',
    subCategory: 'Leafy Greens',
    price: 25,
    originalPrice: 35,
    unit: 'bunch',
    stock: 180,
    minOrderQuantity: 2,
    images: [
      'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=800&q=80',
    ],
    farmerIndex: 2,
    location: { city: 'Pune', state: 'Maharashtra', country: 'India' },
    isOrganic: true,
    certification: 'Jaivik Bharat',
    shelfLifeDays: 4,
    ratingsAverage: 4.6,
    ratingsQuantity: 15,
    isFeatured: false,
  },
  {
    title: 'Raw Organic Wildflower Honey',
    description: 'Unpasteurized, unfiltered honey gathered sustainably by apiarists placed across neem, mustard, and eucalyptus fields. Packed with natural pollen and live enzymes.',
    category: 'Spices & Herbs',
    subCategory: 'Natural Sweeteners',
    price: 490,
    originalPrice: 600,
    unit: 'kg',
    stock: 95,
    minOrderQuantity: 1,
    images: [
      'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=800&q=80',
    ],
    farmerIndex: 2,
    location: { city: 'Pune', state: 'Maharashtra', country: 'India' },
    isOrganic: true,
    certification: 'Wildcrafted Organic',
    shelfLifeDays: 365,
    ratingsAverage: 4.9,
    ratingsQuantity: 39,
    isFeatured: true,
  },
  {
    title: 'Pure Lakadong Turmeric Powder (High Curcumin 7.5%)',
    description: 'Finely ground from indigenous Lakadong variety known worldwide for exceptionally high curcumin concentration (7.5%+). Distinctive golden color and warm fragrance.',
    category: 'Spices & Herbs',
    subCategory: 'Powdered Spices',
    price: 360,
    originalPrice: 420,
    unit: 'kg',
    stock: 150,
    minOrderQuantity: 1,
    images: [
      'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80',
    ],
    farmerIndex: 2,
    location: { city: 'Pune', state: 'Maharashtra', country: 'India' },
    isOrganic: true,
    certification: 'High Curcumin Lab Certified',
    shelfLifeDays: 365,
    ratingsAverage: 4.8,
    ratingsQuantity: 24,
    isFeatured: false,
  },
  {
    title: 'Aged Himalayan Basmati Rice (1121 XXL Grain)',
    description: 'Extra-long grain Basmati rice aged for 24 months. Cooked grains expand over 2.5 times with fluffy non-sticky texture and regal aroma. Perfect for royal biryanis and pilafs.',
    category: 'Grains & Cereals',
    subCategory: 'Rice Varieties',
    price: 145,
    originalPrice: 180,
    unit: 'kg',
    stock: 800,
    minOrderQuantity: 5,
    images: [
      'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
    ],
    farmerIndex: 3, // Gurpreet
    location: { city: 'Ludhiana', state: 'Punjab', country: 'India' },
    isOrganic: false,
    shelfLifeDays: 360,
    ratingsAverage: 4.9,
    ratingsQuantity: 51,
    isFeatured: true,
  },
  {
    title: 'Heritage Sharbati Golden Whole Wheat',
    description: 'Heavy grain wheat cultivated in well-irrigated soils. Makes exceptionally soft, golden, puffed rotis that stay soft for hours. Free from fumigation chemicals.',
    category: 'Grains & Cereals',
    subCategory: 'Wheat & Flour',
    price: 48,
    originalPrice: 58,
    unit: 'kg',
    stock: 1200,
    minOrderQuantity: 10,
    images: [
      'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=800&q=80',
    ],
    farmerIndex: 3,
    location: { city: 'Ludhiana', state: 'Punjab', country: 'India' },
    isOrganic: true,
    certification: 'Residue Free Tested',
    shelfLifeDays: 180,
    ratingsAverage: 4.7,
    ratingsQuantity: 31,
    isFeatured: false,
  },
  {
    title: 'Desi Chana / Brown Chickpeas (Unpolished)',
    description: '100% unpolished desi chickpeas rich in dietary fiber and plant protein. Retains its natural brown outer skin without water-polishing or chemical gloss.',
    category: 'Pulses & Legumes',
    subCategory: 'Whole Pulses',
    price: 88,
    originalPrice: 105,
    unit: 'kg',
    stock: 450,
    minOrderQuantity: 2,
    images: [
      'https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?auto=format&fit=crop&w=800&q=80',
    ],
    farmerIndex: 3,
    location: { city: 'Ludhiana', state: 'Punjab', country: 'India' },
    isOrganic: true,
    certification: 'Jaivik Bharat',
    shelfLifeDays: 180,
    ratingsAverage: 4.7,
    ratingsQuantity: 17,
    isFeatured: false,
  },
  {
    title: 'Organic Cow Dung Vermicompost (Enriched with Trichoderma)',
    description: 'Odorless dark brown organic fertilizer prepared from microbial composting of desi cow manure with earthworms. Loaded with beneficial soil bacteria, nitrogen, phosphorus, and potassium.',
    category: 'Organic Fertilizers',
    subCategory: 'Compost & Bio-Fertilizer',
    price: 22,
    originalPrice: 30,
    unit: 'kg',
    stock: 1500,
    minOrderQuantity: 10,
    images: [
      'https://images.unsplash.com/photo-1622383563227-04401ab4e5ea?auto=format&fit=crop&w=800&q=80',
    ],
    farmerIndex: 2,
    location: { city: 'Pune', state: 'Maharashtra', country: 'India' },
    isOrganic: true,
    certification: 'FCO 1985 Compliant',
    shelfLifeDays: 365,
    ratingsAverage: 4.9,
    ratingsQuantity: 44,
    isFeatured: true,
  },
  {
    title: 'Heirloom High-Yielding Tomato Seeds (Open Pollinated)',
    description: 'Non-hybrid heirloom seeds with 92% germination rate. Drought tolerant and disease resistant. Produces intensely flavorful fruit suitable for seed-saving.',
    category: 'Seeds & Seedlings',
    subCategory: 'Vegetable Seeds',
    price: 120,
    originalPrice: 150,
    unit: 'bag',
    stock: 350,
    minOrderQuantity: 1,
    images: [
      'https://images.unsplash.com/photo-1598880940371-c756e015fea1?auto=format&fit=crop&w=800&q=80',
    ],
    farmerIndex: 1,
    location: { city: 'Nashik', state: 'Maharashtra', country: 'India' },
    isOrganic: true,
    certification: 'NSC Tested',
    shelfLifeDays: 720,
    ratingsAverage: 4.5,
    ratingsQuantity: 12,
    isFeatured: false,
  },
  {
    title: 'Cold-Pressed Virgin Mustard Oil (Kachi Ghani)',
    description: 'Slow-pressed in traditional wooden Kolhu at low temperatures without chemical refining. Intense pungency, rich in Omega-3 and natural preservatives.',
    category: 'Spices & Herbs',
    subCategory: 'Edible Oils',
    price: 195,
    originalPrice: 240,
    unit: 'liter',
    stock: 280,
    minOrderQuantity: 1,
    images: [
      'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80',
    ],
    farmerIndex: 3,
    location: { city: 'Ludhiana', state: 'Punjab', country: 'India' },
    isOrganic: true,
    certification: 'Traditional Kolhu Certified',
    shelfLifeDays: 240,
    ratingsAverage: 4.8,
    ratingsQuantity: 27,
    isFeatured: false,
  },
];

const seedDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/agriconnect';
    await mongoose.connect(mongoUri);
    console.log('[Seeder] Connected to MongoDB database successfully.');

    // Clear existing collections
    await User.deleteMany({});
    await Product.deleteMany({});
    await Order.deleteMany({});
    await Review.deleteMany({});
    await Cart.deleteMany({});
    console.log('[Seeder] Cleaned existing collections.');

    // Create users (password will be hashed via pre-save hook)
    const createdUsers = [];
    for (const u of usersData) {
      const user = await User.create(u);
      createdUsers.push(user);
    }
    console.log(`[Seeder] Created ${createdUsers.length} users (1 Admin, 3 Farmers, 2 Buyers).`);

    // Create products
    const createdProducts = [];
    for (const p of sampleProducts) {
      const farmerUser = createdUsers[p.farmerIndex];
      const product = await Product.create({
        ...p,
        farmer: farmerUser._id,
      });
      createdProducts.push(product);
    }
    console.log(`[Seeder] Created ${createdProducts.length} agricultural products.`);

    // Create sample reviews
    const buyer1 = createdUsers[4];
    const buyer2 = createdUsers[5];

    const reviewsData = [
      {
        product: createdProducts[0]._id, // Tomatoes
        user: buyer1._id,
        rating: 5,
        comment: 'Incredible fresh tomatoes! Arrived in sturdy crates without any bruising. Truly taste like real home-grown garden produce.',
      },
      {
        product: createdProducts[0]._id,
        user: buyer2._id,
        rating: 5,
        comment: 'So sweet and juicy! You can clearly tell the difference from market bought ones. Ramesh ji is a fantastic farmer.',
      },
      {
        product: createdProducts[2]._id, // Alphonso Mangoes
        user: buyer1._id,
        rating: 5,
        comment: 'The scent of these Alphonso mangoes filled our entire home! Absolutely genuine Ratnagiri sweetness.',
      },
      {
        product: createdProducts[4]._id, // A2 Desi Ghee
        user: buyer2._id,
        rating: 5,
        comment: 'Best Vedic Bilona Ghee ever tried. Rich golden granules with nostalgic village aroma.',
      },
      {
        product: createdProducts[8]._id, // Basmati Rice
        user: buyer1._id,
        rating: 5,
        comment: 'Extra long grains and outstanding fragrance. Gurpreet ji packed this with great care.',
      },
    ];

    for (const r of reviewsData) {
      await Review.create(r);
    }
    console.log(`[Seeder] Created ${reviewsData.length} reviews and calculated ratings.`);

    // Create sample orders
    const sampleOrders = [
      {
        buyer: buyer1._id,
        items: [
          {
            product: createdProducts[0]._id,
            farmer: createdProducts[0].farmer,
            title: createdProducts[0].title,
            quantity: 5,
            unit: createdProducts[0].unit,
            price: createdProducts[0].price,
            image: createdProducts[0].images[0],
            status: 'Delivered',
          },
          {
            product: createdProducts[8]._id,
            farmer: createdProducts[8].farmer,
            title: createdProducts[8].title,
            quantity: 10,
            unit: createdProducts[8].unit,
            price: createdProducts[8].price,
            image: createdProducts[8].images[0],
            status: 'Delivered',
          },
        ],
        shippingAddress: {
          fullName: buyer1.name,
          phone: buyer1.phone,
          street: buyer1.address.street,
          city: buyer1.address.city,
          state: buyer1.address.state,
          zipCode: buyer1.address.zipCode,
          country: buyer1.address.country,
        },
        paymentMethod: 'COD',
        isPaid: true,
        paidAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        itemsPrice: 5 * 38 + 10 * 145, // 190 + 1450 = 1640
        shippingPrice: 0,
        taxPrice: 82,
        totalPrice: 1722,
        orderStatus: 'Delivered',
        deliveredAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        timeline: [
          { status: 'Order Placed', note: 'Order registered via Cash on Delivery.', date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000) },
          { status: 'Confirmed', note: 'Farmer confirmed availability.', date: new Date(Date.now() - 3.5 * 24 * 60 * 60 * 1000) },
          { status: 'Shipped', note: 'Consignment dispatched via AgriExpress Logistics.', date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) },
          { status: 'Delivered', note: 'Delivered to buyer doorstep. Cash collected.', date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) },
        ],
      },
      {
        buyer: buyer2._id,
        items: [
          {
            product: createdProducts[4]._id, // A2 Ghee
            farmer: createdProducts[4].farmer,
            title: createdProducts[4].title,
            quantity: 2,
            unit: createdProducts[4].unit,
            price: createdProducts[4].price,
            image: createdProducts[4].images[0],
            status: 'Processing',
          },
          {
            product: createdProducts[6]._id, // Wild Honey
            farmer: createdProducts[6].farmer,
            title: createdProducts[6].title,
            quantity: 1,
            unit: createdProducts[6].unit,
            price: createdProducts[6].price,
            image: createdProducts[6].images[0],
            status: 'Processing',
          },
        ],
        shippingAddress: {
          fullName: buyer2.name,
          phone: buyer2.phone,
          street: buyer2.address.street,
          city: buyer2.address.city,
          state: buyer2.address.state,
          zipCode: buyer2.address.zipCode,
          country: buyer2.address.country,
        },
        paymentMethod: 'Simulated_Online',
        paymentResult: {
          id: `SIM_TEST_${Date.now()}`,
          status: 'COMPLETED (TEST SIMULATION)',
          updateTime: new Date().toISOString(),
          paymentGateway: 'AgriPay Sandbox',
        },
        isPaid: true,
        paidAt: new Date(),
        itemsPrice: 2 * 1850 + 1 * 490, // 3700 + 490 = 4190
        shippingPrice: 0,
        taxPrice: 209.5,
        totalPrice: 4399.5,
        orderStatus: 'Processing',
        timeline: [
          { status: 'Order Placed', note: 'Paid via Simulated Online Sandbox.', date: new Date(Date.now() - 12 * 60 * 60 * 1000) },
          { status: 'Processing', note: 'Farmer Sunita is packing fresh farm harvest.', date: new Date(Date.now() - 4 * 60 * 60 * 1000) },
        ],
      },
    ];

    for (const o of sampleOrders) {
      await Order.create(o);
    }
    console.log(`[Seeder] Created ${sampleOrders.length} sample orders with tracking timelines.`);

    console.log('\n===========================================');
    console.log(' SEEDING COMPLETE! Test Credentials:');
    console.log(' Admin:   admin@agriconnect.com / Password123!');
    console.log(' Farmer:  ramesh.farmer@agriconnect.com / Password123!');
    console.log(' Farmer:  sunita.farmer@agriconnect.com / Password123!');
    console.log(' Farmer:  gurpreet.farmer@agriconnect.com / Password123!');
    console.log(' Buyer:   rahul.buyer@agriconnect.com / Password123!');
    console.log(' Buyer:   ananya.buyer@agriconnect.com / Password123!');
    console.log('===========================================\n');

    process.exit(0);
  } catch (error) {
    console.error('[Seeder Error]:', error);
    process.exit(1);
  }
};

seedDB();
