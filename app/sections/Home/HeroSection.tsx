"use client";

import React from "react";
import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section className="relative min-h-[92vh] overflow-hidden">
      <div className="absolute inset-0">
        <div className="pointer-events-none absolute left-[-80px] top-32 h-40 w-40 rounded-full border border-white/20 [background:radial-gradient(transparent,transparent_55%,rgba(255,255,255,0.06)_56%)]" />
        <div className="pointer-events-none absolute right-[-80px] bottom-24 h-44 w-44 rounded-full border border-white/20 [background:radial-gradient(transparent,transparent_55%,rgba(255,255,255,0.06)_56%)]" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-6 pt-28 text-center">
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
            <svg
              className="pointer-events-none absolute -bottom-4 left-1/2 -translate-x-1/2"
              width="480"
              height="24"
              viewBox="0 0 480 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2 12 C140 30 340 -6 478 12"
                stroke="url(#g)"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient
                  id="g"
                  x1="0"
                  y1="0"
                  x2="480"
                  y2="0"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#1c7e9a" />
                  <stop offset="0.5" stopColor="#74d7f5" />
                  <stop offset="1" stopColor="#240d42" />
                </linearGradient>
              </defs>
            </svg>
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

        <motion.a
          href="#services"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-black hover:opacity-90"
        >
          Start Your Journey
        </motion.a>

        <div className="relative mt-16 hidden w-full justify-center md:flex">
          <svg
            width="520"
            height="420"
            viewBox="0 0 520 420"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="opacity-90"
          >
            <defs>
              <radialGradient id="node" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0.15" />
              </radialGradient>
              <linearGradient id="arc" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#74d7f5" />
                <stop offset="50%" stopColor="#240d42" />
                <stop offset="100%" stopColor="#1c7e9a" />
              </linearGradient>
            </defs>
            <circle
              cx="260"
              cy="220"
              r="150"
              stroke="#240d42"
              strokeOpacity="0.5"
            />
            <circle
              cx="260"
              cy="220"
              r="110"
              stroke="#1c7e9a"
              strokeOpacity="0.35"
            />
            <circle
              cx="260"
              cy="220"
              r="70"
              stroke="#74d7f5"
              strokeOpacity="0.2"
            />
            <path
              d="M160 220 C200 120 320 120 360 220"
              stroke="url(#arc)"
              strokeWidth="6"
              fill="none"
            />
            <circle
              cx="260"
              cy="220"
              r="22"
              fill="url(#node)"
              stroke="#0518e621"
            />
            <g fill="url(#node)" stroke="#ffffff22">
              <circle cx="200" cy="290" r="16" />
              <circle cx="320" cy="290" r="16" />
              <circle cx="190" cy="170" r="12" />
              <circle cx="330" cy="160" r="12" />
              <circle cx="260" cy="120" r="10" />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
