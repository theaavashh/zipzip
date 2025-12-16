"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import Image from "next/image";

export default function CheckoutPage() {
  const { items, addItem, removeItem, clearCart, total } = useCart();
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow bg-gray-50">
        <div className="max-w-5xl mx-auto px-6 py-16">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Your Cart</h1>
          {items.length === 0 ? (
            <div className="bg-white rounded-xl border border-orange-100 p-10 text-center">
              <p className="text-gray-600">Your cart is empty.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {items.map(item => (
                <div key={item.id} className="bg-white rounded-xl border border-orange-100 p-4 flex items-center gap-4">
                  <div className="w-20 h-20 relative">
                    <Image src={item.image} alt={item.name} fill className="object-cover rounded-md" />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900">{item.name}</div>
                    <div className="text-gray-600">{item.price}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button onClick={() => removeItem(item.id)} className="w-8 h-8 rounded-full bg-gray-200 text-gray-800">-</button>
                    <div className="w-10 text-center font-semibold">{item.qty}</div>
                    <button onClick={() => addItem({ id: item.id, name: item.name, price: item.price, image: item.image })} className="w-8 h-8 rounded-full bg-orange-500 text-white">+</button>
                  </div>
                </div>
              ))}
              <div className="bg-white rounded-xl border border-orange-100 p-6 flex items-center justify-between">
                <div className="text-lg font-semibold text-gray-900">Total</div>
                <div className="text-2xl font-bold text-orange-600">Rs. {total}</div>
              </div>
              <div className="flex items-center justify-between">
                <button onClick={clearCart} className="px-4 py-2 rounded-full border border-gray-300 text-gray-700">Clear Cart</button>
                <button className="px-6 py-3 rounded-full bg-orange-600 text-white font-semibold">Proceed to Checkout</button>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

