import { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";
import { cartAPI } from "../services/api";

const CartContext = createContext();

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true); // Start with true to show loading state
  const [error, setError] = useState(null);

  // Fetch cart items when user logs in
  useEffect(() => {
    if (user) {
      fetchCartItems();
    } else {
      setCartItems([]);
      setLoading(false); // Set loading to false if no user
    }
  }, [user]);

  const fetchCartItems = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await cartAPI.getAll();
      setCartItems(response.data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch cart items");
      setCartItems([]);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (movie) => {
    try {
      await cartAPI.add(movie.id);
      await fetchCartItems();
      return { success: true };
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Failed to add to cart";
      return { success: false, error: errorMsg };
    }
  };

  const removeFromCart = async (movieId) => {
    try {
      await cartAPI.remove(movieId);
      await fetchCartItems();
      return { success: true };
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Failed to remove from cart";
      return { success: false, error: errorMsg };
    }
  };

  const clearCart = async () => {
    try {
      await cartAPI.clear();
      setCartItems([]);
      return { success: true };
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Failed to clear cart";
      return { success: false, error: errorMsg };
    }
  };

  const isInCart = (movieId) => {
    return cartItems.some((item) => item.id === movieId);
  };

  const cartCount = cartItems.length;

  const value = {
    cartItems,
    loading,
    error,
    addToCart,
    removeFromCart,
    clearCart,
    isInCart,
    cartCount,
    fetchCartItems,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}

