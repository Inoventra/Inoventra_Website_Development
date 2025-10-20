"use client";

import React from "react";
import { motion } from "framer-motion";

const CompanySection = () => {
  return (
    <div className="relative min-h-screen  py-20 px-8 lg:px-16 overflow-hidden">
      <div className="relative z-20 max-w-7xl mx-auto">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { staggerChildren: 0.2 } },
          }}
        >
          {/* Left Side - Image */}
          <motion.div
            className="relative"
            variants={{
              hidden: { opacity: 0, x: -24 },
              show: { opacity: 1, x: 0 },
            }}
          >
            <motion.div
              className="relative w-full h-96 bg-gray-600 rounded-lg overflow-hidden"
              initial={{ scale: 0.96, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 90, damping: 14 }}
            >
              {/* Team Collaboration Image Placeholder */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-500 to-gray-700 flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="w-16 h-16 bg-gray-400 rounded-full mx-auto mb-4"></div>
                  <div className="text-lg font-medium">Team Collaboration</div>
                  <div className="text-sm text-gray-300">Office Meeting</div>
                </div>
              </div>

              {/* Overlay Elements */}
              <motion.div
                className="absolute top-4 right-4 w-8 h-8 bg-yellow-300 rounded-sm"
                animate={{ y: [0, -3, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              ></motion.div>
              <motion.div
                className="absolute top-8 right-8 w-6 h-6 bg-blue-300 rounded-sm"
                animate={{ y: [0, -2, 0] }}
                transition={{
                  duration: 3.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              ></motion.div>
              <motion.div
                className="absolute top-12 right-12 w-4 h-4 bg-green-300 rounded-sm"
                animate={{ y: [0, -1, 0] }}
                transition={{
                  duration: 3.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              ></motion.div>
            </motion.div>

            {/* Abstract Graphic Elements */}
            <div className="absolute inset-0 z-10">
              {/* Diagonal Line */}
              <motion.div
                className="absolute bottom-0 left-0 w-full h-px bg-blue-light transform rotate-12 origin-left"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                style={{ transformOrigin: "left" }}
              ></motion.div>

              {/* Vertical Line */}
              <motion.div
                className="absolute bottom-0 left-0 w-px h-32 bg-blue-light"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                style={{ transformOrigin: "bottom" }}
              ></motion.div>

              {/* Red Square Node */}
              <motion.div
                className="absolute bottom-32 left-0 w-4 h-4 bg-blue-light transform -translate-x-2"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 160, damping: 12 }}
              >
                <div className="absolute inset-1 bg-white"></div>
              </motion.div>

              {/* Horizontal Line */}
              <motion.div
                className="absolute bottom-32 left-0 w-32 h-px bg-blue-light"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                style={{ transformOrigin: "left" }}
              ></motion.div>
            </div>
          </motion.div>

          {/* Right Side - Text Content */}
          <motion.div
            className="space-y-8"
            variants={{
              hidden: { opacity: 0, x: 24 },
              show: { opacity: 1, x: 0 },
            }}
          >
            {/* Section Label */}
            <motion.div
              className="text-sm font-medium text-white uppercase tracking-wider"
              variants={{
                hidden: { opacity: 0, y: 10 },
                show: { opacity: 1, y: 0 },
              }}
            >
              OUR COMPANY
            </motion.div>

            {/* Main Heading */}
            <motion.h2
              className="text-4xl lg:text-5xl font-bold text-white leading-tight"
              variants={{
                hidden: { opacity: 0, y: 18 },
                show: { opacity: 1, y: 0 },
              }}
            >
              Purpose-driven teams
            </motion.h2>

            {/* Descriptive Paragraph */}
            <motion.p
              className="text-lg text-white leading-relaxed"
              variants={{
                hidden: { opacity: 0, y: 14 },
                show: { opacity: 1, y: 0 },
              }}
            >
              Our team is driven by our purpose and values; we continually
              improve our process, do our best work in strong partnerships with
              you, and transparently share how we work. We now have teammates
              located throughout the Americas, Europe, West Asia, and Africa
              enabling us to take on client projects around the world.
            </motion.p>

            {/* Call-to-Action */}
            <motion.div
              className="pt-4"
              variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
            >
              <motion.a
                href="#"
                className="text-teal-blue text-lg underline hover:text-teal-blue/50 transition-colors "
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
              >
                Learn more about our company{" "}
                <span className="text-teal-blue text-lg mt-1">→</span>
              </motion.a>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default CompanySection;
