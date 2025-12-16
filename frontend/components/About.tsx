"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.section
      id="about"
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={containerVariants}
      className="py-32 px-6 relative bg-white"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div 
          variants={itemVariants} 
          className="text-center mb-20"
        >
          <motion.span
            variants={itemVariants}
            className="text-orange-500 font-semibold uppercase tracking-widest text-sm mb-4 block"
          >
            About ZipZip
          </motion.span>
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl lg:text-6xl font-light mb-6 text-gray-900"
          >
            Crafting <span className="font-bold text-orange-500">Perfection</span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            Discover the passion and tradition behind every jar of our authentic Nepali pickles
          </motion.p>
        </motion.div>

        <motion.div variants={itemVariants} className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Visual Content */}
          <motion.div variants={itemVariants} className="relative lg:col-start-2 lg:row-start-1">
            <div className="relative overflow-hidden rounded-2xl shadow-xl ring-1 ring-orange-200">
              <img src="/zipzip-logos.jpg" alt="ZipZip" className="w-full h-auto object-cover" />
            </div>
          </motion.div>

          {/* Text Content */}
          <div className="lg:col-start-1 lg:row-start-1">
            <motion.div
              variants={itemVariants}
              className="mb-10"
            >
             
              <motion.h3
                variants={itemVariants}
                className="text-3xl md:text-4xl font-light mb-6 text-gray-900"
              >
                Tradition Meets <span className="font-bold text-orange-500">Innovation</span>
              </motion.h3>
              <motion.p
                variants={itemVariants}
                className="text-lg text-gray-700 mb-6 leading-relaxed"
              >
                At ZipZip, we honor centuries-old Nepali pickle-making traditions while embracing modern quality standards. Our journey began with a simple mission: to create the most flavorful, crunchy, and naturally preserved pickles using time-honored techniques.
              </motion.p>
            
            </motion.div>

            {/* Stats Section */}
            <motion.div 
              variants={itemVariants} 
              className="grid grid-cols-3 gap-8 mb-12"
            >
              {[
                { number: "15+", label: "Flavor Varieties" },
                { number: "100%", label: "Natural Ingredients" },
                { number: "250K+", label: "Happy Customers" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className="text-center group"
                >
                  <div className="text-4xl font-light text-gray-900 mb-2 group-hover:text-orange-400 transition-colors">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-500 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mb-12 bg-gradient-to-r from-orange-50 to-amber-50 rounded-2xl p-6 border border-orange-900"
            >
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-white/10 flex items-center justify-center">
                  <img src="/zipzip-logos.jpg" alt="ZipZip Logo" className="w-16 h-16 object-cover" />
                </div>
                <div className="flex-1">
                  <div className="text-gray-900 font-semibold text-lg mb-1">About ZipZip</div>
                  <div className="text-gray-700 text-sm">ZipZip is a modern Nepali food house bringing authentic flavors to the world. We craft premium achar, sukuti, and tea with natural ingredients and bold taste.</div>
                </div>
                <a href="/company" className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-full text-sm font-semibold">Learn more</a>
              </div>
            </motion.div>

            {/* Quality Promise */}
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-r from-ora9g0/20e-900/20 t900/2-amber-900/20 rounded-2xl p-6 border bo9der-orange-900"
            >
              <div className="flex items-start">
                <div className="text-orange-400 text-2xl mr-4">✓</div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Our Quality Promise</h4>
                  <p className="text-gray-700 text-sm">
                    Each batch is carefully tested for crunch, flavor, and freshness before shipping. 
                    We guarantee 100% satisfaction or your money back.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default About;
