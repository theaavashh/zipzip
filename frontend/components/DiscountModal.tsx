"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const DiscountModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    // Check if user has already seen the modal
    const hasSeenModal = localStorage.getItem("zipzip-discount-modal-seen");
    if (!hasSeenModal) {
      // Show modal after 2 seconds
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 2000);
      
      return () => clearTimeout(timer);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle email submission here
    console.log("Email submitted:", email);
    // Save to localStorage to prevent showing again
    localStorage.setItem("zipzip-discount-modal-seen", "true");
    setIsSubmitted(true);
    
    // Close modal after 2 seconds
    setTimeout(() => {
      setIsOpen(false);
    }, 2000);
  };

  const handleClose = () => {
    // Save to localStorage to prevent showing again
    localStorage.setItem("zipzip-discount-modal-seen", "true");
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100]"
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ type: "spring", damping: 25 }}
            className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="relative bg-gradient-to-br from-orange-500 to-amber-500 max-w-4xl w-full rounded-2xl overflow-hidden pointer-events-auto shadow-2xl">
              {/* Close Button */}
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 w-8 h-8 bg-white/20 text-white rounded-full flex items-center justify-center z-10 hover:bg-white/30 transition-colors backdrop-blur-sm"
              >
                ✕
              </button>

              <div className="grid md:grid-cols-2 gap-0">
                {/* Left Side - Text and Form */}
                <div className="flex flex-col justify-center space-y-6 p-8 md:p-12 bg-white">
                  {isSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center py-8"
                    >
                      <div className="text-6xl mb-4">🎉</div>
                      <h2 className="text-3xl font-black text-gray-800 mb-4">
                        Discount Unlocked!
                      </h2>
                      <p className="text-lg text-gray-600">
                        Check your email for your 20% off coupon code.
                      </p>
                      <p className="text-sm text-gray-500 mt-4">
                        This offer will expire in 24 hours.
                      </p>
                    </motion.div>
                  ) : (
                    <>
                      {/* Heading */}
                      <motion.h2
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-3xl md:text-4xl font-black text-gray-800 leading-tight"
                      >
                        GET 20% OFF YOUR FIRST ORDER
                      </motion.h2>

                      {/* Tagline */}
                      <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-lg text-gray-600"
                      >
                        Join our pickle lovers community and get exclusive deals!
                      </motion.p>

                      {/* Email Form */}
                      <motion.form
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        onSubmit={handleSubmit}
                        className="space-y-4"
                      >
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Enter your email address"
                          required
                          className="w-full px-5 py-3 bg-gray-50 text-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 placeholder-gray-400 border border-gray-200"
                        />
                        <button
                          type="submit"
                          className="w-full bg-gradient-to-r from-orange-500 to-amber-500 text-white px-5 py-3 rounded-lg font-bold text-lg hover:from-orange-600 hover:to-amber-600 transition-all shadow-md"
                        >
                          UNLOCK 20% OFF
                        </button>
                      </motion.form>

                      {/* Privacy Note */}
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="text-xs text-gray-500 text-center"
                      >
                        By signing up, you agree to receive promotional emails. 
                        You can unsubscribe at any time.
                      </motion.p>
                    </>
                  )}
                </div>

                {/* Right Side - Product Image and Offer Details */}
                <div className="relative flex flex-col items-center justify-center p-8 bg-gradient-to-br from-orange-400 to-amber-400 text-white">
                  {/* Product Jar */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, type: "spring", stiffness: 150 }}
                    className="relative z-10 mb-6"
                  >
                    <div className="text-8xl">🥒</div>
                  </motion.div>

                  {/* Offer Details */}
                  <div className="text-center space-y-4">
                    <h3 className="text-2xl font-black">SPICY PICKLE SPECIAL</h3>
                    <div className="bg-white/20 rounded-lg p-4 backdrop-blur-sm">
                      <p className="font-bold">Use code: <span className="text-yellow-300">ZIPZIP20</span></p>
                      <p className="text-sm mt-2">On your first order over $20</p>
                    </div>
                    <div className="flex justify-center space-x-4 mt-4">
                      <div className="bg-white/20 rounded-full p-2">
                        <span className="text-xl">🌶️</span>
                      </div>
                      <div className="bg-white/20 rounded-full p-2">
                        <span className="text-xl">🔥</span>
                      </div>
                      <div className="bg-white/20 rounded-full p-2">
                        <span className="text-xl">❤️</span>
                      </div>
                    </div>
                  </div>

                  {/* Limited Time Badge */}
                  <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                    LIMITED TIME
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default DiscountModal;