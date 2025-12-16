"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const Products = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const products = [
    {
      name: "Classic Dill",
      description: "The timeless favorite, perfectly balanced with fresh dill and garlic",
      price: "$12.99",
      featured: true,
    },
    {
      name: "Spicy Jalapeño",
      description: "A fiery twist with fresh jalapeños and a hint of chili",
      price: "$13.99",
    },
    {
      name: "Sweet Bread & Butter",
      description: "Delightfully sweet and tangy, perfect for those who love classic flavors",
      price: "$12.99",
    },
    {
      name: "Garlic Lovers",
      description: "Extra garlic for the bold flavor enthusiasts",
      price: "$14.99",
    },
    {
      name: "Kimchi Style",
      description: "Korean-inspired with gochujang and sesame",
      price: "$15.99",
    },
    {
      name: "Honey Mustard",
      description: "Unique blend of honey and mustard seeds",
      price: "$13.99",
    },
  ];

  return (
    <section id="products" className="py-32 px-6 relative overflow-hidden bg-black">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-600 rounded-full blur-3xl" />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-orange-500 font-semibold uppercase tracking-wider text-sm mb-4 block"
          >
            Our Collection
          </motion.span>
          <h2 className="text-5xl md:text-6xl font-black mb-6 text-white">
            Pickle <span className="text-orange-500">Varieties</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Discover our range of handcrafted pickles, each with its own unique personality
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative bg-gradient-to-br from-gray-900 to-gray-800 border border-orange-900 rounded-3xl p-8 hover:border-orange-500 transition-all duration-300 overflow-hidden"
            >
              {/* Hover Effect Background */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-orange-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />

              <div className="relative z-10">
                {/* Icon Placeholder */}
                <div className="w-20 h-20 bg-gray-800 rounded-2xl flex items-center justify-center mb-6 text-4xl group-hover:scale-110 transition-transform border border-orange-900">
                  🥒
                </div>

                <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-orange-400 transition-colors">
                  {product.name}
                </h3>
                <p className="text-gray-300 mb-6 leading-relaxed">{product.description}</p>

                <div className="flex items-center justify-between mt-8 pt-6 border-t border-orange-900">
                  <span className="text-3xl font-black text-orange-400">{product.price}</span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-orange-900 hover:bg-orange-500 text-orange-300 hover:text-white px-6 py-3 rounded-full font-semibold transition-all duration-300"
                  >
                    Add to Cart
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;