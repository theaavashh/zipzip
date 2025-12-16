"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";

const CategoryBento = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const categories = [
    {
      id: 1,
      name: "Achar",
      description: "Traditional Nepali pickles with authentic spices",
      image: "/buff_achar.webp",
      bgColor: "bg-orange-100",
      borderColor: "border-orange-200",
      hoverColor: "hover:border-orange-300",
      link: "/products?category=achar"
    },
    {
      id: 2,
      name: "Sukuti",
      description: "Spicy dried meat delicacies from the Himalayas",
      image: "/sukuti.png",
      bgColor: "bg-amber-100",
      borderColor: "border-amber-200",
      hoverColor: "hover:border-amber-300",
      link: "/products?category=sukuti"
    },
    {
      id: 3,
      name: "Tea",
      description: "Premium Himalayan teas with aromatic spices",
      image: "/tea.webp",
      bgColor: "bg-yellow-100",
      borderColor: "border-yellow-200",
      hoverColor: "hover:border-yellow-300",
      link: "/products?category=tea"
    }
  ];

  return (
    <section className="py-4 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <motion.span 
            className="text-orange-500 font-semibold uppercase tracking-wider text-xs mb-2 block"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            Explore Our Categories
          </motion.span>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
            Discover <span className="text-orange-500">Flavors</span>
          </h2>
          <p className="text-base text-gray-600 max-w-xl mx-auto">
            Explore our signature product categories
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Large Achar Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            whileHover={{ y: -5 }}
            className={`rounded-2xl p-6 shadow-lg border ${categories[0].borderColor} ${categories[0].hoverColor} transition-all relative overflow-hidden ${categories[0].bgColor} md:col-span-1`}
          >
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white opacity-20 blur-xl"></div>
            <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full bg-white opacity-20 blur-xl"></div>
            
            <div className="relative z-10 grid grid-cols-2 gap-4 items-center">
              <div>
                <img 
                  src={categories[0].image} 
                  alt={categories[0].name} 
                  className="w-full h-32 md:h-40 lg:h-48 object-contain rounded-lg"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{categories[0].name}</h3>
                <p className="text-gray-600 mb-4 text-xs">{categories[0].description}</p>
                <Link href={categories[0].link}>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gray-800 hover:bg-gray-900 text-white px-3 py-1.5 rounded-full font-semibold text-xs transition-colors"
                  >
                    Explore {categories[0].name}
                  </motion.button>
                </Link>
              </div>
            </div>
          </motion.div>
          
          {/* Sukuti Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ y: -5 }}
            className={`rounded-2xl p-6 shadow-lg border ${categories[1].borderColor} ${categories[1].hoverColor} transition-all relative overflow-hidden ${categories[1].bgColor}`}
          >
            <div className="relative z-10 grid grid-cols-2 gap-4 items-center">
              <div>
                <img 
                  src={categories[1].image} 
                  alt={categories[1].name} 
                  className="w-full h-24 object-cover rounded-lg"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{categories[1].name}</h3>
                <p className="text-gray-600 mb-4 text-xs">{categories[1].description}</p>
                <Link href={categories[1].link}>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gray-800 hover:bg-gray-900 text-white px-3 py-1.5 rounded-full font-semibold text-xs transition-colors"
                  >
                    Explore {categories[1].name}
                  </motion.button>
                </Link>
              </div>
            </div>
          </motion.div>
          
          {/* Tea Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileHover={{ y: -5 }}
            className={`rounded-2xl p-6 shadow-lg border ${categories[2].borderColor} ${categories[2].hoverColor} transition-all relative overflow-hidden ${categories[2].bgColor}`}
          >
            <div className="relative z-10 grid grid-cols-2 gap-4 items-center">
              <div>
                <img 
                  src={categories[2].image} 
                  alt={categories[2].name} 
                  className="w-full h-24 object-cover rounded-lg"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{categories[2].name}</h3>
                <p className="text-gray-600 mb-4 text-xs">{categories[2].description}</p>
                <Link href={categories[2].link}>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gray-800 hover:bg-gray-900 text-white px-3 py-1.5 rounded-full font-semibold text-xs transition-colors"
                  >
                    Explore {categories[2].name}
                  </motion.button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CategoryBento;
