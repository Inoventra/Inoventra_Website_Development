"use client";

import React from "react";
import { motion } from "framer-motion";

const CTABanner = () => {
  return (
    <div className="relative  py-16 px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="flex flex-col lg:flex-row items-center justify-between gap-8"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ type: "spring", stiffness: 80, damping: 16 }}
        >
          {/* Left Side - Text Content */}
          <div className="flex-1">
            <motion.h2
              className="text-3xl lg:text-4xl font-bold text-white leading-tight"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              What does success look like for your project?
            </motion.h2>
          </div>

          {/* Right Side - Call-to-Action Button */}
          <div className="flex-shrink-0">
            <motion.button
              className="bg-gradient-to-r from-teal-blue to-purple-dark hover:bg-teal-blue/50 cursor-pointer text-sm text-white font-bold py-2 px-4 rounded-full"
              whileHover={{
                scale: 1.06,
                boxShadow: "0 10px 24px rgba(0,0,0,0.25)",
              }}
              whileTap={{ scale: 0.98 }}
            >
              Let&apos;s Get Started
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CTABanner;
