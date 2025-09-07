// src/hooks/useCart.ts
import { useState, useEffect } from "react";
import api from "../utils/api";

export const useCart = () => {
  const [cart, setCart] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch cart
  const fetchCart = async () => {
    try {
      setLoading(true);
      const res = await api.get("/cart"); // backend endpoint to get cart
      console.log("🚀 ~ fetchCart ~ res:", res)
      setCart(res.data[0].items);
    } catch (err: any) {
      setError(err.response?.data?.message || "Error fetching cart");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // Add to cart
  const addToCart = async (productId: string, quantity = 1) => {
    try {
      await api.post("/cart/add", { productId, quantity });
      await fetchCart(); // refresh cart
    } catch (err: any) {
      setError(err.response?.data?.message || "Error adding to cart");
    }
  };

  // Checkout
  const checkout = async () => {
    try {
      await api.post("/cart/checkout");
      await fetchCart(); // clear cart
    } catch (err: any) {
      setError(err.response?.data?.message || "Error during checkout");
    }
  };

  return { cart, loading, error, addToCart, checkout };
};
