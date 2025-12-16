"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const Hero = () => {
  const [isClient, setIsClient] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [currentTagline, setCurrentTagline] = useState(0);
  const [currentProduct, setCurrentProduct] = useState(0);
  const [currentMood, setCurrentMood] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  const taglines = [
    "Taste Defines"
  ];

  const moods = ["TRADITION", "ADVENTURE", "PASSION","PERFECTION"];

  const products = [
    { name: "Buff", image: "/images.png" },
    { name: "Chicken", image: "/images.png" },
    { name: "Mutton", image: "/images.png" }
  ];

  useEffect(() => {
    setIsClient(true);
    
    // Rotate taglines every 8 seconds (increased for slower rotation)
    const interval = setInterval(() => {
      setCurrentTagline((prev) => (prev + 1) % taglines.length);
    }, 8000);

    // Rotate products every 30 seconds
    const productInterval = setInterval(() => {
      setCurrentProduct((prev) => (prev + 1) % products.length);
    }, 30000);

    // Rotate moods every 5 seconds
    const moodInterval = setInterval(() => {
      setCurrentMood((prev) => (prev + 1) % moods.length);
    }, 5000);

    return () => {
      clearInterval(interval);
      clearInterval(productInterval);
      clearInterval(moodInterval);
    };
  }, [taglines.length, products.length, moods.length]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      ref={containerRef}
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-900"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-orange-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-30"
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-600 rounded-full mix-blend-soft-light filter blur-3xl opacity-20"
          animate={{
            x: [0, -100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full py-16 md:py-24 text-center">
        
        {/* Top Section - Headline and Description */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="relative text-5xl md:text-7xl lg:text-8xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-500 mb-6 leading-[1.1]">
            <AnimatePresence mode="wait">
              <motion.h1
                key={currentTagline}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ 
                  duration: 1.5,
                  delay: 0.3,
                  ease: "easeOut"
                }}
                className="text-center px-4"
              >
                {taglines[currentTagline]}
              </motion.h1>
            </AnimatePresence>
          </div>
          
          {/* Animated Mood Text */}
          <div className="relative text-3xl md:text-5xl lg:text-6xl font-black text-white mb-8 leading-tight min-h-[80px] md:min-h-[120px] flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.h2
                key={moods[currentMood]}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="text-center px-4 absolute"
              >
                {moods[currentMood]}
              </motion.h2>
            </AnimatePresence>
          </div>
          
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed mb-10">
            Experience authentic Nepali pickles, thoughtfully crafted to preserve 
            their natural flavors and traditional recipes. Each jar delivers nature's 
            perfect balance of taste and wellness.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-orange-500 to-amber-600 text-white px-8 py-4 rounded-none font-bold text-lg shadow-xl hover:from-orange-600 hover:to-amber-700 transition-all duration-300 w-full sm:w-auto"
            >
              Shop Now
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-transparent border-2 border-orange-500 text-orange-400 px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-500/10 transition-all duration-300 w-full sm:w-auto"
            >
              Explore Flavors
            </motion.button>
          </div>
        </motion.div>

        {/* Center Section - Product Showcase */}
        <motion.div
          ref={imageRef}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mb-16 relative"
        >
          {/* Product Container - Responsive */}
          <div className="relative flex items-center justify-center mx-auto w-full max-w-2xl md:max-w-3xl lg:max-w-4xl">
            <div className="relative w-full aspect-square rounded-3xl overflow-hidden border-4 border-orange-500/30 shadow-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={products[currentProduct].name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.8 }}
                  className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-800/50 to-black/50"
                >
                  <Image 
                    src={products[currentProduct].image} 
                    alt={products[currentProduct].name} 
                    width={600} 
                    height={600}
                    className="w-3/4 h-auto object-contain drop-shadow-2xl"
                  />
                </motion.div>
              </AnimatePresence>
              
              {/* Decorative Elements */}
              <div className="absolute top-4 left-4 w-12 h-12 rounded-full bg-orange-500/20 backdrop-blur-sm border border-orange-500/30"></div>
              <div className="absolute bottom-4 right-4 w-12 h-12 rounded-full bg-amber-600/20 backdrop-blur-sm border border-amber-600/30"></div>
            </div>
          </div>
          
          {/* Product Name Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-8 inline-block bg-gradient-to-r from-orange-500/20 to-amber-600/20 backdrop-blur-sm border border-orange-500/30 rounded-full px-6 py-3"
          >
            <span className="text-2xl font-bold text-orange-400">
              {products[currentProduct].name} Achar
            </span>
          </motion.div>
        </motion.div>

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-16"
        >
          {[
            { icon: "🌱", title: "100% Natural", desc: "No artificial additives" },
            { icon: "🔥", title: "Traditional Recipes", desc: "Authentic preparation methods" },
            { icon: "🚚", title: "Fast Delivery", desc: "Fresh to your doorstep" }
          ].map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 hover:border-orange-500/50 transition-all duration-300"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center cursor-pointer"
        >
          <span className="text-gray-400 text-sm mb-2 font-semibold">Scroll</span>
          <motion.svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#f97316"
            strokeWidth="2"
          >
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </motion.svg>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Hero;