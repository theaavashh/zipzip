"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const ServingSuggestionSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
    layoutEffect: false
  });

  // Argeta-style parallax transforms for different layers
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const midgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const foregroundY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);
  const overlayY = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

  return (
    <section 
      ref={containerRef}
      className="relative w-full min-h-[200vh] flex items-center justify-center overflow-hidden"
    >
      {/* Background Layer - Argeta-style slow parallax */}
      <motion.div 
        style={{ y: backgroundY, scale }}
        className="absolute inset-0 bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200"
      >
        {/* Background texture pattern */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-20 w-32 h-32 bg-white/20 rounded-full blur-sm"></div>
          <div className="absolute top-40 right-40 w-24 h-24 bg-yellow-100/30 rounded-full blur-md"></div>
          <div className="absolute bottom-40 left-40 w-28 h-28 bg-green-100/20 rounded-full blur-lg"></div>
        </div>
      </motion.div>

      {/* Midground Layer - Argeta-style medium parallax */}
      <motion.div 
        style={{ y: midgroundY }}
        className="absolute inset-0"
      >
        {/* Food elements with subtle shadows */}
        <div className="absolute bottom-32 right-20 w-24 h-24 bg-white/80 rounded-full shadow-xl opacity-70"></div>
        <div className="absolute bottom-40 right-32 w-20 h-20 bg-yellow-100/60 rounded-full shadow-lg opacity-60"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-red-100/40 rounded-full shadow-md opacity-50"></div>
        
        {/* Bread-like elements */}
        <div className="absolute top-1/3 right-1/3 w-32 h-8 bg-yellow-200/50 rounded-lg shadow-lg opacity-60"></div>
        <div className="absolute top-1/4 left-1/2 w-28 h-6 bg-yellow-100/60 rounded-lg shadow-md opacity-50"></div>
      </motion.div>

      {/* Foreground Layer - Argeta-style fast parallax */}
      <motion.div 
        style={{ y: foregroundY }}
        className="absolute inset-0"
      >
        {/* Prominent food items */}
        <div className="absolute bottom-1/3 left-1/3 w-12 h-12 bg-green-200/60 rounded-full shadow-xl opacity-70"></div>
        <div className="absolute top-1/3 right-1/4 w-14 h-14 bg-orange-200/50 rounded-full shadow-lg opacity-60"></div>
        
        {/* Main food elements */}
        <div className="absolute top-1/4 left-1/2 w-20 h-20 bg-white/90 rounded-lg shadow-2xl opacity-80"></div>
        <div className="absolute bottom-1/4 right-1/3 w-16 h-16 bg-yellow-300/60 rounded-full shadow-xl opacity-70"></div>
        
        {/* Decorative elements */}
        <div className="absolute top-1/2 right-1/5 w-8 h-8 bg-red-200/40 rounded-full shadow-md opacity-50"></div>
        <div className="absolute bottom-1/2 left-1/5 w-10 h-10 bg-green-300/40 rounded-full shadow-lg opacity-60"></div>
      </motion.div>

      {/* Brand Overlay - Parallax effect */}
      <motion.div
        style={{ y: overlayY, opacity }}
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="absolute bottom-10 left-10 bg-primary text-white p-6 md:p-8 rounded-2xl shadow-xl flex items-center space-x-4 max-w-xs md:max-w-md lg:max-w-lg z-20"
      >
        {/* Product Image */}
        <div className="relative w-16 h-16 md:w-20 md:h-20 flex-shrink-0">
          <Image
            src="/images.png"
            alt="ZipZip Pickle Product"
            width={80}
            height={80}
            className="object-contain"
          />
        </div>
        
        {/* Brand Text */}
        <div className="flex-1">
          <h2 className="text-2xl md:text-3xl font-bold mb-1">ZipZip</h2>
          <p className="text-sm md:text-base opacity-90">
            The most popular pickles and dry meat in Nepal.*
          </p>
        </div>
        
        {/* Arrow Button */}
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 bg-white rounded-full flex items-center justify-center cursor-pointer"
        >
          <svg
            className="w-6 h-6 text-primary"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </motion.div>
      </motion.div>

      {/* Argeta-style atmospheric elements */}
      <motion.div
        style={{ y: backgroundY, scale }}
        className="absolute top-1/4 right-1/4 w-40 h-40 bg-white/5 rounded-full blur-3xl"
      />
      
      <motion.div
        style={{ y: midgroundY }}
        className="absolute bottom-1/4 left-1/4 w-32 h-32 bg-primary/10 rounded-full blur-2xl"
      />

      {/* Floating particles with Argeta-style movement */}
      <motion.div
        style={{ y: foregroundY }}
        className="absolute top-1/2 right-1/5 w-12 h-12 bg-yellow-200/20 rounded-full blur-sm"
      />
      
      <motion.div
        style={{ y: backgroundY }}
        className="absolute bottom-1/2 left-1/5 w-16 h-16 bg-blue-200/15 rounded-full blur-md"
      />

      {/* Additional depth layers */}
      <motion.div
        style={{ y: midgroundY }}
        className="absolute top-1/3 left-1/6 w-8 h-8 bg-green-200/30 rounded-full blur-sm"
      />
      
      <motion.div
        style={{ y: foregroundY }}
        className="absolute bottom-1/3 right-1/6 w-6 h-6 bg-orange-200/25 rounded-full blur-xs"
      />
    </section>
  );
};

export default ServingSuggestionSection;
