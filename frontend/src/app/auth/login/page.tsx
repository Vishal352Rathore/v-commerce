"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import api from "@/utils/api";
import { useRouter } from "next/navigation";

interface LoginForm {
  email: string;
  password: string;
}

export default function LoginPage() {
  const [form, setForm] = useState<LoginForm>({ email: "", password: "" });
  const [message, setMessage] = useState<string>("");
  const router = useRouter()

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/auth/login", form);
      setMessage(`✅ Login successful! Welcome ${data.user.name}`);
      if(data.user.role === 'admin'){
        router.push('/products')
      }else{
       router.push('/')
      }
    } catch (error: any) {
      setMessage("❌ " + (error.response?.data?.message || "Error occurred"));
    }
  };

  return (
  <div className="min-h-screen flex items-center justify-center bg-gray-100">
  <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
    {/* Title */}
    <h1 className="text-2xl font-bold text-center mb-6">Login</h1>

    {/* Form */}
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <input
        name="email"
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        required
        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
      />
      <input
        name="password"
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
        required
        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
      />

      <button
        type="submit"
        className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded-lg transition"
      >
        Login
      </button>
    </form>

    {/* Forgot / Reset password */}
    <div className="flex justify-between items-center text-sm mt-4">
      <a href="/forgot-password" className="text-green-600 hover:underline">
        Forgot Password?
      </a>
      <a href="/reset-password" className="text-green-600 hover:underline">
        Reset Password
      </a>
    </div>

    {/* Signup redirect */}
    <p className="text-center text-sm mt-6">
      Don’t have an account?{" "}
      <a
        href="/signup"
        className="text-green-600 font-semibold hover:underline"
      >
        Sign up
      </a>
    </p>

    {/* Optional message */}
    {message && <p className="mt-4 text-center text-red-500">{message}</p>}
  </div>
</div>

  );
}

