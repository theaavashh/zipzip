"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

const allProducts = [
  { id: 1, name: "Chicken Achar", description: "Traditional Nepali spiced chicken pickle", price: "Rs. 599", image: "/chicken-achar.webp", ingredients: ['Chicken', 'Mustard Oil', 'Chili', 'Turmeric', 'Garlic', 'Ginger', 'Salt'], howToEat: 'Serve with rice, roti, or as a side dish. Can be eaten directly or mixed with vegetables.' },
  { id: 2, name: "Buff Achar", description: "Spicy buffalo meat pickle with authentic flavors", price: "Rs. 649", image: "/buff_achar.jpg", ingredients: ['Buffalo Meat', 'Mustard Oil', 'Chili', 'Cumin', 'Coriander', 'Garlic', 'Salt'], howToEat: 'Enjoy with steamed rice or flatbreads. Perfect as a starter or accompaniment to main dishes.' },
  { id: 3, name: "Pork Achar", description: "Tender pork infused with aromatic spices", price: "Rs. 699", image: "/images/pork-achar.jpg", ingredients: ['Pork', 'Mustard Oil', 'Chili', 'Fenugreek', 'Garlic', 'Ginger', 'Salt'], howToEat: 'Great with rice dumplings or noodles. Also delicious as a topping for salads.' },
  { id: 4, name: "Buff Dry Meat", description: "Dried buffalo meat with rich seasonings", price: "Rs. 799", image: "/images/buff-dry-meat.jpg", ingredients: ['Buffalo Meat', 'Salt', 'Turmeric', 'Chili Powder', 'Cumin', 'Garlic'], howToEat: 'Consume as a snack or add to soups and stews for extra flavor. Can be fried for a crispy texture.' },
  { id: 5, name: "Pork Dry Meat", description: "Dehydrated pork with traditional spices", price: "Rs. 749", image: "/images/pork-dry-meat.jpg", ingredients: ['Pork', 'Salt', 'Turmeric', 'Chili Powder', 'Coriander', 'Ginger'], howToEat: 'Perfect for hiking trips or as a protein-rich snack. Add to stir-fries or curries.' },
  { id: 6, name: "Masala Blend", description: "Assorted spice blends and seasonings", price: "Rs. 399", image: "/images/masala.jpg", ingredients: ['Cumin', 'Coriander', 'Turmeric', 'Red Chili', 'Black Salt', 'Amchoor', 'Garam Masala'], howToEat: 'Use 1-2 teaspoons per dish. Add to curries, vegetables, or meat preparations for authentic flavor.' },
];

export default function ProductDetail({ params }: { params: { id: string } }) {
  const { addItem } = useCart();
  const idNum = Number(params.id);
  const product = allProducts.find(p => p.id === idNum);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-grow w-full mt-32 mb-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="mb-6">
            <Link href="/products" className="text-primary hover:underline">← Back to Products</Link>
          </div>
          {!product ? (
            <div className="py-24 text-center">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Product not found</h1>
              <p className="text-gray-600">Please check the URL or return to the products page.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="bg-white w-full h-64 sm:h-80 md:h-[28rem] rounded-lg overflow-hidden border border-orange-200">
                <img src={product.image} alt={product.name} className="w-full h-full object-contain" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
                <p className="text-gray-700 mb-4">{product.description}</p>
               
                <div className="mb-6">
                  <h2 className="font-semibold text-gray-800 mb-2">Ingredients</h2>
                  <div className="flex flex-wrap gap-2">
                    {product.ingredients.map((ing, idx) => (
                      <span key={idx} className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full">{ing}</span>
                    ))}
                  </div>
                </div>
                <div className="mb-6">
                  <h2 className="font-semibold text-gray-800 mb-2">How to Eat</h2>
                  <p className="text-gray-600 text-sm">{product.howToEat}</p>
                </div>
                
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
