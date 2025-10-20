"use client";

import React from "react";
import { motion } from "framer-motion";

const ClientsSection = () => {
  const clients = [
    "REAL CHEMISTRY",
    "Postmates",
    "MoMA",
    "groups",
    "Harvard Business Review",
    "LevelUp",
    "LOLA",
    "vimeo",
    "AIRROSTI",
    "DigitalOcean",
    "Planned Parenthood",
    "EVERLANE",
    "Hilton",
    "Blinkist",
    "GOV.UK",
    "MC MASSCHALLENGE",
  ];

  return (
    <div className="relative min-h-screen  py-20 px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="grid grid-cols-1  gap-8 items-start"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { staggerChildren: 0.2 } },
          }}
        >
          {/* Left Side - Text Content */}
          <motion.div
            className="space-y-8"
            variants={{
              hidden: { opacity: 0, x: -24 },
              show: { opacity: 1, x: 0 },
            }}
          >
            {/* Headline */}
            <motion.div
              className="text-sm font-medium text-gray-300 uppercase tracking-wider"
              variants={{
                hidden: { opacity: 0, y: 12 },
                show: { opacity: 1, y: 0 },
              }}
            >
              OVER 1,000+ POSITIVE OUTCOMES
            </motion.div>

            {/* Main Heading */}
            <motion.h2
              className="text-4xl lg:text-5xl font-bold text-white leading-tight"
              variants={{
                hidden: { opacity: 0, y: 18 },
                show: { opacity: 1, y: 0 },
              }}
            >
              Our Clients
            </motion.h2>

            {/* Descriptive Paragraph */}
            <motion.p
              className="text-lg text-white leading-relaxed"
              variants={{
                hidden: { opacity: 0, y: 12 },
                show: { opacity: 1, y: 0 },
              }}
            >
              We are proud to partner with clients of all stages, sizes and
              industries on meaningful work.
            </motion.p>
          </motion.div>

          {/* Right Side - Client Logos Grid */}
          <div className="lg:col-span-2">
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-8"
              variants={{
                hidden: { opacity: 0 },
                show: { opacity: 1, transition: { staggerChildren: 0.08 } },
              }}
            >
              {clients.map((client, index) => (
                <motion.div
                  key={index}
                  className="flex items-center justify-center h-20 border border-gray-600 rounded-lg bg-gray-800/30 hover:bg-gray-700/50 transition-colors"
                  variants={{
                    hidden: { opacity: 0, scale: 0.9 },
                    show: { opacity: 1, scale: 1 },
                  }}
                  whileHover={{ y: -4 }}
                >
                  <span className="text-white text-sm capitalize font-medium text-center px-2">
                    {client}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ClientsSection;
