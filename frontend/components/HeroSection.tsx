"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useEffect, useState, useRef } from "react";
 

const HeroSection = () => {
  const [loaderFinished, setLoaderFinished] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const slideDuration = 1.0;
  const slideDelay = 0.2;
  const IMAGE_SIZE = 150;
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [frameWidth, setFrameWidth] = useState(512);

  // Array of products with images, names, and features
  const products = [
    {
      id: 1,
      name: "Buff Sukuti Achar",
      features: ["Authentic Nepali spices", "Hand-pickled chicken", "Rich in probiotics"],
      image: "/buff_achar.webp"
    },
    {
      id: 2,
      name: "ZipZip Potato Chips",
      features: ["Premium buffalo meat", "Homemade recipe", "Perfectly aged"],
      image: "/snacks.webp"
    },
    {
      id: 3,
      name: "Buff Sukuti Plain",
      features: ["Seasonal vegetables", "Low sodium", "Vegan friendly"],
      image: "/veg-achar.webp"
    },
   
  ];

  useEffect(() => {
    // Simulate loader finish or listen for actual loader event
    const timer = setTimeout(() => {
      setLoaderFinished(true);
    }, 2000); // Adjust this time based on your actual loader duration

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const update = () => {
      const w = frameRef.current?.clientWidth || 512;
      setFrameWidth(w);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    // Change image every 6 seconds (increased from 4)
    const interval = setInterval(() => {
      setCurrentImageIndex(prevIndex => (prevIndex + 1) % products.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [products.length]);

  const nextImage = () => {
    setCurrentImageIndex(prevIndex => (prevIndex + 1) % products.length);
  };

  const prevImage = () => {
    setCurrentImageIndex(prevIndex => (prevIndex - 1 + products.length) % products.length);
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-white to-gray-100 flex flex-col justify-center py-20  px-6 relative overflow-hidden pt-40">
    
      
      <div className="max-w-9xl mx-auto text-center relative z-10 ">
        {/* Text Content - Centered */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={loaderFinished ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 0.5 }}
        >
          <motion.p 
            className="text-lg md:text-xl text-gray-500 uppercase font-bold mb-2"
            initial={{ opacity: 0, y: 20 }}
            animate={loaderFinished ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Nepal's Largest FMC Company
          </motion.p>
          <motion.h1 
            className="text-2xl md:text-4xl mt-5 font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-500 leading-tight mb-6 max-w-3xl mx-auto peach-regular"
            initial="idden"
            animate={loaderFinished ? "visible" : "hidden"}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.15,
                },
              },
            }}
          >
            <>
              <span>Home to Nepal’s Finest Achar,Smoky Sukuti & Pure Himalayan Tea</span>
            </>
          </motion.h1>
          
          <motion.p 
            className="text-lg md:text-xl text-gray-600 mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={loaderFinished ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.0, duration: 1.0 }}
          >
            Flavours that have convinced pickle lovers worldwide. Experience the bold taste of Nepal in every jar.
          </motion.p>
        </motion.div>
        
        {/* Product Display with Slider */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-14 lg:gap-10 mb-16">
          {/* Product Name - Left Side */}
          <div className="lg:w-2/5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={loaderFinished ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.0, duration: 1.0 }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={`name-${currentImageIndex}`}
                  initial={{ opacity: 0, x: "-100%" }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: "100%" }}
                  transition={{ duration: slideDuration, delay: slideDelay, ease: "easeInOut" }}
                  className="text-left"
                >
                  <div className="inline-block mb-3 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-semibold">Featured Flavor</div>
                  <h3 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight leading-tight peach-regular">
                    <span className="block text-6xl italic">{products[currentImageIndex].name.split(" ")[0]}</span>
                    <span className="block">{products[currentImageIndex].name.split(" ").slice(1).join(" ")}</span>
                  </h3>
                  <div className="mt-4 h-1 w-24 bg-gradient-to-r from-orange-400 to-amber-400 rounded-full" />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
          
          {/* Product Image - Center (Increased Size + Infinite Scroll) */}
          <div className="lg:w-2/5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={loaderFinished ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.5, delay: 1.0 }}
              className="relative w-[18rem] h-[18rem] sm:w-[22rem] sm:h-[22rem] md:w-[26rem] md:h-[26rem] lg:w-[32rem] lg:h-[32rem]"
              ref={frameRef}
            >
                <motion.div className="absolute inset-0 overflow-hidden">
                  <motion.div
                    className="flex h-full"
                    animate={{ x: -currentImageIndex * frameWidth }}
                    transition={{ duration: slideDuration, delay: slideDelay, ease: "easeInOut" }}
                  >
                    {products.map((p, i) => (
                      <div key={i} className="w-full h-full flex items-center justify-center shrink-0">
                        <Image
                          src={p.image}
                          alt={p.name}
                          width={IMAGE_SIZE}
                          height={IMAGE_SIZE}
                          className="object-contain object-center p-2"
                        />
                      </div>
                    ))}
                  </motion.div>
                </motion.div>
                <button
                  onClick={prevImage}
                  className="absolute -left-3 top-1/2 -translate-y-1/2 bg-white text-gray-800 rounded-full p-2 shadow"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={nextImage}
                  className="absolute -right-3 top-1/2 -translate-y-1/2 bg-white text-gray-800 rounded-full p-2 shadow"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                  {products.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentImageIndex(i)}
                      className={i === currentImageIndex ? "w-2.5 h-2.5 rounded-full bg-orange-500" : "w-2.5 h-2.5 rounded-full bg-orange-200"}
                    />
                  ))}
                </div>

            </motion.div>
          </div>
          
          {/* Product Features - Right Side */}
          <div className="lg:w-2/5 lg:pl-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={loaderFinished ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.0, duration: 1.0 }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={`features-${currentImageIndex}`}
                  initial={{ opacity: 0, x: "100%" }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: "-100%" }}
                  transition={{ duration: slideDuration, delay: slideDelay, ease: "easeInOut" }}
                  className="text-left"
                >
                  <div className="space-y-3">
                    {products[currentImageIndex].features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-orange-100 text-orange-700 text-xl">✓</span>
                        <span className="text-gray-800 font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
        
        
        
        {/* Buttons */}
        <motion.div 
          className="flex flex-col sm:flex-row justify-center items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={loaderFinished ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 2.0, duration: 1.0 }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 text-white px-8 py-3 rounded-full font-bold shadow-xl hover:from-orange-600 hover:to-orange-700 focus:outline-none focus:ring-2 focus:ring-orange-300 w-auto"
          >
            <span>Shop Now</span>
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </motion.button>
          
          
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
