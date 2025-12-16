"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const Distributor = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section className="py-12 bg-gradient-to-r from-orange-500 to-orange-600 relative overflow-hidden mx-4 sm:mx-8 md:mx-16 lg:mx-32">
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="text-center mb-12"
        >
          <motion.div variants={itemVariants} className="flex items-center justify-center gap-2 mb-4">
            <span className="text-white text-2xl">🤝</span>
            <span className="text-white font-semibold uppercase tracking-wider text-sm">
              Partnership Opportunity
            </span>
          </motion.div>
          
          <motion.h2 
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6"
          >
            Become a <span className="text-yellow-300">Distributor</span>
          </motion.h2>
          
          <motion.p 
            variants={itemVariants}
            className="text-lg sm:text-xl text-yellow-100 max-w-4xl mx-auto mb-8"
          >
            Join our network of trusted distributors and help bring authentic Nepali pickles to communities across the region. 
            We offer competitive margins, marketing support, and reliable supply chains.
          </motion.p>
          
          {/* Tick mark and benefits */}
          <motion.div 
            variants={itemVariants}
            className="max-w-3xl mx-auto mb-10"
          >
            <div className="flex items-start gap-4 mb-6">
              <span className="text-green-400 text-2xl mt-1">✓</span>
              <p className="text-left text-white text-base sm:text-lg md:text-2xl">
                Exclusive distribution rights in your region with protected territories
              </p>
            </div>
            <div className="flex items-start gap-4 mb-6">
              <span className="text-green-400 text-2xl mt-1">✓</span>
              <p className="text-left text-white text-base sm:text-lg md:text-2xl">
                Comprehensive training and ongoing support from our experienced team
              </p>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-green-400 text-2xl mt-1">✓</span>
              <p className="text-left text-white text-base sm:text-lg md:text-2xl">
                Access to marketing materials and promotional campaigns to boost sales
              </p>
            </div>
          </motion.div>
          
          {/* CTA Button */}
          <motion.div
            variants={itemVariants}
          >
            <Link href="/contact">
              <button className="bg-white hover:bg-yellow-100 text-orange-500 px-8 py-4 rounded-full font-bold text-lg shadow-lg transition-colors">
                Talk to us
              </button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Distributor;
