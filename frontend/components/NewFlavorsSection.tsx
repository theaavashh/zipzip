"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const NewFlavorsSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Parallax transforms
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 1.1]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section 
      ref={containerRef}
      className="relative w-full min-h-screen bg-primary flex flex-col items-center justify-center py-20 px-6 overflow-hidden"
    >
      {/* Top Headline */}
      <motion.div
        style={{ y: textY, opacity }}
        className="text-center mb-12 px-6"
      >
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white italic mb-4">
          Always looking for something new?
        </h2>
      </motion.div>

      {/* Main Image Container */}
      <div className="relative w-full max-w-6xl flex items-center justify-center gap-8 mb-12">
        {/* Primary Image - Center */}
        <motion.div
          style={{ y: imageY, scale: imageScale }}
          className="relative w-full md:w-2/3 aspect-square"
        >
          <div className="absolute inset-0 bg-gray-200 rounded-3xl shadow-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-300 p-8">
              {/* Decorative elements */}
              <div className="absolute top-4 left-4 w-24 h-24 bg-white/50 rounded-full blur-xl"></div>
              <div className="absolute bottom-4 right-4 w-32 h-32 bg-primary/10 rounded-full blur-2xl"></div>
              
              {/* Food arrangement */}
              <div className="absolute inset-0 flex items-center justify-center p-4">
                {/* Wooden cutting board */}
                <div className="relative w-full h-80 bg-amber-700 rounded-lg shadow-2xl">
                  {/* Wood texture */}
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-600 to-amber-800 opacity-60"></div>
                  
                  {/* JUNIOR text spelled out */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex gap-2 md:gap-4 items-center">
                      {/* J */}
                      <div className="relative">
                        <div className="w-12 h-16 md:w-16 md:h-20 bg-yellow-100 rounded-lg shadow-md flex items-center justify-center">
                          <span className="text-amber-800 text-2xl md:text-4xl font-black">J</span>
                        </div>
                        <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-orange-500 rounded-full"></div>
                        <div className="absolute top-2 left-0 w-3 h-3 bg-orange-400 rounded-full"></div>
                      </div>
                      
                      {/* U */}
                      <div className="relative">
                        <div className="w-12 h-16 md:w-16 md:h-20 bg-yellow-100 rounded-lg shadow-md flex items-center justify-center">
                          <span className="text-amber-800 text-2xl md:text-4xl font-black">U</span>
                        </div>
                        <div className="absolute -top-2 left-2 w-4 h-4 bg-yellow-400 rounded-full"></div>
                        <div className="absolute top-2 right-0 w-3 h-3 bg-yellow-300 rounded-full"></div>
                      </div>
                      
                      {/* N */}
                      <div className="relative">
                        <div className="w-12 h-16 md:w-16 md:h-20 bg-yellow-100 rounded-lg shadow-md flex items-center justify-center">
                          <span className="text-amber-800 text-2xl md:text-4xl font-black">N</span>
                        </div>
                        <div className="absolute -bottom-2 left-2 w-4 h-4 bg-green-500 rounded-full"></div>
                        <div className="absolute bottom-2 right-0 w-3 h-3 bg-green-400 rounded-full"></div>
                      </div>
                      
                      {/* I */}
                      <div className="relative">
                        <div className="w-12 h-16 md:w-16 md:h-20 bg-yellow-100 rounded-lg shadow-md flex items-center justify-center">
                          <span className="text-amber-800 text-2xl md:text-4xl font-black">I</span>
                        </div>
                      </div>
                      
                      {/* O */}
                      <div className="relative">
                        <div className="w-12 h-16 md:w-16 md:h-20 bg-yellow-100 rounded-lg shadow-md flex items-center justify-center">
                          <span className="text-amber-800 text-2xl md:text-4xl font-black">O</span>
                        </div>
                        <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-orange-500 rounded-full"></div>
                      </div>
                      
                      {/* R */}
                      <div className="relative">
                        <div className="w-12 h-16 md:w-16 md:h-20 bg-yellow-100 rounded-lg shadow-md flex items-center justify-center">
                          <span className="text-amber-800 text-2xl md:text-4xl font-black">R</span>
                        </div>
                        <div className="absolute -bottom-2 right-2 w-4 h-4 bg-green-500 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Wood grain lines */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-1/4 left-0 right-0 h-1 bg-amber-900 rounded-full"></div>
                    <div className="absolute top-1/2 left-0 right-0 h-1 bg-amber-900 rounded-full"></div>
                    <div className="absolute bottom-1/4 left-0 right-0 h-1 bg-amber-900 rounded-full"></div>
                  </div>
                </div>
              </div>
              
              {/* Bowl of baby corn */}
              <div className="absolute top-8 right-8 bg-amber-100 rounded-full w-20 h-20 md:w-24 md:h-24 shadow-lg flex items-center justify-center">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-yellow-300 rounded-lg"></div>
              </div>

              {/* Grapes on napkin */}
              <div className="absolute bottom-8 left-8 bg-gray-400 rounded-lg w-16 h-12 md:w-20 md:h-16 shadow-md">
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex gap-1 md:gap-2">
                  <div className="w-2 h-2 md:w-3 md:h-3 bg-purple-500 rounded-full"></div>
                  <div className="w-2 h-2 md:w-3 md:h-3 bg-green-500 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Secondary Image - Right side */}
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], [0, -80]) }}
          className="hidden md:block relative w-1/3 aspect-square"
        >
          <div className="absolute inset-0 bg-white rounded-3xl shadow-2xl overflow-hidden">
            {/* Chili peppers */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100 p-8">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-full h-full bg-gray-100 rounded-full shadow-lg p-8">
                  {/* Green chilies */}
                  <div className="absolute top-12 left-12 flex flex-col gap-2">
                    <div className="w-3 h-12 bg-green-500 rounded-full transform -rotate-12 shadow-md"></div>
                    <div className="w-3 h-10 bg-green-600 rounded-full transform rotate-6 shadow-md"></div>
                    <div className="w-3 h-14 bg-green-500 rounded-full transform -rotate-3 shadow-md"></div>
                  </div>
                  
                  {/* Red chilies */}
                  <div className="absolute bottom-12 right-12 flex flex-col gap-2">
                    <div className="w-3 h-12 bg-red-500 rounded-full transform rotate-12 shadow-md"></div>
                    <div className="w-3 h-10 bg-red-600 rounded-full transform -rotate-6 shadow-md"></div>
                    <div className="w-3 h-14 bg-red-500 rounded-full transform rotate-3 shadow-md"></div>
                  </div>
                  
                  {/* More scattered chilies */}
                  <div className="absolute top-1/2 left-1/4 flex flex-col gap-2">
                    <div className="w-2.5 h-8 bg-red-700 rounded-full transform -rotate-18 shadow-md"></div>
                  </div>
                  <div className="absolute top-1/4 right-1/3 flex flex-col gap-2">
                    <div className="w-2.5 h-10 bg-green-400 rounded-full transform rotate-15 shadow-md"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Text */}
      <motion.div
        style={{ y: textY, opacity }}
        className="text-center"
      >
        <h3 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white italic leading-tight">
          Looking for a flavour that will
          <br />
          convince hungry young people?
        </h3>
      </motion.div>

      {/* Footer Text */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-8 left-0 right-0 flex justify-between items-center px-6 md:px-12"
      >
        <div className="text-white text-lg md:text-xl font-semibold">
          Discover ZipZip Original!
        </div>
        <div className="text-white text-sm md:text-lg opacity-75">
          Fresh & Authentic
        </div>
      </motion.div>
    </section>
  );
};

export default NewFlavorsSection;
