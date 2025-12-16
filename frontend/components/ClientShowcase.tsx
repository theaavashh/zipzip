"use client";

import { motion } from "framer-motion";

const ClientShowcase = () => {
  const clients = [
    { name: "Premium Quality", description: "HANDCRAFTED WITH TRADITIONAL RECIPES" },
    { name: "Natural Ingredients", description: "100% PURE & AUTHENTIC NEPALI FLAVOR" },
    { name: "Family Recipe", description: "GENERATIONS OF PERFECTED TASTE" },
    { name: "Small Batch", description: "CRAFTED IN LIMITED QUANTITIES FOR QUALITY" },
    { name: "Artisan Pickles", description: "AUTHENTIC NEPALI PICKLE EXPERIENCE" },
  ];

  return (
    <section className="relative py-16 md:py-24 bg-gray-100">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-black mb-4">
            Our Promise
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            What makes ZipZip pickles special
          </p>
        </motion.div>

        {/* Clients List */}
        <div className="space-y-8">
          {clients.map((client, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex items-center justify-between border-b-2 border-gray-200 pb-6 hover:border-primary transition-colors"
            >
              {/* Left Column - Brand Name */}
              <div className="flex-1">
                <h3 className="text-2xl md:text-3xl font-light text-gray-600">
                  {client.name}
                </h3>
              </div>

              {/* Right Column - Description */}
              <div className="flex-1 text-right">
                <p className="text-sm md:text-base font-light text-gray-500 uppercase tracking-wider">
                  {client.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Featured Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-white rounded-2xl shadow-lg border-2 border-primary p-8 max-w-md">
            <div className="text-6xl mb-4">🥒</div>
            <h3 className="text-2xl font-black text-black mb-2">
              ZIPZIP
            </h3>
            <p className="text-sm text-gray-600 uppercase tracking-wide">
              PREMIUM ARTISAN PICKLES
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ClientShowcase;

