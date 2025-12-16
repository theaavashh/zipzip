"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function ContactPage() {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.12, duration: 0.6 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-grow mt-32">

           <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
            <div className="bg-purple-50 rounded-2xl p-2 lg:col-start-4">
              <Image
                src="/banner.jpg"
                alt="ZipZip office"
                width={1200}
                height={900}
                className="rounded-xl w-full h-[420px] object-cover"
              />
            </div>
            <div className="bg-purple-100 rounded-2xl p-8 border border-purple-200 lg:col-span-3">
              <div className="flex items-start gap-3 mb-6">
                <div className="w-7 h-7 rounded-full bg-purple-200 flex items-center justify-center text-purple-700">i</div>
                <p className="text-gray-700">
                  The fastest way to reach us is to
                  <Link href="#message" className="text-purple-700 font-medium ml-1 underline">send us a message</Link>.
                </p>
              </div>
              <div className="space-y-8">
                <div>
                  <div className="flex items-center gap-2 text-purple-700 font-semibold mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                      <path d="M1.5 6.75A3.75 3.75 0 015.25 3h13.5A3.75 3.75 0 0122.5 6.75v10.5A3.75 3.75 0 0118.75 21H5.25A3.75 3.75 0 011.5 17.25V6.75zm3.75-.75a.75.75 0 00-.75.75v.244l7.5 4.5 7.5-4.5V6.75a.75.75 0 00-.75-.75H5.25z" />
                    </svg>
                    Email
                  </div>
                  <div className="text-gray-700 space-y-1">
                    <p>
                      General questions:
                      <a href="mailto:hello@zipzipfoods.com" className="ml-1 text-purple-700 underline">hello@zipzipfoods.com</a>
                    </p>
                    <p>
                      Sales enquiries:
                      <a href="mailto:sales@zipzipfoods.com" className="ml-1 text-purple-700 underline">sales@zipzipfoods.com</a>
                    </p>
                    
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-purple-700 font-semibold mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                      <path fillRule="evenodd" d="M12 2.25c-4.97 0-9 3.89-9 8.688 0 5.12 7.2 10.038 8.31 10.788a1.5 1.5 0 001.38 0c1.11-.75 8.31-5.668 8.31-10.788 0-4.798-4.03-8.688-9-8.688zm0 5.25a3.438 3.438 0 100 6.876 3.438 3.438 0 000-6.876z" clipRule="evenodd" />
                    </svg>
                    Office addresses
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div>
                      <div className="uppercase tracking-wider text-xs text-purple-700 font-semibold mb-2">Nepal</div>
                      <div className="text-gray-700">
                        <p>ZipZip Foods Pvt. Ltd.</p>
                        <p>Kamalbinayak-10, Bhaktapur</p>
                        <p>Garud Road</p>
                        <p>448006</p>
                        <p>Nepal</p>
                      </div>
                    </div>
                    <div>
                    
                     
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-purple-50 rounded-2xl p-2 lg:col-start-5">
              <Image
                src="/banner.jpg"
                alt="ZipZip office"
                width={1200}
                height={900}
                className="rounded-xl w-full h-[420px] object-cover"
              />
            </div>
          </div>
        
        </div>
        <section className="container mx-auto px-6 mb-12 mt-10">
          <motion.div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-[#faf7f2] rounded-2xl p-6 lg:p-10" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={containerVariants}>
            <div className="space-y-6">
              <motion.h1 className="text-3xl md:text-4xl font-black text-gray-900" variants={itemVariants}>Find the Right Solution for Your Food Business with ZipZip</motion.h1>
              <motion.p className="text-gray-700 max-w-xl" variants={itemVariants}>Connect with our sales team to see how ZipZip supports food brands, manufacturers, and food-service businesses. We’ll walk through real-world use cases for your category—whether you’re managing fresh products, packaged goods, or high-volume orders—and show how ZipZip helps you build stronger customer relationships.</motion.p>
              <motion.div className="bg-white rounded-xl border border-gray-200 p-5" variants={itemVariants}>
                <p className="text-gray-800">From order inquiries to delivery updates, meeting customer demand has never been easier. Our partners enjoy a 98% customer satisfaction score year to date, thanks to faster responses and smoother communication across every touchpoint.</p>
                <div className="mt-4 h-px bg-gray-200"></div>
                
              </motion.div>
              <motion.div className="text-gray-600 text-sm" variants={itemVariants}>Trusted by more than 25,000 leading brands</motion.div>
              <motion.div className="flex flex-wrap gap-6 items-center text-gray-900 font-bold opacity-70" variants={itemVariants}>
                <span>USA</span>
                <span>UK</span>
                <span>China</span>
              </motion.div>
            </div>
            <motion.div className="bg-[#fbf9f4] rounded-2xl p-6 border border-gray-200" variants={itemVariants}>
              <label className="block text-sm font-medium text-gray-900 mb-2">Business Email *</label>
              <input type="email" placeholder="Business email address" className="w-full border-0 border-b border-gray-300 bg-transparent focus:border-gray-900 focus:outline-none pb-2 mb-6" />
              <label className="block text-sm font-medium text-gray-900 mb-2">Your company size *</label>
              <select className="w-full border-0 border-b border-gray-300 bg-transparent focus:border-gray-900 focus:outline-none pb-2 mb-6">
                <option value="">Select number of employees</option>
                <option>1-10</option>
                <option>11-50</option>
                <option>51-200</option>
                <option>201-1000</option>
                <option>1000+</option>
              </select>
              <button type="button" className="w-full bg-gray-900 text-white rounded-md py-3 mb-4">Next</button>
              <label className="flex items-start gap-2 text-sm text-gray-700">
                <input type="checkbox" className="mt-1" />
                <span>Get updates about upcoming events, webinars, product announcements, and helpful resources.</span>
              </label>
              <div className="mt-8 text-right text-sm text-gray-600">Step 1/3</div>
            </motion.div>
          </motion.div>
        </section>
     
      </main>
      <Footer />
    </div>
  );
}
