"use client";

import ProductCard from "@/components/ProductCard";
import api from "@/utils/api";
import Link from "next/link";
import { useEffect, useState } from "react";
interface Product {
  _id: string;
  name: string;
  price: number;
  quantity: number;
}

export default function Home() {
    const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await api.get("/products");
      setProducts(res.data);
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (id: string) => {
    await api.delete(`/products/${id}`);
    fetchProducts();
    setDeleteId(null);
  };

  useEffect(() => {
    fetchProducts();
  }, []);
  return (
    <main className="p-6 mx-auto">
     {loading ? (
        <p>Loading...</p>
      ) : (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">

      {products.map((p) => (
          <ProductCard key={p._id} id={p._id} name ={p.name} price={p.price}/>
     ))}
     </div>
     )}
    </main>
  );
}
