"use client";

import React from "react";
import { motion } from "framer-motion";

const steps = [
  {
    title: "Ideate & Design",
    description:
      "Transform innovative concepts into market-ready digital solutions.",
  },
  {
    title: "Build & Launch",
    description: "Create powerful solutions using cutting-edge technologies.",
  },
  {
    title: "Market & Grow",
    description:
      "Drive acquisition and engagement through strategic digital channels.",
  },
  {
    title: "Scale & Optimize",
    description: "Expand market reach and enhance performance systematically.",
  },
];

const ringTools = [
  { name: "Figma", icon: "🎨", style: { top: "-6%", left: "50%" } },
  { name: "Notion", icon: "🧾", style: { top: "10%", right: "-4%" } },
  { name: "Slack", icon: "💬", style: { top: "36%", right: "-9%" } },
  { name: "HubSpot", icon: "🧡", style: { top: "64%", right: "-5%" } },
  { name: "Framer", icon: "🧩", style: { bottom: "-6%", right: "28%" } },
  { name: "Cloud", icon: "☁️", style: { bottom: "-6%", left: "28%" } },
  { name: "Teams", icon: "👥", style: { top: "64%", left: "-5%" } },
  { name: "Photoshop", icon: "🖌️", style: { top: "36%", left: "-9%" } },
  { name: "Miro", icon: "🗺️", style: { top: "10%", left: "-4%" } },
  { name: "GitHub", icon: "🐙", style: { top: "50%", right: "18%" } },
  { name: "Typeform", icon: "📝", style: { bottom: "16%", left: "18%" } },
  { name: "Linear", icon: "⬛", style: { top: "16%", right: "18%" } },
];

const VisionNext = () => {
  return (
    <section className="relative overflow-hidden bg-dark py-24 px-6 sm:px-10 lg:px-16">
      {/* Background accents */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-120px] top-[-40px] h-64 w-64 rounded-full bg-purple-dark/50 blur-3xl" />
        <div className="absolute right-[-140px] top-24 h-72 w-72 rounded-full bg-blue-light/30 blur-[140px]" />
        <div className="absolute left-1/2 top-3/4 h-80 w-80 -translate-x-1/2 rounded-full bg-teal-blue/30 blur-[180px]" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-16 lg:flex-row">
        {/* Left Column */}
        <motion.div
          className="flex flex-1 flex-col gap-10"
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div className="space-y-6 text-white">
            <h2 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-[52px]">
              From Vision
              <br />
              To Market Leader
            </h2>
            <p className="max-w-lg text-base text-white/70 sm:text-lg">
              We turn visionary ideas into market-leading solutions. Our
              comprehensive approach covers everything from initial concept to
              successful market presence, ensuring your digital venture achieves
              its full potential.
            </p>
          </div>

          <div className="space-y-6">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="flex gap-4"
              >
                <div className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-teal-blue via-blue-light to-purple-dark text-sm font-semibold text-white shadow-[0_0_18px_rgba(115,97,255,0.28)]">
                  ✓
                </div>
                <div className="space-y-1 text-left">
                  <h3 className="text-lg font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="text-sm text-white/60 sm:text-base">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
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
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="group relative mt-4 inline-flex w-fit items-center gap-3 rounded-full border border-transparent bg-dark/40 px-7 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-white/90 cursor-pointer"
          >
            <span className="absolute inset-0 rounded-full bg-gradient-to-r from-teal-blue via-blue-light to-purple-dark opacity-80 blur" />
            <span className="absolute inset-[1px] rounded-full bg-dark" />
            <span className="relative">Start Your Journey</span>
            <span className="relative text-lg transition-transform group-hover:translate-x-1">
              →
            </span>
          </motion.button>
        </motion.div>

        {/* Right Column */}
        <motion.div
          className="relative flex flex-1 flex-col items-center justify-center"
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative w-full max-w-[420px]">
            {/* Connecting line */}
            <svg
              className="pointer-events-none absolute left-[-38%] top-1/2 hidden h-40 w-[46%] -translate-y-1/2 text-white/10 lg:block"
              viewBox="0 0 200 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M198 60C170 60 150 60 120 86C92 110 72 114 36 114C14 114 6 100 2 92"
                stroke="url(#curveGradient)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient
                  id="curveGradient"
                  x1="198"
                  y1="60"
                  x2="4"
                  y2="92"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#6bd1ff" stopOpacity="0.2" />
                  <stop offset="0.5" stopColor="#ad7dfa" stopOpacity="0.5" />
                  <stop offset="1" stopColor="#f6b773" stopOpacity="0.2" />
                </linearGradient>
              </defs>
            </svg>

            <div className="relative mx-auto flex h-[360px] w-[360px] items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-[#1b1729] via-[#141022] to-[#0d0b18] shadow-[0_40px_120px_-50px_rgba(0,0,0,0.65)]">
              <div className="relative flex h-60 w-60 items-center justify-center rounded-full border border-white/5 bg-gradient-to-b from-[#1c1630] via-[#110c22] to-[#090613] text-white">
                <div className="absolute inset-0 rounded-full border border-white/10 opacity-60" />
                <div className="absolute inset-[18px] rounded-full border border-white/5 opacity-40" />
                <span className="relative text-xl font-semibold tracking-[0.32em] text-white/80">
                  Transform
                </span>
              </div>

              {ringTools.map((tool, index) => (
                <motion.div
                  key={tool.name}
                  className="absolute flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-2xl text-white/90 shadow-[0_8px_26px_rgba(0,0,0,0.4)] backdrop-blur"
                  style={tool.style as React.CSSProperties}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.4, delay: 0.15 + index * 0.05 }}
                >
                  <span>{tool.icon}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default VisionNext;
