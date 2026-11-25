import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Context Providers
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { ToastProvider } from './context/ToastContext';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Public Pages
import HomePage from './pages/HomePage';
import MarketplacePage from './pages/MarketplacePage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import FarmerProfilePage from './pages/FarmerProfilePage';
import NotFoundPage from './pages/NotFoundPage';

// Buyer Pages
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrdersPage from './pages/OrdersPage';
import OrderDetailPage from './pages/OrderDetailPage';
import BuyerDashboardPage from './pages/BuyerDashboardPage';

// Farmer Pages
import FarmerDashboardPage from './pages/FarmerDashboardPage';
import FarmerProductsPage from './pages/FarmerProductsPage';
import AddEditProductPage from './pages/AddEditProductPage';
import FarmerOrdersPage from './pages/FarmerOrdersPage';

// Admin Pages
import AdminDashboardPage from './pages/AdminDashboardPage';
import AdminUsersPage from './pages/AdminUsersPage';
import AdminProductsPage from './pages/AdminProductsPage';
import AdminOrdersPage from './pages/AdminOrdersPage';

// Shared User Pages
import ProfilePage from './pages/ProfilePage';

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <ToastProvider>
            <div className="flex flex-col min-h-screen bg-slate-50 selection:bg-emerald-100 selection:text-emerald-900">
              <Navbar />
              <main className="flex-1">
                <Routes>
                  {/* Public routes */}
                  <Route path="/" element={<HomePage />} />
                  <Route path="/marketplace" element={<MarketplacePage />} />
                  <Route path="/products/:id" element={<ProductDetailsPage />} />
                  <Route path="/farmer/:id" element={<FarmerProfilePage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />

                  {/* Shopping Cart & Checkout */}
                  <Route path="/cart" element={<CartPage />} />
                  <Route
                    path="/checkout"
                    element={
                      <ProtectedRoute allowedRoles={['buyer']}>
                        <CheckoutPage />
                      </ProtectedRoute>
                    }
                  />

                  {/* Buyer orders & dashboard */}
                  <Route
                    path="/orders"
                    element={
                      <ProtectedRoute allowedRoles={['buyer']}>
                        <OrdersPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/orders/:id"
                    element={
                      <ProtectedRoute>
                        <OrderDetailPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/dashboard/buyer"
                    element={
                      <ProtectedRoute allowedRoles={['buyer']}>
                        <BuyerDashboardPage />
                      </ProtectedRoute>
                    }
                  />

                  {/* Farmer dashboard & management */}
                  <Route
                    path="/dashboard/farmer"
                    element={
                      <ProtectedRoute allowedRoles={['farmer']}>
                        <FarmerDashboardPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/dashboard/farmer/products"
                    element={
                      <ProtectedRoute allowedRoles={['farmer', 'admin']}>
                        <FarmerProductsPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/dashboard/farmer/products/new"
                    element={
                      <ProtectedRoute allowedRoles={['farmer', 'admin']}>
                        <AddEditProductPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/dashboard/farmer/products/edit/:id"
                    element={
                      <ProtectedRoute allowedRoles={['farmer', 'admin']}>
                        <AddEditProductPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/dashboard/farmer/orders"
                    element={
                      <ProtectedRoute allowedRoles={['farmer', 'admin']}>
                        <FarmerOrdersPage />
                      </ProtectedRoute>
                    }
                  />

                  {/* Admin dashboard & controls */}
                  <Route
                    path="/dashboard/admin"
                    element={
                      <ProtectedRoute allowedRoles={['admin']}>
                        <AdminDashboardPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/dashboard/admin/users"
                    element={
                      <ProtectedRoute allowedRoles={['admin']}>
                        <AdminUsersPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/dashboard/admin/products"
                    element={
                      <ProtectedRoute allowedRoles={['admin']}>
                        <AdminProductsPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/dashboard/admin/orders"
                    element={
                      <ProtectedRoute allowedRoles={['admin']}>
                        <AdminOrdersPage />
                      </ProtectedRoute>
                    }
                  />

                  {/* Common authenticated profile settings */}
                  <Route
                    path="/profile"
                    element={
                      <ProtectedRoute>
                        <ProfilePage />
                      </ProtectedRoute>
                    }
                  />

                  {/* 404 Catch-all */}
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </main>
              <Footer />
            </div>
          </ToastProvider>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}
