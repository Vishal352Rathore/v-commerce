"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import api from "@/utils/api";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/auth/forgot-password", { email });
      setMessage("📧 " + data.message);
    } catch (error: any) {
      setMessage("❌ " + (error.response?.data?.message || "Error occurred"));
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">Forgot Password</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
          required
        />
        <button type="submit" className="bg-orange-500 text-white p-2 rounded">
          Send Reset Link
        </button>
      </form>
      {message && <p className="mt-3">{message}</p>}
    </div>
  );
}
