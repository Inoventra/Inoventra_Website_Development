"use client";

import React from "react";
import { motion } from "framer-motion";

const AIHighlightSection = () => {
  return (
    <div className="relative min-h-screen py-20 px-8 lg:px-16 overflow-hidden">
      {/* Grid Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="grid-background"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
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
          {/* Left Side - Visual Element */}
          <motion.div
            className="relative"
            variants={{
              hidden: { opacity: 0, x: -24 },
              show: { opacity: 1, x: 0 },
            }}
          >
            {/* Laptop Mockup */}
            <motion.div
              className="relative mx-auto w-80 h-60 bg-gray-300 rounded-lg shadow-2xl"
              initial={{ rotate: -2, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 80, damping: 14 }}
            >
              {/* Laptop Screen */}
              <div className="absolute inset-4 bg-gray-900 rounded-md overflow-hidden">
                {/* Screen Content */}
                <motion.div
                  className="h-full bg-gradient-to-br from-blue-900/20 to-gray-900 p-4"
                  initial={{ backgroundPosition: "0% 50%" }}
                  animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                  }}
                  transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                >
                  <div className="space-y-2">
                    <motion.div
                      className="h-2 bg-blue-400/30 rounded w-3/4"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 1.2 }}
                      style={{ transformOrigin: "left" }}
                    ></motion.div>
                    <motion.div
                      className="h-2 bg-gray-600/50 rounded w-1/2"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 1.4, delay: 0.1 }}
                      style={{ transformOrigin: "left" }}
                    ></motion.div>
                    <motion.div
                      className="h-2 bg-blue-400/30 rounded w-2/3"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 1.3, delay: 0.2 }}
                      style={{ transformOrigin: "left" }}
                    ></motion.div>
                    <motion.div
                      className="h-2 bg-gray-600/50 rounded w-3/4"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 1.5, delay: 0.3 }}
                      style={{ transformOrigin: "left" }}
                    ></motion.div>
                  </div>
                </motion.div>
              </div>

              {/* Hands Typing Effect */}
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2">
                <motion.div
                  className="w-16 h-8 bg-gray-200 rounded-full opacity-80"
                  animate={{ y: [0, -2, 0] }}
                  transition={{
                    duration: 1.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                ></motion.div>
              </div>
            </motion.div>

            {/* Red Graphic Accent */}
            <div className="absolute top-1/2 right-0 transform -translate-y-1/2">
              {/* Connection Line */}
              <motion.div
                className="w-20 h-0.5 bg-white border-dashed border-t border-white"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                style={{ transformOrigin: "left" }}
              ></motion.div>
              <motion.div
                className="w-8 h-0.5 bg-teal-blue"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                style={{ transformOrigin: "left" }}
              ></motion.div>

              {/* Red Node */}
              <div className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-1/2">
                <motion.div
                  className="w-6 h-6 bg-teal-blue rounded-full shadow-lg shadow-teal-blue/50"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 120, damping: 10 }}
                ></motion.div>
              </div>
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
              SERVICE HIGHLIGHT
            </motion.div>

            {/* Main Heading */}
            <motion.h2
              className="text-4xl lg:text-5xl font-bold text-white leading-tight"
              variants={{
                hidden: { opacity: 0, y: 18 },
                show: { opacity: 1, y: 0 },
              }}
            >
              Streamline your workflows with
              <br />
              <span className="text-blue-light">
                Artificial Intelligence (AI)
              </span>
            </motion.h2>

            {/* Descriptive Paragraph */}
            <motion.p
              className="text-lg text-white leading-relaxed"
              variants={{
                hidden: { opacity: 0, y: 14 },
                show: { opacity: 1, y: 0 },
              }}
            >
              Reimagine your company&apos;s future by developing your own custom
              Generative AI applications. thoughtbot can help you find
              opportunities to leverage OpenAI&apos;s ChatGPT to streamline
              internal workflows and stay ahead of the competition.
            </motion.p>

            {/* Call-to-Action */}
            <motion.div
              className="pt-4"
              variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
            >
              <motion.a
                href="#"
                className="text-white text-lg underline hover:text-gray-300 transition-colors inline-block"
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
              >
                Drive innovation with AI{" "}
                <span className="text-white text-lg mt-1">→</span>
              </motion.a>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default AIHighlightSection;
