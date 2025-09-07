"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-50 h-16 flex items-center justify-between px-6 ">
      {/* Logo */}
    <Link href='/'>  <h1 className="text-xl font-bold">V-Commerce</h1></Link>

      {/* Navigation buttons */}
      <div className="flex gap-4 items-center">
         <Link
          href="/cart"
          className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded hover:bg-gray-200 transition"
        >
          <ShoppingCart className="w-5 h-5" />
          <span>Cart</span>
        </Link>
        <Link
          href="/auth/signup"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
        >
          Signup
        </Link>
        <Link
          href="/auth/login"
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
        >
          Login
        </Link>

        {/* Cart Button */}
       
      </div>
    </header>
  );
}
