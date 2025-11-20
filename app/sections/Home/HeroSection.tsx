"use client";

import React from "react";
import { motion } from "framer-motion";
import UnderlineIcon from "@/app/components/icons/UnderlineIcon";
import GalaxyIcon from "@/app/components/icons/GalaxyIcon";

const HeroSection = () => {
  return (
    <section className="relative min-h-[92vh] overflow-hidden">
      {/* ring background glows */}
      <div className="absolute inset-0">
        <motion.div
          className="pointer-events-none absolute left-[-80px] top-32 h-40 w-40 rounded-full border border-white/20 [background:radial-gradient(transparent,transparent_55%,rgba(255,255,255,0.06)_56%)]"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.6, 0.9, 0.6],
            x: [0, 20, 0],
            y: [0, -15, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="pointer-events-none absolute right-[-80px] bottom-24 h-44 w-44 rounded-full border border-white/20 [background:radial-gradient(transparent,transparent_55%,rgba(255,255,255,0.06)_56%)]"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.6, 0.95, 0.6],
            x: [0, -25, 0],
            y: [0, 20, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
          }}
        />
        {/* Additional floating glow elements */}
        <motion.div
          className="pointer-events-none absolute left-1/4 top-1/3 h-32 w-32 rounded-full border border-teal-blue/20 [background:radial-gradient(transparent,transparent_60%,rgba(28,126,154,0.08)_61%)]"
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.3, 0.6, 0.3],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="pointer-events-none absolute right-1/4 bottom-1/3 h-36 w-36 rounded-full border border-purple-dark/20 [background:radial-gradient(transparent,transparent_60%,rgba(36,13,66,0.08)_61%)]"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.7, 0.3],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-6 pt-36 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 text-3xl md:text-[34px] leading-tight text-white sm:text-[44px] lg:text-[64px]"
        >
          <span className="bg-gradient-to-r from-teal-blue via-blue-light to-purple-vibrant bg-clip-text font-extrabold text-transparent">
            Reimagining Businesses
          </span>{" "}
          <span className="font-extrabold"></span>
          <br />
          <span className="relative inline-block font-extrabold text-white">
            Through Technology{" "}
            <span className="pointer-events-none absolute -bottom-2 left-0 right-0 mx-auto h-[10px] w-[96%] max-w-[520px] bg-gradient-to-r from-blue-light via-purple-dark to-teal-blue opacity-90 blur-[1px]" />
            <UnderlineIcon />
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="mx-auto mb-8 max-w-3xl text-base mt-4 text-white/70 sm:text-lg"
        >
          Empowering businesses with smart, scalable digital solutions that
          define the future. We transform ideas into powerful systems that drive
          growth, efficiency, and long-term impact.
        </motion.p>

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
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-vibrant to-teal-blue text-white px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] hover:opacity-90 cursor-pointer"
        >
          Start Your Journey
        </motion.button>

        <motion.div
          className="relative mt-8 w-full justify-center md:flex"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            animate={{
              y: [0, -10, 0],
              rotate: [0, 2, -2, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <GalaxyIcon />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
