"use client";

import { motion } from "framer-motion";

const Process = () => {
  const steps = [
    {
      title: "Crisp Cucumbers",
      icon: (
        <svg className="w-24 h-24 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      description: "We pluck primo pickling cucumbers from top-notch farms across Nepal for a crunch that's fierce, a flavor that's dear!",
      align: "left",
    },
    {
      title: "Fresh Farms, Chilled Process",
      icon: (
        <svg className="w-24 h-24 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
      description: "Our ingredients get the royal spa treatment—scrubbed, sorted, and kept chilled until they reach our factory for a fresh kick-off!",
      align: "right",
    },
    {
      title: "Slice, Spice, and Everything Nice",
      icon: (
        <svg className="w-24 h-24 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
      description: "We trim and prepare just right, prepping our ingredients for their flavor flight! Then, we hand-pack jars with spice sublime—our signature blend packs the punchy flavor you love!",
      align: "left",
    },
    {
      title: "Pickle Party",
      icon: (
        <svg className="w-24 h-24 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      ),
      description: "And finally, we add our classic Nepali brine, crafting the ultimate flavor-packed pickle goodness. The pickle process is now complete, and it's time to gift yourself a tasty pickle treat.",
      align: "right",
    },
  ];

  return (
    <section className="relative py-16 md:py-24 bg-gradient-to-br from-green-600 to-green-800">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-white text-xl font-bold">TASTE</span>
            <span className="text-white text-2xl">❤️</span>
            <span className="text-white text-xl font-bold">Love</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-4">
            OUR PROCESS
          </h2>
          <p className="text-xl md:text-2xl text-white italic">
            Pucker Up for Bold, Authentic Nepali Pickles
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="space-y-12 mb-16">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: step.align === "left" ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="flex flex-col md:flex-row items-center gap-8"
            >
              {/* Illustration */}
              {step.align === "left" && (
                <div className="flex-1 flex justify-center">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="bg-white/20 backdrop-blur-sm rounded-3xl p-6 flex items-center justify-center"
                  >
                    {step.icon}
                  </motion.div>
                </div>
              )}

              {/* Content */}
              <div className={`flex-1 ${step.align === "right" ? "md:text-right" : ""}`}>
                <h3 className="text-3xl md:text-4xl font-black text-white mb-4">
                  {step.title.toUpperCase()}
                </h3>
                <p className="text-lg text-white/90 leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Illustration */}
              {step.align === "right" && (
                <div className="flex-1 flex justify-center">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    className="bg-white/20 backdrop-blur-sm rounded-3xl p-6 flex items-center justify-center"
                  >
                    {step.icon}
                  </motion.div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-green-700 to-green-900 rounded-3xl p-8 md:p-12 text-center shadow-2xl"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Text Section */}
            <div className="flex-1">
              <p className="text-2xl md:text-3xl font-bold text-white mb-2">
                Ready to Munch{" "}
                <span className="italic">with a Punch</span>
              </p>
              <p className="text-lg text-white/80">
                Packed with love, our pickles are ready for you to enjoy anytime!
              </p>
            </div>

            {/* CTA Button */}
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-5 rounded-full font-black text-xl transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-transform">
              SHOP NOW
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Process;