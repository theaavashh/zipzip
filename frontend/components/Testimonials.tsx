"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Food Blogger",
      content: "These pickles are incredible! The authentic Nepali flavors remind me of my trip to Kathmandu. The Chicken Achar is my absolute favorite.",
      rating: 5,
      avatar: "👩"
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Chef",
      content: "As a professional chef, I'm impressed by the quality and authenticity. These are the real deal - nothing artificial about them!",
      rating: 5,
      avatar: "👨"
    },
    {
      id: 3,
      name: "Priya Sharma",
      role: "Home Cook",
      content: "Being Nepali myself, I'm very particular about authentic flavors. ZipZip exceeded my expectations. My family loves the Buff Achar!",
      rating: 5,
      avatar: "👩"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-100 to-white">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.span 
            className="text-orange-500 font-semibold uppercase tracking-wider text-sm mb-4 block"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            Customer Stories
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            What People <span className="text-orange-500">Say</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it - hear from our satisfied customers
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-lg border border-orange-200"
            >
              <div className="flex items-center mb-6">
                <div className="text-4xl mr-4">{testimonial.avatar}</div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800">{testimonial.name}</h3>
                  <p className="text-orange-500">{testimonial.role}</p>
                </div>
              </div>
              
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">★</span>
                ))}
              </div>
              
              <p className="text-gray-600 italic">"{testimonial.content}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;