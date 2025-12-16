"use client";

import { motion } from "framer-motion";
import { useRef, useEffect } from "react";

const VideoPlayer = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Ensure video plays and loops infinitely
    if (videoRef.current) {
      videoRef.current.play();
      videoRef.current.loop = true;
      videoRef.current.muted = true; // Required for autoplay in most browsers
    }
  }, []);

  return (
    <section className="relative py-8 md:py-12 overflow-hidden bg-black">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-6"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-1 w-12 bg-primary" />
            <h2 className="text-3xl md:text-5xl font-black text-white">
              ZIPZIP™
            </h2>
            <div className="h-1 w-12 bg-primary" />
          </div>
          <p className="text-base md:text-lg text-gray-300 max-w-2xl mx-auto">
            Experience the authentic taste of traditional Nepali pickles
          </p>
        </motion.div>

        {/* Video Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-primary/30"
        >
          {/* SVG Pattern Overlay */}
          <div className="absolute inset-0 z-10 pointer-events-none">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="videoPattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                  <circle cx="50" cy="50" r="2" fill="#CB6015" opacity="0.1" />
                  <circle cx="25" cy="25" r="1" fill="#CB6015" opacity="0.05" />
                  <circle cx="75" cy="75" r="1" fill="#CB6015" opacity="0.05" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#videoPattern)" />
            </svg>
          </div>

          {/* Video */}
          <video
            ref={videoRef}
            className="w-full h-auto max-h-[500px] object-cover"
            playsInline
            autoPlay
            loop
            muted
          >
            <source src="/fonts/videos/video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          {/* Decorative Borders */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-green-500" />
          <div className="absolute bottom-0 left-0 right-0 h-2 bg-yellow-400" />
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center mt-6"
        >
          <button className="bg-primary text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-orange-700 transition-colors">
            Shop Now
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default VideoPlayer;

