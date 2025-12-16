"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const BestSellers = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const bestSellers = [
    {
      id: 1,
      name: "Chicken Achar",
      description: "Spicy chicken pickle with authentic Nepali spices",
      price: "Rs. 1,299",
      image: "/chicken-achar.webp",
      rating: 4.8,
      reviews: 124,
      sold: 24
    },
    {
      id: 2,
      name: "Buff Sukuti",
      description: "Traditional dried buffalo meat with hot spices",
      price: "Rs. 1,499",
      image: "/sukuti.png",
      rating: 4.9,
      reviews: 98,
      sold: 24
    },
    {
      id: 3,
      name: "Spicy Masala Tea",
      description: "Traditional Nepali tea with ginger and spices",
      price: "Rs. 599",
      image: "/tea.webp",
      rating: 4.7,
      reviews: 87,
      sold: 24
    },
    {
      id: 4,
      name: "Mixed Vegetable Pickle",
      description: "Assortment of seasonal vegetables in tangy brine",
      price: "Rs. 999",
      image: "/veg-achar.webp",
      rating: 4.6,
      reviews: 142,
      sold: 24
    }
  ];

  return (
    <section className="py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.span 
            className="text-orange-500 font-semibold uppercase tracking-wider text-sm mb-4 block"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            Popular Products
          </motion.span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Our <span className="text-orange-500 peach-regular">Best Seller</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our most loved products, crafted with traditional recipes and premium ingredients
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {bestSellers.slice(0, 3).map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden border border-orange-100 group"
            >
              <div className="relative">
                <div className="h-64 sm:h-72 md:h-80 lg:h-96 bg-gray-200 relative overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-full object-contain" />
                </div>
                <div className="absolute top-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold peach-regular">
                  BEST SELLER
                </div>
               
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-800">{product.name}</h3>
                </div>
                
                <p className="text-gray-600 mb-4 text-sm">{product.description}</p>
                
                <div className="flex justify-between items-center">
                  <div className="flex items-center">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <svg 
                          key={i} 
                          className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'fill-none'}`} 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-gray-500 text-sm ml-2">{product.rating} ({product.reviews})</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSellers;
