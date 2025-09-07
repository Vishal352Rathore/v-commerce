"use client";

import { useRouter } from "next/navigation";
import ProductForm from "../../../../components/ProductForm";
import api from "../../../../utils/api";

export default function CreateProductPage() {
  const router = useRouter();

  const handleSubmit = async (values: any) => {
    await api.post("/products/createproduct", values);
    router.push("/products");
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Create Product</h1>
      <ProductForm
        initialValues={{ name: "", price: 0, quantity: 0 }}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
