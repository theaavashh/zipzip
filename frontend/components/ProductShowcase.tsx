"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState, useRef } from "react";

const ProductShowcase = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const products = [
    {
      id: 1,
      name: "Buff Sukuti Achar",
      flavor: "Traditional Spiced",
      price: "NPR 450",
      weight: "250g",
      image: "/images.png",
      background: "bg-blue-100",
      pattern: "from-blue-200 to-blue-300",
      badge: null,
    },
    {
      id: 2,
      name: "Chicken Achar",
      flavor: "Garlic & Ginger",
      price: "NPR 400",
      weight: "250g",
      image: "/images.png",
      background: "bg-teal-100",
      pattern: "from-teal-200 to-teal-300",
      badge: null,
    },
    {
      id: 3,
      name: "Pork Achar",
      flavor: "Spicy Hot",
      price: "NPR 500",
      weight: "250g",
      image: "/images.png",
      background: "bg-orange-100",
      pattern: "from-orange-200 to-orange-300",
      badge: null,
    },
    {
      id: 4,
      name: "Variety Pack",
      flavor: "Mixed Flavors",
      price: "NPR 1200",
      weight: "750g",
      image: "/images.png",
      background: "bg-yellow-100",
      pattern: "from-yellow-200 to-yellow-300",
      badge: "BEST SELLER",
    },
    {
      id: 5,
      name: "Dry Meat Mix",
      flavor: "Premium Blend",
      price: "NPR 600",
      weight: "200g",
      image: "/images.png",
      background: "bg-green-100",
      pattern: "from-green-200 to-green-300",
      badge: null,
    },
  ];

  const handleScroll = () => {
    if (scrollRef.current) {
      const scrollLeft = scrollRef.current.scrollLeft;
      const scrollWidth = scrollRef.current.scrollWidth - scrollRef.current.clientWidth;
      const progress = scrollWidth > 0 ? scrollLeft / scrollWidth : 0;
      setScrollProgress(progress);
    }
  };

  const scrollToIndex = (index: number) => {
    if (scrollRef.current) {
      const cardWidth = 280; // Approximate card width + gap
      scrollRef.current.scrollTo({
        left: index * cardWidth,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-20 bg-yellow-400">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-black text-gray-800"
          >
            PICKLES JUST GOT HIP
          </motion.h2>
          
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-full px-6 py-3 text-gray-800 font-semibold flex items-center gap-2 shadow-lg"
          >
            View all
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </motion.button>
        </div>

        {/* Product Cards Container */}
        <div className="relative">
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex gap-6 overflow-x-auto scrollbar-hide pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex-shrink-0 w-[280px] h-[400px] relative group cursor-pointer"
              >
                {/* Product Card */}
                <div className={`${product.background} rounded-3xl p-6 h-full relative overflow-hidden shadow-xl group-hover:shadow-2xl transition-all duration-300`}>
                  {/* Background Pattern */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${product.pattern} opacity-30 rounded-3xl`} />
                  
                  {/* Quick Button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="absolute top-4 left-4 bg-green-400 text-white px-3 py-1 rounded-full text-sm font-semibold z-10"
                  >
                    Quick
                  </motion.button>

                  {/* Best Seller Badge */}
                  {product.badge && (
                    <div className="absolute top-4 right-4 bg-gray-800 text-white px-3 py-1 rounded-lg text-xs font-bold z-10">
                      {product.badge}
                    </div>
                  )}

                  {/* Product Image */}
                  <div className="relative z-10 flex items-center justify-center h-48 mb-6">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.2 }}
                      className="relative"
                    >
                      <Image
                        src={product.image}
                        alt={product.name}
                        width={200}
                        height={200}
                        className="object-contain"
                      />
                    </motion.div>
                  </div>

                  {/* Product Details */}
                  <div className="relative z-10 space-y-2">
                    <p className="text-gray-600 text-sm font-medium">{product.name}</p>
                    <p className="text-gray-500 text-sm">{product.flavor}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-800 text-xl font-bold">{product.price}</span>
                      <span className="text-gray-500 text-sm">{product.weight}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-between mt-8">
          {/* Progress Bar */}
          <div className="flex-1 max-w-xs">
            <div className="w-full bg-gray-300 rounded-full h-1">
              <motion.div
                className="bg-gray-800 h-1 rounded-full"
                style={{ width: `${scrollProgress * 100}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToIndex(Math.max(0, currentIndex - 1))}
              className="w-10 h-10 rounded-full border-2 border-gray-800 flex items-center justify-center text-gray-800 hover:bg-gray-800 hover:text-white transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToIndex(Math.min(products.length - 1, currentIndex + 1))}
              className="w-10 h-10 rounded-full bg-gray-800 text-white flex items-center justify-center hover:bg-gray-700 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;