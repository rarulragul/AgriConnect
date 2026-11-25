import React, { createContext, useContext, useState, useEffect } from 'react';
import { cartService } from '../services/cartService';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(false);

  // Fetch cart whenever user is authenticated as buyer
  const fetchCart = async () => {
    if (!isAuthenticated || user?.role !== 'buyer') {
      setCart({ items: [] });
      return;
    }

    try {
      setLoading(true);
      const res = await cartService.getCart();
      if (res.success && res.cart) {
        setCart(res.cart);
      }
    } catch (error) {
      console.error('Failed to load cart:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, [isAuthenticated, user?.role]);

  const addToCart = async (productId, quantity = 1) => {
    try {
      const res = await cartService.addToCart(productId, quantity);
      if (res.success && res.cart) {
        setCart(res.cart);
      }
      return res;
    } catch (error) {
      throw error;
    }
  };

  const updateQuantity = async (productId, quantity) => {
    try {
      const res = await cartService.updateCartItem(productId, quantity);
      if (res.success && res.cart) {
        setCart(res.cart);
      }
      return res;
    } catch (error) {
      throw error;
    }
  };

  const removeFromCart = async (productId) => {
    try {
      const res = await cartService.removeFromCart(productId);
      if (res.success && res.cart) {
        setCart(res.cart);
      }
      return res;
    } catch (error) {
      throw error;
    }
  };

  const clearCart = async () => {
    try {
      await cartService.clearCart();
      setCart({ items: [] });
    } catch (error) {
      console.error('Failed to clear cart:', error);
    }
  };

  // Derived properties
  const cartCount = cart.items ? cart.items.reduce((acc, item) => acc + item.quantity, 0) : 0;
  const cartSubtotal = cart.items
    ? cart.items.reduce((acc, item) => {
        const price = item.product ? item.product.price : item.price;
        return acc + price * item.quantity;
      }, 0)
    : 0;

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        cartSubtotal,
        loading,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
