"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
 

const ProductShowcaseNew = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState("all");

  const products = [
    {
      id: 1,
      name: "Chicken Achar",
      description: "Spicy chicken pickle with authentic Nepali spices",
      price: "Rs. 1,299",
      image: "/chicken-achar.webp",
      category: "achar",
      popular: true
    },
    {
      id: 2,
      name: "Buff Achar",
      description: "Traditional buffalo meat pickle with bold flavors",
      price: "Rs. 1,499",
      image: "/buff_achar.webp",
      category: "achar",
      popular: true
    },
    {
      id: 3,
      name: "Mixed Vegetable Pickle",
      description: "Assortment of seasonal vegetables in tangy brine",
      price: "Rs. 999",
      image: "/veg-achar.webp",
      category: "achar",
      popular: false
    },
    
    {
      id: 5,
      name: "Bufff Sukuti",
      description: "Spicy dried beef seasoned with traditional spices",
      price: "Rs. 1,599",
      image: "/sukuti.png",
      category: "sukuti",
      popular: true
    },
   
    {
      id: 7,
      name: "Chicken Sukuti",
      description: "Tender dried chicken with aromatic spices",
      price: "Rs. 1,399",
      image: "/images/chicken-sukuti.jpg",
      category: "sukuti",
      popular: false
    },
    {
      id: 8,
      name: "Spicy Masala Tea",
      description: "Traditional Nepali tea with ginger and spices",
      price: "Rs. 599",
      image: "/tea.webp",
      category: "tea",
      popular: true
    },
    
   
  
    
  ];

  const categories = [
    { id: "all", name: "All Products" },
    { id: "achar", name: "Achar" },
    { id: "sukuti", name: "Sukuti" },
    { id: "tea", name: "Tea" }
  ];

  const filteredProducts = activeTab === "all" 
    ? products 
    : products.filter(product => product.category === activeTab);

  return (
    <section className="py-16 md:py-20 relative">
      {/* Wavy decoration at the top */}
      <div className="absolute top-0 left-0 w-full overflow-hidden">
        <svg 
          className="relative block w-[150%] h-20" 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none"
        >
          <path 
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" 
            opacity=".25" 
            className="fill-current text-orange-500"
          ></path>
          <path 
            d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" 
            opacity=".5" 
            className="fill-current text-orange-500"
          ></path>
          <path 
            d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" 
            className="fill-current text-orange-500"
          ></path>
        </svg>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-16 xl:px-24">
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
            Our Signature Collection
          </motion.span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-6 peach-regular">
            Popular <span className="text-orange-500">Product</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our most loved pickle varieties, crafted with traditional recipes
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveTab(category.id)}
              className={`px-4 py-2 sm:px-6 sm:py-3 rounded-full font-semibold transition-all ${
                activeTab === category.id
                  ? "bg-orange-500 text-white shadow-lg"
                  : "bg-white text-gray-700 hover:bg-orange-100 border border-orange-200"
              }`}
            >
              {category.name}
            </button>
          ))}
        </motion.div>

        {/* Horizontal Scrollable Product Row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="overflow-x-auto pb-6 scrollbar-hidden"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          <style jsx>{`
            .scrollbar-hidden::-webkit-scrollbar {
              display: none;
            }
          `}</style>
          <div className="flex gap-4 sm:gap-6 lg:gap-8 w-max min-w-full">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                whileHover={{ y: -10 }}
                className="flex-shrink-0 w-64 sm:w-72 md:w-80 lg:w-96 bg-white rounded-2xl shadow-lg overflow-hidden border border-orange-100 group"
              >
                <div className="relative">
                  <div className="h-64 sm:h-72 md:h-80 lg:h-96 bg-gray-200 relative overflow-hidden">
                    <img src={product.image} alt={product.name} className="w-full h-full object-contain" />
                  </div>
                  {product.popular && (
                    <div className="absolute top-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                      POPULAR
                    </div>
                  )}
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4 text-sm">{product.description}</p>
                  
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Decorative elements around the product showcase */}
      <div className="absolute -top-10 -left-10 w-24 h-24 rounded-full bg-yellow-100 opacity-30 blur-xl"></div>
      <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full bg-orange-100 opacity-30 blur-xl"></div>
      <div className="absolute -bottom-10 -left-6 w-28 h-28 rounded-full bg-yellow-100 opacity-20 blur-xl"></div>
      <div className="absolute -bottom-6 -right-10 w-24 h-24 rounded-full bg-orange-100 opacity-30 blur-xl"></div>
      
      {/* Wavy decoration at the bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden">
        <svg 
          className="relative block w-[150%] h-20 rotate-180" 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none"
        >
          <path 
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" 
            opacity=".25" 
            className="fill-current text-orange-500"
          ></path>
          <path 
            d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" 
            opacity=".5" 
            className="fill-current text-orange-500"
          ></path>
          <path 
            d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" 
            className="fill-current text-orange-500"
          ></path>
        </svg>
      </div>
    </section>
  );
};

export default ProductShowcaseNew;
