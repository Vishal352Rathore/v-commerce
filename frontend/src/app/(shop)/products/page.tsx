"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import api from "../../../utils/api";
import DeleteModal from "../../../components/DeleteModal";

interface Product {
  _id: string;
  name: string;
  price: number;
  quantity: number;
}

export default function ProductsPage() {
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
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Products</h1>
        <Link href="/products/create">
          <button className="px-4 py-2 bg-blue-600 text-white rounded cursor-pointer">
            + Create Product
          </button>
        </Link>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-200 ">
              <th className="p-2 text-start">Name</th>
              <th className="p-2 text-start">Price</th>
              <th className="p-2 text-start">Stock</th>
              <th className="p-2 text-start">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id} className="border-t">
                <td className="p-2">{p.name}</td>
                <td className="p-2">₹{p.price}</td>
                <td className="p-2">{p.quantity}</td>
                <td className="p-2 flex gap-2">
                  <Link href={`/products/${p._id}`}>
                    <button className="px-3 py-1 bg-yellow-500 text-white rounded cursor-pointer">
                      Edit
                    </button>
                  </Link>
                  <button
                    onClick={() => setDeleteId(p._id)}
                    className="px-3 py-1 bg-red-600 text-white rounded cursor-pointer"
                  >
                    Delete
                  </button>
                   
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {deleteId && (
        <DeleteModal
          onConfirm={() => deleteProduct(deleteId)}
          onCancel={() => setDeleteId(null)}
        />
      )}
    </div>
  );
}


