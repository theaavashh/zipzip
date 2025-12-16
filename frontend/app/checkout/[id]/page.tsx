"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useState } from "react";

const allProducts = [
  { id: 1, name: "Chicken Achar", price: "Rs. 599", image: "/images/chicken-achar.jpg" },
  { id: 2, name: "Buff Achar", price: "Rs. 649", image: "/images/buff-achar.jpg" },
  { id: 3, name: "Pork Achar", price: "Rs. 699", image: "/images/pork-achar.jpg" },
  { id: 4, name: "Buff Dry Meat", price: "Rs. 799", image: "/images/buff-dry-meat.jpg" },
  { id: 5, name: "Pork Dry Meat", price: "Rs. 749", image: "/images/pork-dry-meat.jpg" },
  { id: 6, name: "Masala Blend", price: "Rs. 399", image: "/images/masala.jpg" },
];

const nepalCities = [
  "Kathmandu",
  "Lalitpur",
  "Bhaktapur",
  "Pokhara",
  "Biratnagar",
  "Bharatpur",
  "Hetauda",
  "Dharan",
  "Butwal",
  "Nepalgunj",
  "Janakpur",
  "Dhangadhi",
  "Itahari"
];

export default function CheckoutPage({ params }: { params: { id: string } }) {
  const product = allProducts.find(p => p.id === Number(params.id));

  const [personal, setPersonal] = useState({ fullName: "", countryCode: "+977", contact: "", email: "" });
  const [billing, setBilling] = useState({ address1: "", address2: "", city: "", zip: "", country: "Nepal" });
  const [delivery, setDelivery] = useState({ method: "standard", instructions: "" });
  const [open, setOpen] = useState<"personal" | "billing" | "delivery">("personal");

  const canSubmit = personal.fullName && personal.email && personal.contact && billing.address1 && billing.city && billing.zip && billing.country;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-grow w-full mt-28">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-6 flex items-center justify-between">
            <Link href="/products" className="text-primary hover:underline">← Back to Products</Link>
            {product && (
              <div className="flex items-center gap-4">
                <img src={product.image} alt={product.name} className="w-12 h-12 rounded object-cover" />
                <div>
                  <div className="font-semibold text-gray-900">{product.name}</div>
                  <div className="text-primary font-bold">{product.price}</div>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col md:flex-row gap-8">
            <div className="md:w-2/3 order-2 md:order-1">
              <div className="bg-white border border-orange-200 rounded-lg p-6 mb-6">
                <button className="w-full flex items-center justify-between text-left font-bold text-gray-900" onClick={() => setOpen("personal")}>Personal Details<span>{open === "personal" ? "−" : "+"}</span></button>
                {open === "personal" && (
                  <div className="mt-4 space-y-3">
                    <input className="w-full border rounded-md px-3 py-2 bg-white text-black placeholder-gray-500 border-gray-300 focus:border-orange-500" placeholder="Full Name" value={personal.fullName} onChange={e=>setPersonal({...personal, fullName:e.target.value})} />
                    <div className="flex">
                      <div className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-l-md bg-white">
                        <span className="text-xl">🇳🇵</span>
                        <span className="text-gray-900">+977</span>
                      </div>
                      <input type="tel" className="w-full border border-l-0 rounded-r-md px-3 py-2 bg-white text-black placeholder-gray-500 border-gray-300 focus:border-orange-500" placeholder="Contact Number" value={personal.contact} onChange={e=>setPersonal({...personal, contact:e.target.value})} />
                    </div>
                    <input className="w-full border rounded-md px-3 py-2 bg-white text-black placeholder-gray-500 border-gray-300 focus:border-orange-500" placeholder="Email" value={personal.email} onChange={e=>setPersonal({...personal, email:e.target.value})} />
                    <div className="pt-2">
                      <button className="bg-primary text-white px-4 py-2 rounded-md" onClick={() => setOpen("billing")}>Next</button>
                    </div>
                  </div>
                )}
              </div>
              <div className="bg-white border border-orange-200 rounded-lg p-6 mb-6">
                <button className="w-full flex items-center justify-between text-left font-bold text-gray-900" onClick={() => setOpen("billing")}>Billing Details<span>{open === "billing" ? "−" : "+"}</span></button>
                {open === "billing" && (
                  <div className="mt-4 space-y-3">
                    <input className="w-full border rounded-md px-3 py-2 bg-white text-black placeholder-gray-500 border-gray-300 focus:border-orange-500" placeholder="Address Line 1" value={billing.address1} onChange={e=>setBilling({...billing, address1:e.target.value})} />
                    <input className="w-full border rounded-md px-3 py-2 bg-white text-black placeholder-gray-500 border-gray-300 focus:border-orange-500" placeholder="Address Line 2" value={billing.address2} onChange={e=>setBilling({...billing, address2:e.target.value})} />
                    <select className="w-full border rounded-md px-3 py-2 bg-white text-black border-gray-300 focus:border-orange-500" value={billing.city} onChange={e=>setBilling({...billing, city:e.target.value})}>
                      <option value="">Select City</option>
                      {nepalCities.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                    <input className="w-full border rounded-md px-3 py-2 bg-white text-black placeholder-gray-500 border-gray-300 focus:border-orange-500" placeholder="ZIP/Postal Code" value={billing.zip} onChange={e=>setBilling({...billing, zip:e.target.value})} />
                    <input className="w-full border rounded-md px-3 py-2 bg-gray-50 text-black border-gray-300" value="Nepal" disabled />
                    <div className="pt-2 flex gap-2">
                      <button className="bg-gray-200 text-gray-900 px-4 py-2 rounded-md" onClick={() => setOpen("personal")}>Back</button>
                      <button className="bg-primary text-white px-4 py-2 rounded-md" onClick={() => setOpen("delivery")}>Next</button>
                    </div>
                  </div>
                )}
              </div>
              <div className="bg-white border border-orange-200 rounded-lg p-6">
                <button className="w-full flex items-center justify-between text-left font-bold text-gray-900" onClick={() => setOpen("delivery")}>Delivery Details<span>{open === "delivery" ? "−" : "+"}</span></button>
                {open === "delivery" && (
                  <div className="mt-4 space-y-3">
                    <select className="w-full border rounded-md px-3 py-2 bg-white text-black border-gray-300 focus:border-orange-500" value={delivery.method} onChange={e=>setDelivery({ ...delivery, method: e.target.value })}>
                      <option value="standard">Standard Delivery</option>
                      <option value="express">Express Delivery</option>
                    </select>
                    <textarea className="w-full border rounded-md px-3 py-2 bg-white text-black placeholder-gray-500 border-gray-300 focus:border-orange-500" rows={4} placeholder="Delivery Instructions" value={delivery.instructions} onChange={e=>setDelivery({ ...delivery, instructions: e.target.value })} />
                    <div className="pt-2 flex gap-2">
                      <button className="bg-gray-200 text-gray-900 px-4 py-2 rounded-md" onClick={() => setOpen("billing")}>Back</button>
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="md:w-1/3 md:sticky md:top-28 order-1 md:order-2">
              {product && (
                <div className="bg-white rounded-lg shadow p-6 border border-orange-200">
                  <div className="flex items-center gap-4 mb-4">
                    <img src={product.image} alt={product.name} className="w-16 h-16 rounded object-cover" />
                    <div>
                      <div className="font-semibold text-gray-900">{product.name}</div>
                      <div className="text-primary font-bold">{product.price}</div>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600">Shipping calculated at checkout.</div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-white">
            <div className="text-gray-600">By placing the order, you agree to our terms.</div>
            <button
              className={`w-full md:w-auto px-6 py-3 rounded-md border ${canSubmit ? "bg-white text-primary border-orange-500 hover:bg-orange-50" : "bg-white text-gray-500 border-gray-300 cursor-not-allowed"}`}
              disabled={!canSubmit}
            >
              Proceed to Payment
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
