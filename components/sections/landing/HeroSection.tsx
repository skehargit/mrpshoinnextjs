"use client";

import { motion, easeOut, easeInOut } from "framer-motion";
import { CheckCircle } from "lucide-react";
import RequestDemoButton from "@/components/common/shared/RequestDemoButton";

export function HeroSection() {
  // Animation variants for smoother, coordinated entrance
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, when: "beforeChildren" },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: easeOut },
    },
  };
  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.6 }}
      className="bg-linear-gradient-to-b from-orange-50/40 to-white"
    >
      <div className="mrp-container py-8 sm:py-10 lg:py-16">
        <div className="lg:grid grid-cols-5 gap-4 items-center justify-center">
          <div className="col-span-3 text-center lg:text-start px-3 lg:px-0">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-2xl lg:text-5xl font-bold"
            >
              <span className="text-[#d78010]">M</span>aking{" "}
              <span className="text-[#d78010]">R</span>etailers{" "}
              <span className="text-[#d78010]">P</span>owerful
            </motion.h1>
            {/* Best Loyalty Rewards & WhatsApp Marketing Tool for Indian Retailers */}
            <motion.div variants={itemVariants} className="w-full text-center lg:text-start">
              <motion.p className="mt-5 lg:mt-6 max-w-2xl mx-auto lg:mx-0 text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed">
                From transactions to connections! Design personalized cashback &
                Loyalty programs on{" "}
                <span className="font-semibold text-[#d78010]">MRP Shop</span>,
                run bulk WhatsApp promotions, send reminders, and turn your
                shoppers into lifelong fans.
              </motion.p>
            </motion.div>

            {/* Trusted Badge */}
            <motion.div
              variants={itemVariants}
              className="mt-6 flex items-center gap-2 text-gray-700 font-medium bg-white/90 backdrop-blur px-4 py-2 rounded-full shadow-lg ring-1 ring-black/5 w-fit mx-auto lg:mx-0"
            >
              <CheckCircle className="text-green-500 w-5 h-5" />
              🚀 Trusted by 1000+ Indian Businesses
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap justify-center lg:justify-start gap-3 lg:gap-4 mt-6 lg:mt-8"
            >
              <RequestDemoButton />
              <a
                href="#products"
                aria-label="View MRP products"
                className="inline-flex items-center justify-center rounded-full px-5 py-2.5 border border-[#d78010] text-[#d78010] font-semibold hover:bg-[#fff5e8] transition-colors shadow-sm"
              >
                Explore Products
              </a>
              <a
                href="#plans"
                aria-label="View pricing plans"
                className="inline-flex items-center justify-center rounded-full px-5 py-2.5 border border-gray-300 text-gray-800 font-semibold hover:bg-gray-100 transition-colors shadow-sm"
              >
                View Plans
              </a>
            </motion.div>
          </div>

          <div className="col-span-2 mt-6 sm:mt-8 lg:mt-0 flex justify-center">
            <div className="relative w-full max-w-[440px] sm:max-w-[520px] lg:max-w-[560px]">
              <motion.img
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                // Gentle floating animation
                whileHover={{ scale: 1.02 }}
                // animate={{ y: [0, -8, 0] }}
                transition={{
                  opacity: { duration: 0.8, delay: 0.4 },
                  x: { duration: 0.8, delay: 0.4 },
                  y: { duration: 6, repeat: Infinity, ease: easeInOut },
                }}
                className="relative z-10 w-full h-auto object-contain"
                src="/landing/hero-banner-promotional-poster.jpg"
                alt="MRP Shop - Complete business management solution for restaurants and retail stores with loyalty programs, WhatsApp marketing, and customer engagement tools"
              />
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
