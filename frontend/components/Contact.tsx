"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-32 px-6 relative overflow-hidden bg-black">
      {/* Background Gradient */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-500 rounded-full blur-3xl" />
      </div>

      <div ref={ref} className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-orange-500 font-semibold uppercase tracking-wider text-sm mb-4 block">
            Get In Touch
          </span>
          <h2 className="text-5xl md:text-6xl font-black mb-6 text-white">
            Let's <span className="text-orange-500">Connect</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Have questions or want to place a wholesale order? We'd love to hear from you!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <label className="block text-sm font-semibold mb-2 text-white">Name</label>
              <input
                type="text"
                className="w-full bg-gray-900 border border-orange-900 rounded-xl px-6 py-4 focus:border-orange-500 focus:outline-none transition-colors text-white"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-white">Email</label>
              <input
                type="email"
                className="w-full bg-gray-900 border border-orange-900 rounded-xl px-6 py-4 focus:border-orange-500 focus:outline-none transition-colors text-white"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-white">Message</label>
              <textarea
                rows={6}
                className="w-full bg-gray-900 border border-orange-900 rounded-xl px-6 py-4 focus:border-orange-500 focus:outline-none transition-colors resize-none text-white"
                placeholder="Tell us what's on your mind..."
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white px-6 py-4 rounded-xl font-bold text-lg transition-colors"
            >
              Send Message
            </motion.button>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            {[
              {
                icon: "📧",
                title: "Email",
                content: "hello@zipzip.com",
                action: "mailto:hello@zipzip.com",
              },
              {
                icon: "📱",
                title: "Phone",
                content: "+1 (555) 123-4567",
                action: "tel:+15551234567",
              },
              {
                icon: "📍",
                title: "Address",
                content: "123 Pickle Street, Food City, FC 12345",
                action: "#",
              },
            ].map((contact, index) => (
              <motion.a
                key={index}
                href={contact.action}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.05, x: 10 }}
                className="flex items-start space-x-4 bg-gray-900 border border-orange-900 rounded-2xl p-6 hover:border-orange-500 transition-all group"
              >
                <div className="text-4xl group-hover:scale-110 transition-transform">
                  {contact.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2 text-white group-hover:text-orange-400 transition-colors">
                    {contact.title}
                  </h3>
                  <p className="text-gray-300">{contact.content}</p>
                </div>
              </motion.a>
            ))}

            {/* Social Media */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="pt-8"
            >
              <h3 className="text-lg font-bold mb-4 text-white">Follow Us</h3>
              <div className="flex space-x-4">
                {["Instagram", "Facebook", "Twitter"].map((social, index) => (
                  <motion.a
                    key={index}
                    href="#"
                    whileHover={{ scale: 1.1, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gray-900 border border-orange-900 rounded-xl px-6 py-3 hover:border-orange-500 hover:text-orange-400 transition-all text-white"
                  >
                    {social}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;