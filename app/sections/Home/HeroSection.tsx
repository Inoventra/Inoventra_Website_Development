"use client";

import React from "react";
import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <div className="relative min-h-screen  overflow-hidden">
      {/* Grid Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="grid-background"></div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 flex items-center min-h-screen px-8 lg:px-16">
        {/* Left Side - Text Content */}
        <motion.div
          className="flex-1 max-w-2xl"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={{
            hidden: { opacity: 0, y: 24 },
            show: {
              opacity: 1,
              y: 0,
              transition: {
                type: "spring",
                stiffness: 80,
                damping: 18,
                staggerChildren: 0.15,
              },
            },
          }}
        >
          <motion.h1
            className="text-4xl lg:text-6xl font-bold text-white leading-tight mb-6"
            variants={{
              hidden: { opacity: 0, y: 24 },
              show: { opacity: 1, y: 0 },
            }}
          >
            Let&apos;s make your product and team a success
          </motion.h1>

          <motion.p
            className="text-lg text-white mb-8 leading-relaxed"
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0 },
            }}
          >
            Inoventra is your expert partner for product design and development.
            We help our clients lead the way through better products, faster
            teams, and stronger growth.
          </motion.p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="bg-gradient-to-r from-teal-blue to-purple-dark hover:bg-teal-blue/50 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-colors"
          >
            Let&apos;s talk
          </motion.button>
        </motion.div>

        {/* Right Side - Abstract Graphics */}
        <div className="flex-1 relative h-screen hidden md:flex items-center justify-center">
          <motion.svg
            width="100%"
            height="100%"
            viewBox="0 0 600 600"
            className="absolute inset-0"
            preserveAspectRatio="xMidYMid meet"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
          >
            {/* Main Network Lines */}
            <defs>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Horizontal line with diamond */}
            <line
              x1="50"
              y1="200"
              x2="300"
              y2="200"
              stroke="#74d7f5"
              strokeWidth="3"
            />
            <polygon
              points="300,190 310,200 300,210 290,200"
              fill="#74d7f5"
              stroke="white"
              strokeWidth="2"
            />

            {/* Vertical line with circle */}
            <line
              x1="400"
              y1="100"
              x2="400"
              y2="300"
              stroke="#74d7f5"
              strokeWidth="3"
            />
            <circle
              cx="400"
              cy="200"
              r="8"
              fill="#74d7f5"
              filter="url(#glow)"
            />

            {/* Curved line */}
            <path
              d="M 150 150 Q 250 100 350 150"
              stroke="#74d7f5"
              strokeWidth="3"
              fill="none"
              strokeDasharray="5,5"
            />

            {/* Wavy line */}
            <path
              d="M 200 250 Q 250 200 300 250 Q 350 300 400 250"
              stroke="#74d7f5"
              strokeWidth="3"
              fill="none"
            />

            {/* Diagonal lines */}
            <line
              x1="100"
              y1="350"
              x2="200"
              y2="250"
              stroke="#74d7f5"
              strokeWidth="2"
              strokeDasharray="3,3"
            />
            <line
              x1="500"
              y1="150"
              x2="450"
              y2="200"
              stroke="#74d7f5"
              strokeWidth="2"
            />

            {/* Additional shapes */}
            <circle
              cx="150"
              cy="150"
              r="6"
              fill="#74d7f5"
              filter="url(#glow)"
            />
            <circle
              cx="350"
              cy="300"
              r="4"
              fill="white"
              stroke="#74d7f5"
              strokeWidth="2"
            />
            <rect
              x="250"
              y="350"
              width="20"
              height="20"
              fill="none"
              stroke="white"
              strokeWidth="2"
            />

            {/* Arrow indicators */}
            <polygon points="50,195 50,205 40,200" fill="#74d7f5" />
            <polygon points="450,195 450,205 460,200" fill="#74d7f5" />
            <polygon points="400,95 400,85 410,90" fill="#74d7f5" />
          </motion.svg>

          {/* Summit Callout */}
          <motion.div
            className="hidden lg:flex absolute bottom-20 right-20 transform rotate-[-15deg]"
            initial={{ opacity: 0, scale: 0.8, rotate: -15 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              type: "spring",
              stiffness: 80,
              damping: 12,
              delay: 0.3,
            }}
          >
            <div className="relative">
              <div className="w-48 h-48 rounded-full border-2 border-gray-400 flex items-center justify-center bg-gradient-to-r from-teal-blue to-purple-dark">
                {/* <div className="text-center text-white text-sm font-medium px-4">
                  <div>Don&apos;t miss</div>
                  <div>Inoventra</div>
                  <div>Open Summit!</div>
                </div> */}
              </div>
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                <div className="w-0 h-0 border-l-4 border-r-4 border-t-8 border-transparent border-t-teal-500"></div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
