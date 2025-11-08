"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const phases = [
  {
    title: "LAUNCH",
    subtitle: "Vision to Reality",
    position: { top: "8%", left: "18%" },
  },
  {
    title: "BUILD",
    subtitle: "Craft Excellence",
    position: { top: "12%", right: "16%" },
  },
  {
    title: "SELL",
    subtitle: "Drive Revenue",
    position: { top: "52%", left: "32%" },
  },
  {
    title: "SCALE",
    subtitle: "Market Dominance",
    position: { bottom: "6%", right: "18%" },
  },
];

const mobilePhases = [
  {
    title: "LAUNCH",
    subtitle: "Vision to Reality",
  },
  {
    title: "BUILD",
    subtitle: "Craft Excellence",
  },
  {
    title: "SELL",
    subtitle: "Drive Revenue",
  },
  {
    title: "SCALE",
    subtitle: "Market Dominance",
  },
];

const Vision = () => {
  return (
    <section className="relative overflow-hidden bg-dark py-24 px-6 sm:px-10 lg:px-16">
      {/* Background glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-120px] top-[-40px] h-64 w-64 rounded-full bg-purple-dark/50 blur-3xl" />
        <div className="absolute right-[-140px] top-24 h-72 w-72 rounded-full bg-blue-light/40 blur-[140px]" />
        <div className="absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-teal-blue/25 blur-[160px]" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-white/60">
            service journey
          </p>
          <h2 className="text-[32px] font-extrabold leading-tight text-white sm:text-[40px] lg:text-[52px]">
            <span className="bg-gradient-to-r from-teal-blue via-blue-light to-purple-dark bg-clip-text text-transparent">
              Where Vision
            </span>{" "}
            Meets Execution
          </h2>
          <p className="mx-auto max-w-2xl text-base text-white/65 sm:text-lg">
            Your relentless drive deserves more than just service – it deserves
            a partnership that transforms vision into reality.
          </p>
        </motion.div>

        {/* Journey Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative mt-16 hidden w-full max-w-4xl rounded-[32px] border border-white/5 bg-gradient-to-b from-[#1b1729]/60 to-[#0e0b19]/40 p-16 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.75)] md:block"
        >
          <svg
            className="pointer-events-none h-[420px] w-full"
            viewBox="0 0 800 420"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient
                id="journeyGradient1"
                x1="120"
                y1="60"
                x2="640"
                y2="360"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#f6b773" />
                <stop offset="0.5" stopColor="#f58ef2" />
                <stop offset="1" stopColor="#6d92ff" />
              </linearGradient>
              <linearGradient
                id="journeyGradient2"
                x1="80"
                y1="360"
                x2="680"
                y2="80"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#6bd1ff" />
                <stop offset="0.5" stopColor="#ad7dfa" />
                <stop offset="1" stopColor="#f7c27d" />
              </linearGradient>
              <filter id="glow" x="-200" y="-200" width="1200" height="1200">
                <feGaussianBlur stdDeviation="20" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path
              d="M120 120C220 40 360 140 540 120C640 108 690 100 680 140"
              stroke="url(#journeyGradient1)"
              strokeWidth="6"
              strokeLinecap="round"
              filter="url(#glow)"
            />
            <path
              d="M120 320C180 380 320 380 460 340C560 310 640 320 680 360"
              stroke="url(#journeyGradient2)"
              strokeWidth="6"
              strokeLinecap="round"
              filter="url(#glow)"
            />
          </svg>

          {phases.map((phase) => (
            <motion.div
              key={phase.title}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.7 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="absolute"
              style={phase.position}
            >
              <div className="relative flex h-24 w-24 flex-col items-center justify-center gap-1 rounded-full border border-white/8 bg-white/5 text-center backdrop-blur">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/8 via-white/3 to-transparent opacity-70" />
                <div className="relative z-10 text-[11px] font-semibold uppercase tracking-widest text-white/80">
                  {phase.title}
                </div>
                <div className="relative z-10 text-[11px] text-white/60">
                  {phase.subtitle}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile vertical journey */}
        <div className="mt-14 grid w-full gap-6 md:hidden">
          {mobilePhases.map((phase, index) => (
            <motion.div
              key={phase.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="relative flex items-center gap-4 rounded-2xl border border-white/5 bg-white/5 px-6 py-4 backdrop-blur"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-teal-blue/80 via-blue-light/70 to-purple-dark/80 text-xs font-semibold uppercase tracking-[0.2em] text-white">
                {phase.title.slice(0, 2)}
              </div>
              <div className="flex flex-col text-left">
                <span className="text-sm font-semibold uppercase tracking-widest text-white/80">
                  {phase.title}
                </span>
                <span className="text-xs text-white/60">{phase.subtitle}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative mt-24 w-full max-w-md overflow-hidden rounded-[32px] border border-white/8 bg-gradient-to-br from-[#1e1730]/80 to-[#0d0a17]/90 p-10 text-center shadow-[0_50px_120px_-50px_rgba(18,15,45,0.9)]"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/6 via-purple-dark/10 to-transparent opacity-70" />
          <div className="relative mx-auto mb-8 h-40 w-40 overflow-hidden rounded-[28px] border border-white/10 bg-white/5 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.9)]">
            <Image
              src="/images/IMG_4540.PNG"
              alt="Customer support"
              fill
              className="object-cover"
              sizes="160px"
              priority
            />
          </div>
          <div className="relative space-y-3">
            <h3 className="text-2xl font-semibold text-white">Speak to Us</h3>
            <p className="text-sm text-white/65">
              Ready to transform your business? Let&apos;s start the
              conversation.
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
            className="relative mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-teal-blue via-blue-light to-purple-dark px-8 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white transition-transform hover:scale-105 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start a Conversation
            <motion.span
              initial={{ x: 0 }}
              animate={{ x: [0, 6, 0] }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="text-lg"
            >
              →
            </motion.span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Vision;
