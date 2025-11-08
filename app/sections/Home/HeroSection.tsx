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
        <div className="pointer-events-none absolute left-[-80px] top-32 h-40 w-40 rounded-full border border-white/20 [background:radial-gradient(transparent,transparent_55%,rgba(255,255,255,0.06)_56%)]" />
        <div className="pointer-events-none absolute right-[-80px] bottom-24 h-44 w-44 rounded-full border border-white/20 [background:radial-gradient(transparent,transparent_55%,rgba(255,255,255,0.06)_56%)]" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-6 pt-36 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 text-[34px] leading-tight text-white sm:text-[44px] lg:text-[64px]"
        >
          <span className="bg-gradient-to-r from-teal-blue via-blue-light to-purple-dark bg-clip-text font-extrabold text-transparent">
            Taking Businesses
          </span>{" "}
          <span className="font-extrabold">from</span>
          <br />
          <span className="relative inline-block font-extrabold text-white">
            Zero to One
            <span className="pointer-events-none absolute -bottom-2 left-0 right-0 mx-auto h-[10px] w-[96%] max-w-[520px] bg-gradient-to-r from-blue-light via-purple-dark to-teal-blue opacity-90 blur-[1px]" />
            <UnderlineIcon />
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="mx-auto mb-8 max-w-3xl text-base text-white/70 sm:text-lg"
        >
          Your complete transformation partner: from ideation to market
          domination. We turn visionary ideas into industry-leading businesses.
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
          className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-black hover:opacity-90 cursor-pointer"
        >
          Start Your Journey
        </motion.button>

        <div className="relative mt-16 hidden w-full justify-center md:flex">
          <GalaxyIcon />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
