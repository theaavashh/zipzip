"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";

const Process = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const steps = [
    {
      number: "01",
      title: "Source Fresh Ingredients",
      description: "We partner with local farms to get the freshest, crispest cucumbers daily",
      icon: (
        <svg className="w-14 h-14 text-orange-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2C8 2 5 5 5 9c0 5 7 11 7 11s7-6 7-11c0-4-3-7-7-7z" />
          <path d="M9 10c1.5 0 3-1 4-2" />
        </svg>
      ),
    },
    {
      number: "02",
      title: "Natural Brine Preparation",
      description: "Our secret brine is made with filtered water, sea salt, and natural spices",
      icon: (
        <svg className="w-14 h-14 text-orange-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2s-7 8-7 12a7 7 0 0014 0C19 10 12 2 12 2z" />
        </svg>
      ),
    },
    {
      number: "03",
      title: "Hand Packing",
      description: "Each jar is carefully packed by hand, ensuring perfect placement and quality",
      icon: (
        <svg className="w-14 h-14 text-orange-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="7" width="18" height="12" rx="2" />
          <path d="M3 11h18" />
          <path d="M8 7V4h8v3" />
        </svg>
      ),
    },
  ];

  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="process" className="py-32 px-6 relative bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-orange-500 font-semibold uppercase tracking-wider text-sm mb-4 block">
            How We Make It
          </span>
          <h2 className="text-4xl md:text-5xl font-black mb-4 text-gray-900">
            Our <span className="text-orange-500">Process</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Every step is carefully crafted to ensure the perfect pickle
          </p>
        </motion.div>

        <div ref={ref} className="divide-y divide-gray-200">
          {steps.map((step, index) => {
            const isOpen = open === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="w-full py-6 flex items-center justify-between"
                >
                  <div className="flex items-center gap-6">
                    <span className="text-orange-500 font-bold tracking-widest text-sm">{step.number}</span>
                    <span className="text-2xl md:text-3xl font-light text-gray-900">{step.title}</span>
                  </div>
                  <span className="text-gray-500">→</span>
                </button>
                {isOpen && (
                  <div className="pb-6 pl-[calc(1.5rem+3.5rem)] text-gray-700">
                    <div className="flex items-center gap-4 mb-3">
                      <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600">
                        {step.icon}
                      </div>
                      <div className="h-px flex-1 bg-gray-200" />
                    </div>
                    {step.description}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg transition-colors"
          >
            Order Your Pickles
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Process;
