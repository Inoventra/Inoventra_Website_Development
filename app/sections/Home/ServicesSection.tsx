"use client";

import React from "react";
import { motion } from "framer-motion";

const ServicesSection = () => {
  return (
    <div className="relative min-h-screen bg-[#0A0914] py-20 px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { staggerChildren: 0.18 } },
          }}
        >
          {/* Left Side - Main Content */}
          <motion.div
            className="space-y-8"
            variants={{
              hidden: { opacity: 0, x: -24 },
              show: { opacity: 1, x: 0 },
            }}
          >
            {/* Section Label */}
            <motion.div
              className="text-sm font-medium text-gray-400 uppercase tracking-wider"
              variants={{
                hidden: { opacity: 0, y: 10 },
                show: { opacity: 1, y: 0 },
              }}
            >
              OUR SERVICES
            </motion.div>

            {/* Main Heading */}
            <motion.h2
              className="text-4xl lg:text-5xl font-bold text-white leading-tight"
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0 },
              }}
            >
              Your expert partners for building mission-driven products
            </motion.h2>

            {/* Descriptive Paragraph */}
            <motion.p
              className="text-lg text-white leading-relaxed"
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0 },
              }}
            >
              Benefit from over 20 years of experience designing and building
              successful products. Whether you&apos;re a founder with a new
              idea, a product owner at a large enterprise, or somewhere in
              between, thoughtbot can help you solve meaningful problems with a
              design-led approach. Work with a small, dedicated team of
              project-focused product experts built to fit the needs of your
              project.
            </motion.p>

            {/* Call-to-Action */}
            <motion.div
              className="pt-4"
              variants={{
                hidden: { opacity: 0, y: 10 },
                show: { opacity: 1, y: 0 },
              }}
            >
              <motion.a
                href="#"
                className="text-white text-lg underline hover:text-gray-300 transition-colors inline-block"
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
              >
                Learn more about our services{" "}
                <span className="text-white text-lg mt-1">→</span>
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Side - Services List */}
          <motion.div
            className="space-y-8"
            variants={{
              hidden: { opacity: 0, x: 24 },
              show: { opacity: 1, x: 0 },
            }}
          >
            {/* Sub-heading */}
            <motion.h3
              className="text-xl font-medium text-white"
              variants={{
                hidden: { opacity: 0, y: 16 },
                show: { opacity: 1, y: 0 },
              }}
            >
              For every stage of your business
            </motion.h3>

            {/* Bulleted List of Services */}
            <motion.ul
              className="space-y-4"
              variants={{
                hidden: { opacity: 0 },
                show: { opacity: 1, transition: { staggerChildren: 0.12 } },
              }}
            >
              <motion.li
                className="text-lg text-white underline"
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  show: { opacity: 1, y: 0 },
                }}
              >
                Rapid validation and early product strategy.
              </motion.li>
              <motion.li
                className="text-lg text-white underline"
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  show: { opacity: 1, y: 0 },
                }}
              >
                Building a new product and roadmap planning
              </motion.li>
              <motion.li
                className="text-lg text-white underline"
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  show: { opacity: 1, y: 0 },
                }}
              >
                Team augmentation and process improvement
              </motion.li>
              <motion.li
                className="text-lg text-white underline"
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  show: { opacity: 1, y: 0 },
                }}
              >
                DevOps, Cloud, CI/CD
              </motion.li>
            </motion.ul>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default ServicesSection;
