"use client";
import { NextPage } from "next";
import { useCart } from "../../../hooks/useCart";

const CartPage: NextPage = () => {
  const { cart, loading ,checkout } = useCart();

  if (loading) return <p>Loading...</p>;

  const handleCheckout = () => {
    checkout();
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      {cart?.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <div>
          {cart?.map((item: any) => (
            <div key={item.product._id} className="flex justify-between mb-2">
              <span>{item.product.name} x {item.quantity}</span>
              <span>{item.product.price * item.quantity}</span>
            </div>
          ))}
          <button
            onClick={handleCheckout}
            className="mt-4 p-2 bg-green-500 text-white rounded cursor-pointer"
          >
            Checkout
          </button>
        </div>
      )}
    </div>
  );
};

export default CartPage;
