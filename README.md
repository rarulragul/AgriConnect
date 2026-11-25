# AgriConnect – Smart Agriculture Marketplace 🌱🌾

**AgriConnect** is a complete, production-grade MERN Stack web application designed to connect agricultural producers and farmers directly with grocery retailers, wholesalers, and food-conscious consumers. By eliminating unfair intermediary markups, AgriConnect ensures fair prices for farmers and farm-fresh produce for buyers.

---

## 🌟 Key Features

### 👨‍🌾 1. Farmer Portal
- **Farmer Profile**: Farm name, location, total acreage, specialized crops, experience, and verification badges.
- **Produce CRUD Operations**: List new agricultural crops, configure units (`kg`, `quintal`, `ton`, `crate`, `dozen`, `bag`, `liter`), pricing, stock, minimum order quantities, and harvest dates.
- **Residue-Free & Organic Certifications**: Highlight certified Jaivik Bharat, NPOP, or Prakritik Kheti badges.
- **Image Uploads**: Upload produce photos from device with mime-type & 5MB file-size validation or provide image URLs.
- **Order Dispatch Management**: View incoming buyer orders, review recipient address, and update harvest/shipment status (`Pending` ➔ `Confirmed` ➔ `Processing/Harvesting` ➔ `Shipped` ➔ `Delivered`).
- **Sales Analytics & Charts**: Interactive Recharts graphs showing 6-month revenue trends, category breakdown, inventory alerts, and earnings.

### 🛒 2. Buyer Experience
- **Marketplace Discovery**: Filter by 8 agricultural categories, price range, state/location, in-stock only, and certified organic only. Sort by price, newest, or ratings.
- **Product Details & Provenance**: View crop pictures, harvest dates, shelf-life, and direct links to the farmer's public farm profile.
- **Interactive Shopping Cart**: Live quantity adjusters, stock-limit validation, free-shipping threshold bar, and item deletion.
- **Transparent Checkout**: Server-calculated item totals, logistics fees, and taxes with safe inventory reservation to prevent overselling.
- **Order Tracking & Invoices**: Visual step-by-step progress timeline from field harvest to doorstep delivery, with printable receipts (`window.print()`).
- **Ratings & Reviews**: Post star ratings and comments on purchased harvests to guide other buyers.

### 🛡️ 3. Master Admin Console
- **Platform Analytics**: Gross Merchandise Value (GMV), total orders, active listings, registered farmers, and consumer accounts.
- **User Management**: View all users, search by name/email, toggle accounts active or suspended, and manage roles.
- **Listing Moderation**: Moderate farm listings, toggle **Featured** badges for top crops, and delete fraudulent entries.
- **Global Orders Oversight**: Monitor all transactions across all farmers and update platform delivery statuses.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 19, Vite, Tailwind CSS, Lucide React, Recharts, Axios, React Router DOM |
| **Backend** | Node.js, Express.js, JWT, bcryptjs, Multer, Morgan, CORS |
| **Database** | MongoDB & MongoDB Atlas with Mongoose ODM |
| **Security** | Safe stock decrement, server-validated prices, bcrypt hashing, JWT route guards |

---

## 📂 Project Structure

```text
AgriConnect/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/
│   │   ├── analyticsController.js# Farmer and Admin analytics
│   │   ├── authController.js     # Register, Login, Profile, Password
│   │   ├── cartController.js     # Shopping cart operations
│   │   ├── orderController.js    # Order creation, stock reservation & tracking
│   │   ├── productController.js  # Produce CRUD, filters, search & pagination
│   │   ├── reviewController.js   # Buyer reviews & ratings aggregation
│   │   └── userController.js     # User management & public farm profiles
│   ├── middleware/
│   │   ├── auth.js               # JWT protection & role-based authorization
│   │   ├── errorHandler.js       # Global error & 404 middleware
│   │   └── upload.js             # Multer image upload with validation
│   ├── models/
│   │   ├── Cart.js               # User cart schema
│   │   ├── Order.js              # Order snapshot, pricing, & timeline schema
│   │   ├── Product.js            # Agricultural crop listing schema
│   │   ├── Review.js             # Product reviews schema with auto-average hook
│   │   └── User.js               # User & Farmer schema with bcrypt hashing
│   ├── routes/
│   │   ├── analyticsRoutes.js
│   │   ├── authRoutes.js
│   │   ├── cartRoutes.js
│   │   ├── orderRoutes.js
│   │   ├── productRoutes.js
│   │   ├── reviewRoutes.js
│   │   ├── uploadRoutes.js
│   │   └── userRoutes.js
│   ├── utils/
│   │   ├── generateToken.js      # JWT token generator
│   │   └── seeder.js             # Realistic database seeder script
│   ├── uploads/                  # Uploaded images directory
│   ├── .env.example
│   ├── package.json
│   └── server.js                 # Express server entry point
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Footer.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── OrderStatusBadge.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx   # Authentication context & user state
│   │   │   ├── CartContext.jsx   # Shopping cart context & counters
│   │   │   └── ToastContext.jsx  # Notification alert system
│   │   ├── pages/
│   │   │   ├── AboutPage.jsx
│   │   │   ├── AddEditProductPage.jsx
│   │   │   ├── AdminDashboardPage.jsx
│   │   │   ├── AdminOrdersPage.jsx
│   │   │   ├── AdminProductsPage.jsx
│   │   │   ├── AdminUsersPage.jsx
│   │   │   ├── BuyerDashboardPage.jsx
│   │   │   ├── CartPage.jsx
│   │   │   ├── CheckoutPage.jsx
│   │   │   ├── ContactPage.jsx
│   │   │   ├── FarmerDashboardPage.jsx
│   │   │   ├── FarmerOrdersPage.jsx
│   │   │   ├── FarmerProductsPage.jsx
│   │   │   ├── FarmerProfilePage.jsx
│   │   │   ├── HomePage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── MarketplacePage.jsx
│   │   │   ├── NotFoundPage.jsx
│   │   │   ├── OrderDetailPage.jsx
│   │   │   ├── OrdersPage.jsx
│   │   │   ├── ProductDetailsPage.jsx
│   │   │   ├── ProfilePage.jsx
│   │   │   └── RegisterPage.jsx
│   │   ├── services/
│   │   │   ├── analyticsService.js
│   │   │   ├── api.js            # Axios client with JWT interceptor
│   │   │   ├── authService.js
│   │   │   ├── cartService.js
│   │   │   ├── orderService.js
│   │   │   ├── productService.js
│   │   │   ├── reviewService.js
│   │   │   └── userService.js
│   │   ├── App.jsx               # Application routes
│   │   ├── index.css             # Tailwind CSS styles
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js            # Dev server with API proxy
├── .gitignore
├── package.json
└── README.md
```

---

## ⚡ Quick Start & Execution Guide

### Prerequisites
- Node.js (v18 or higher recommended)
- MongoDB running locally OR a MongoDB Atlas cluster URI

---

### Step 1: Install Dependencies

From the root project directory:
```bash
npm run install:all
```
*(Or navigate into `backend` and `frontend` separately and run `npm install` in each).*

---

### Step 2: Configure Environment Variables

**Backend (`backend/.env`):**
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/agriconnect
JWT_SECRET=agriconnect_super_secret_jwt_key_2025_safe_and_secure
JWT_EXPIRE=30d
CLIENT_URL=http://localhost:5173
```
*(For MongoDB Atlas, simply replace `MONGODB_URI` with your connection string: `mongodb+srv://<user>:<password>@cluster0.mongodb.net/agriconnect?retryWrites=true&w=majority`).*

**Frontend (`frontend/.env`):**
```env
# Leave blank for local development (Vite automatically proxies /api to port 5000)
VITE_API_URL=
```

---

### Step 3: Populate the Database (Seeder)

Run the realistic database seeder to populate sample farmers, crops, buyers, reviews, and tracking orders:
```bash
npm run seed
```

---

### Step 4: Run the Application

Open two terminal windows:

**Terminal 1 (Backend Server):**
```bash
npm run server:dev
# Server starts on http://localhost:5000
```

**Terminal 2 (Frontend Client):**
```bash
npm run client
# Frontend starts on http://localhost:5173
```

Now open **http://localhost:5173** in your browser!

---

## 🔑 Demo Login Credentials

For quick evaluation, click the **1-Click Demo Login** buttons on the Login page or use:

| Role | Email | Password | Notable Features |
|---|---|---|---|
| **Farmer** | `ramesh.farmer@agriconnect.com` | `Password123!` | Farm dashboard, produce CRUD, incoming orders |
| **Farmer** | `sunita.farmer@agriconnect.com` | `Password123!` | Desi Gir Cow Dairy & Vedic Bilona Ghee producer |
| **Farmer** | `gurpreet.farmer@agriconnect.com` | `Password123!` | Sharbati Wheat & Basmati Rice producer |
| **Buyer** | `rahul.buyer@agriconnect.com` | `Password123!` | Marketplace shopping, cart, orders, live tracking |
| **Admin** | `admin@agriconnect.com` | `Password123!` | GMV metrics, user moderation, all orders oversight |

---

## 🔒 Security Best Practices Implemented

1. **Password Encryption**: All passwords hashed using `bcryptjs` with salt work factor of 10. Passwords are typed as `select: false` so they are never returned in JSON payloads.
2. **Server-Side Price & Stock Verification**: Order totals are strictly calculated on the backend querying the database directly. Client amounts are never trusted.
3. **Safe Inventory Updates**: Stock quantities are atomically decremented using `$inc: { stock: -quantity }` upon checkout to eliminate overselling race conditions.
4. **JWT Authentication & RBAC**: Granular role-based middleware (`protect`, `authorize('farmer')`, `authorize('admin')`) protects all mutation and dashboard APIs.
5. **Secure Uploads**: Multer configured with strict image MIME-type validation (`jpeg`, `png`, `webp`, `avif`) and a 5MB size limit.
6. **Payment Disclaimers**: Cash on Delivery is supported alongside clearly marked Sandbox Test Simulations (`SIM_PAY_...`) so test payments are never mistaken for real transactions.

---

## 🚀 Production Deployment Instructions

### 1. Database (MongoDB Atlas)
1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Under **Network Access**, add `0.0.0.0/0` (allow access from anywhere).
3. Under **Database Access**, create a user with read/write permissions.
4. Copy the connection string (e.g. `mongodb+srv://admin:<password>@cluster0.xyz.mongodb.net/agriconnect?retryWrites=true&w=majority`).

### 2. Backend (Render)
1. Push your repository to GitHub.
2. Log in to [Render](https://render.com) and create a **New Web Service**.
3. Select your repository and specify:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
4. Add the Environment Variables:
   - `PORT`: `5000`
   - `NODE_ENV`: `production`
   - `MONGODB_URI`: `<Your MongoDB Atlas Connection String>`
   - `JWT_SECRET`: `<A strong random secret string>`
   - `CLIENT_URL`: `https://your-frontend.vercel.app`
5. Deploy the service and copy the Render URL (e.g. `https://agriconnect-api.onrender.com`).

### 3. Frontend (Vercel)
1. Log in to [Vercel](https://vercel.com) and import your GitHub repository.
2. Select the `frontend` folder as the **Root Directory**.
3. Framework Preset: **Vite**.
4. In **Environment Variables**, add:
   - `VITE_API_URL`: `https://agriconnect-api.onrender.com` *(Your Render backend URL)*
5. Click **Deploy**.

---

## 📄 License
This project is licensed under the MIT License.
