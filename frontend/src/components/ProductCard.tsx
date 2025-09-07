"use client";

import { useState } from "react";
import Image from "next/image";
import api from "@/utils/api";
import { useRouter } from "next/navigation";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
}

export default function ProductCard({ id, name, price }: ProductCardProps) {
  const [inCart] = useState(true);
  const router = useRouter();

  const handleCartToggle = async() => {
    // setInCart((prev) => !prev);
    // Later we’ll integrate with cart context / backend API
   let res =  await api.post(`/cart/add`,{productId : id, quantity : 1});
       if(res){
        router.push('/cart')
       }
  };

  return (
    <div className="w-72 h-96 rounded-2xl shadow-lg overflow-hidden flex flex-col bg-white mx-auto">
      {/* Image Section (70%) */}
      <div className="flex-[7] relative">
        <Image
          src='/images/camera.jpeg'
          alt={name}
          fill
          className="object-cover"
        />
      </div>

      {/* Info Section (30%) */}
      <div className="flex-[3] p-3 flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-semibold truncate">{name}</h3>
          <p className="text-gray-600">₹{price}</p>
        </div>

        <button
          onClick={handleCartToggle}
          className={`mt-2 px-3 py-1 text-sm rounded-md font-medium transition cursor-pointer
            ${inCart ? "bg-red-500 text-white" : "bg-green-500 text-white"}`}
        >
          {/* {inCart ? "Remove from Cart" : "Add to Cart"} */}
                  Add to Cart

        </button>
      </div>
    </div>
  );
}
