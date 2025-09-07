'use client'

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import ProductForm from "../../../../components/ProductForm";
import api from "../../../../utils/api";

export default function EditProductPage() {
  const router = useRouter()
  const { id } =  useParams();

  const [initialValues, setInitialValues] = useState({
    name: "",
    price: 0,
    quantity: 0,
  });

  useEffect(() => {
    if (id) {
      api.get(`/products/${id}`).then((res) => {
        setInitialValues({name :res.data.name , price: res.data.price ,quantity : res.data.quantity});
      });
    }
  }, [id]);

  const handleSubmit = async (values: any) => {
    await api.put(`/products/${id}`, values);
    router.push("/products");
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Edit Product</h1>
      <ProductForm initialValues={initialValues} onSubmit={handleSubmit} />
    </div>
  );
}
