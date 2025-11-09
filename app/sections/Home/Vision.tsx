"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import VisionIllustrationIcon from "@/app/components/icons/VisionIllustrationIcon";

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
            <span className="bg-gradient-to-r from-purple-vibrant via-blue-light to-teal-blue bg-clip-text text-transparent">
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
          className="relative mt-16 hidden w-full max-w-4xl rounded-[32px] p-16  md:block"
        >
          <VisionIllustrationIcon />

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
                <div className="relative z-10 text-[9px] text-white/60">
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
          <div className="relative mx-auto mb-8 h-48 w-48 overflow-hidden rounded-[28px] border border-white/10 bg-white/5 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.9)]">
            <Image
              src="/images/contact2.PNG"
              alt="Customer support"
              fill
              className="object-cover object-top"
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
            className="relative mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-purple-vibrant to-teal-blue px-8 py-3 text-sm font-semibold text-white transition-transform hover:scale-105 cursor-pointer"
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
