"use client";

import React from "react";
import { motion } from "framer-motion";

const coreBeliefs = [
  "Partnering with clients to design and implement transformative digital strategies",
  "Leveraging AI, cloud computing, and analytics to unlock operational efficiency",
  "Building innovative, human-centred technologies that solve real-world problems",
  "Identifying operational pain points and transforming them with tailored digital solutions",
  "Digitising workflows, automating processes, and optimising decisions using AI, cloud, and analytics",
  "Building tools and systems that help businesses operate seamlessly and grow sustainably",
];

const OurStory = () => {
  return (
    <section className="relative overflow-hidden bg-dark py-30 px-6 sm:px-10 lg:px-16">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-160px] h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-gradient-to-br from-teal-blue/40 via-blue-light/40 to-purple-dark/40 blur-[180px]" />
        <div className="absolute left-[12%] bottom-[-160px] h-56 w-56 rounded-full bg-purple-dark/35 blur-3xl" />
        <div className="absolute right-[15%] top-[40%] h-48 w-48 rounded-full bg-blue-light/30 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center gap-20 text-center text-white pt-24 lg:pt-32">
        {/* Orb illustration */}
        <motion.div
          className="relative h-44 w-44"
          initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true, amount: 0 }}
          transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
        >
          {/* Main orb with pulsing glow */}
          <motion.div
            className="absolute inset-0 rounded-full border border-white/10 bg-gradient-to-br from-[#241a3f] via-[#171029] to-[#0c0718]"
            animate={{
              boxShadow: [
                "0_30px_120px_-60px_rgba(115,97,255,0.3)",
                "0_30px_120px_-60px_rgba(28,126,154,0.4)",
                "0_30px_120px_-60px_rgba(116,215,245,0.3)",
                "0_30px_120px_-60px_rgba(115,97,255,0.3)",
              ],
              scale: [1, 1.02, 1],
            }}
            transition={{
              boxShadow: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              },
              scale: {
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
          />

          {/* Inner border with pulse */}
          <motion.div
            className="absolute inset-[18px] rounded-full border border-white/5"
            animate={{
              opacity: [0.5, 0.8, 0.5],
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Rotating outer ring */}
          <motion.div
            className="absolute inset-0 rounded-full border border-white/20"
            animate={{ rotate: 360 }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          {/* Rotating inner ring (reverse) */}
          <motion.div
            className="absolute inset-[6px] rounded-full border border-white/10"
            animate={{ rotate: -360 }}
            transition={{
              duration: 24,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          {/* Pulsing inner glow */}
          <motion.div
            className="absolute inset-[32px] rounded-full bg-gradient-to-br from-teal-blue/20 via-blue-light/20 to-purple-dark/20 blur-xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Animated dots with connecting lines */}
          {/* Top left dot - purple */}
          <motion.div
            className="absolute left-[-18px] top-6 h-2 w-2 rounded-full bg-purple-dark/80 shadow-[0_0_12px_rgba(124,87,255,0.8)]"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.8, 1, 0.8],
              boxShadow: [
                "0_0_12px_rgba(124,87,255,0.8)",
                "0_0_24px_rgba(124,87,255,1)",
                "0_0_12px_rgba(124,87,255,0.8)",
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0,
            }}
          />

          {/* Top right dot - teal */}
          <motion.div
            className="absolute right-[-22px] top-12 h-3 w-3 rounded-full bg-teal-blue/80 shadow-[0_0_16px_rgba(90,195,255,0.7)]"
            animate={{
              scale: [1, 1.4, 1],
              opacity: [0.8, 1, 0.8],
              boxShadow: [
                "0_0_16px_rgba(90,195,255,0.7)",
                "0_0_28px_rgba(90,195,255,1)",
                "0_0_16px_rgba(90,195,255,0.7)",
              ],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.3,
            }}
          />

          {/* Bottom right dot - blue light */}
          <motion.div
            className="absolute right-16 bottom-[-12px] h-2.5 w-2.5 rounded-full bg-blue-light/80 shadow-[0_0_14px_rgba(140,220,255,0.7)]"
            animate={{
              scale: [1, 1.6, 1],
              opacity: [0.8, 1, 0.8],
              boxShadow: [
                "0_0_14px_rgba(140,220,255,0.7)",
                "0_0_26px_rgba(140,220,255,1)",
                "0_0_14px_rgba(140,220,255,0.7)",
              ],
            }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.6,
            }}
          />

          {/* Additional floating particles */}
          {[...Array(8)].map((_, i) => {
            const angle = (i * 360) / 8;
            const radius = 80;
            const x = Math.cos((angle * Math.PI) / 180) * radius;
            const y = Math.sin((angle * Math.PI) / 180) * radius;

            return (
              <motion.div
                key={`particle-${i}`}
                className="absolute h-1 w-1 rounded-full bg-white/40"
                style={{
                  left: `calc(50% + ${x}px)`,
                  top: `calc(50% + ${y}px)`,
                }}
                animate={{
                  scale: [0, 1.5, 0],
                  opacity: [0, 0.8, 0],
                  y: [0, -15, 0],
                }}
                transition={{
                  duration: 3 + i * 0.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.2,
                }}
              />
            );
          })}

          {/* Orbital rings around dots */}
          <motion.div
            className="absolute left-[-18px] top-6 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-purple-dark/30"
            animate={{ rotate: 360 }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "linear",
            }}
          />
          <motion.div
            className="absolute right-[-22px] top-12 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-teal-blue/30"
            animate={{ rotate: -360 }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "linear",
            }}
          />
          <motion.div
            className="absolute right-16 bottom-[-12px] h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-light/30"
            animate={{ rotate: 360 }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          {/* Connecting energy lines */}
          <svg
            className="pointer-events-none absolute inset-0 overflow-visible"
            style={{ width: "100%", height: "100%" }}
          >
            <motion.path
              d="M 22 44 Q 88 22 154 44"
              stroke="url(#orbGradient1)"
              strokeWidth="1"
              fill="none"
              opacity="0.3"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.3 }}
              viewport={{ once: true }}
              animate={{
                opacity: [0.2, 0.4, 0.2],
              }}
              transition={{
                pathLength: { duration: 1.5, delay: 0.5 },
                opacity: {
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
            />
            <motion.path
              d="M 154 44 Q 110 88 88 132"
              stroke="url(#orbGradient2)"
              strokeWidth="1"
              fill="none"
              opacity="0.3"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.3 }}
              viewport={{ once: true }}
              animate={{
                opacity: [0.2, 0.4, 0.2],
              }}
              transition={{
                pathLength: { duration: 1.5, delay: 0.7 },
                opacity: {
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
            />
            <defs>
              <linearGradient
                id="orbGradient1"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#5d2d9b" stopOpacity="0.6" />
                <stop offset="50%" stopColor="#74d7f5" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#1c7e9a" stopOpacity="0.6" />
              </linearGradient>
              <linearGradient
                id="orbGradient2"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#74d7f5" stopOpacity="0.6" />
                <stop offset="50%" stopColor="#1c7e9a" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#5d2d9b" stopOpacity="0.6" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>

        <div className="space-y-4">
          <motion.p
            className="text-xs font-semibold uppercase tracking-[0.35em] text-white/60"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            Our Story
          </motion.p>
          <motion.h1
            className="text-3xl font-bold leading-tight sm:text-4xl lg:text-[46px]"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            From Vision to Reality: The Inoventra Way
          </motion.h1>
        </div>

        <motion.div
          className="max-w-3xl space-y-6 text-base text-white/70 sm:text-lg"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 className="text-xl font-semibold text-white sm:text-2xl">
            Our Purpose
          </h2>
          <p>
            At Inoventra, we exist to bridge the gap between technology and
            business growth. We believe that digital transformation should be
            accessible, practical, and impactful, not just a buzzword. Our
            purpose is to empower businesses to operate smarter, scale faster,
            and compete globally through innovative technology solutions
            tailored to their unique needs. We exist to turn complex challenges
            into digital opportunities, helping organisations harness the power
            of data, automation, and the cloud to build sustainable success
            stories.
          </p>
        </motion.div>

        <motion.div
          className="grid w-full gap-10 text-left sm:grid-cols-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.12 }}
        >
          <div className="space-y-3">
            <h3 className="text-xl font-semibold text-white">Our Mission</h3>
            <p className="text-sm text-white/70 sm:text-base">
              Our mission is to enable businesses to achieve digital excellence
              by delivering intelligent, datadriven, and scalable solutions that
              transform how they operate, engage customers, and drive value.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="text-xl font-semibold text-white">Our Vision</h3>
            <p className="text-sm text-white/70 sm:text-base">
              To be a leading global technology solutions provider recognised
              for innovation, integrity, and impact, transforming businesses
              across Africa and the UK through technology that elevates people,
              performance, and possibilities. We envision a future where
              Inoventra stands as a trusted partner for digital transformation,
              empowering organisations to thrive in an increasingly connected
              and data-driven world.
            </p>
          </div>
        </motion.div>

        <motion.div
          className="flex w-full flex-col gap-6 text-left"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.16 }}
        >
          <h3 className="text-xl font-semibold text-white">
            How We Drive Impact
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {coreBeliefs.map((belief) => (
              <div
                key={belief}
                className="relative font-semibold overflow-hidden rounded-[18px] border border-white/10 bg-[#120d1f]/80 px-5 py-4 text-sm text-white/75 shadow-[0_18px_60px_-40px_rgba(0,0,0,0.8)]"
              >
                <span className="pointer-events-none absolute inset-[-1px] rounded-[18px] bg-gradient-to-r from-teal-blue via-blue-light to-purple-dark opacity-20" />
                <span className="relative z-10">{belief}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="w-full space-y-6 text-left"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="space-y-3">
            <h3 className="text-xl font-semibold text-white">
              Your Growth Partner
            </h3>
            <p className="text-sm text-white/70 sm:text-base">
              At our core, we’re committed to helping businesses move from
              traditional operations to intelligent, future-ready enterprises.
              At the heart of our mission is a simple goal: to help businesses
              move from surviving to thriving through the power of innovation.
            </p>
          </div>

          <motion.button
            onClick={() => {
              const contactSection = document.getElementById("contact");
              if (contactSection) {
                const headerHeight = window.innerWidth >= 1024 ? 120 : 100;
                const elementTop = contactSection.offsetTop - headerHeight;
                window.scrollTo({
                  top: elementTop,
                  behavior: "smooth",
                });
              }
            }}
            className="relative inline-flex w-fit items-center gap-2 rounded-full border border-transparent bg-dark/40 px-6 py-3 text-sm font-semibold text-white/90 cursor-pointer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            <span className="absolute inset-0 rounded-full bg-gradient-to-r from-teal-blue via-blue-light to-purple-dark opacity-80 blur" />
            <span className="absolute inset-[1px] rounded-full bg-dark" />
            <span className="relative">Start Your Journey</span>
            <span className="relative text-lg">→</span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default OurStory;
