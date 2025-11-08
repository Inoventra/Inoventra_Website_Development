"use client";

import React from "react";
import { motion } from "framer-motion";

const coreBeliefs = [
  "A great idea deserves great execution",
  "The right tools can change everything",
  "Growth should be strategic, not accidental",
  "Technology should empower, not complicate",
  "Success comes from systems, not accidents",
  "Every business deserves enterprise-level solutions",
];

const OurStory = () => {
  return (
    <section className="relative overflow-hidden bg-dark py-30 px-6 sm:px-10 lg:px-16">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-160px] h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-gradient-to-br from-teal-blue/40 via-blue-light/40 to-purple-dark/40 blur-[180px]" />
        <div className="absolute left-[12%] bottom-[-160px] h-56 w-56 rounded-full bg-purple-dark/35 blur-3xl" />
        <div className="absolute right-[15%] top-[40%] h-48 w-48 rounded-full bg-blue-light/30 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center gap-20 text-center text-white">
        {/* Orb Illustration */}
        <motion.div
          className="relative h-48 w-48"
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div className="absolute inset-0 rounded-full border border-white/10 bg-gradient-to-br from-[#241a3f] via-[#171029] to-[#0c0718]" />
          <div className="absolute inset-[18px] rounded-full border border-white/10 opacity-60" />
          <div className="absolute inset-0 animate-[spin_18s_linear_infinite] rounded-full border border-white/20" />
          <div className="absolute inset-[8px] animate-[spin_24s_linear_infinite_reverse] rounded-full border border-white/10" />
          <div className="absolute inset-[16px] rounded-full bg-gradient-to-r from-teal-blue via-blue-light to-purple-dark opacity-50" />
          <div className="absolute inset-[34px] rounded-full bg-gradient-to-br from-teal-blue/25 via-blue-light/25 to-purple-dark/25 blur-2xl" />
          <div className="absolute inset-[30px] grid place-items-center text-xs font-semibold uppercase tracking-[0.3em] text-white/80">
            Align
          </div>
        </motion.div>

        <div className="space-y-4">
          <motion.p
            className="text-xs font-semibold uppercase tracking-[0.35em] text-white/60"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4 }}
          >
            Our Story
          </motion.p>
          <motion.h1
            className="text-3xl font-bold leading-tight sm:text-4xl lg:text-[46px]"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            From Vision to Reality: The Inoventra Way
          </motion.h1>
        </div>

        <motion.div
          className="max-w-3xl space-y-6 text-base text-white/70 sm:text-lg"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h2 className="text-xl font-semibold text-white sm:text-2xl">
            Why We Exist
          </h2>
          <p>
            Every great business starts with an idea. But execution? That&apos;s
            where most dreams fall apart. At Inoventra, we&apos;ve seen too many
            entrepreneurs struggle—not because they lacked talent, but because
            they didn&apos;t have the right systems, tools, or strategy to grow.
            They had the vision, the drive, the passion; but without the right
            foundation, their ideas stayed ideas. We built Inoventra to change
            that. Our mission is simple: help businesses launch, build, sell,
            and scale. Whether you&apos;re just starting out or ready to take
            things to the next level, we provide the automation, strategy, and
            digital solutions to turn your vision into reality.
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
              We take businesses from zero to one. Whether you&apos;re an
              entrepreneur with an idea or a company looking to scale, we
              provide the strategy, software, sales, and systems needed to bring
              your vision to life. We don&apos;t just offer services—we partner
              with you to build, sell, and scale sustainably.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="text-xl font-semibold text-white">Our Vision</h3>
            <p className="text-sm text-white/70 sm:text-base">
              To be the go-to digital growth partner for businesses, empowering
              entrepreneurs with technology, automation, and scalable strategies
              that drive long-term success. We envision a world where businesses
              don&apos;t just survive in the digital age—they thrive.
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
          <h3 className="text-xl font-semibold text-white">Our Core Beliefs</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {coreBeliefs.map((belief) => (
              <div
                key={belief}
                className="relative overflow-hidden rounded-[18px] border border-white/10 bg-[#120d1f]/80 px-5 py-4 text-sm text-white/75 shadow-[0_18px_60px_-40px_rgba(0,0,0,0.8)]"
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
              Unlike agencies that focus on just one piece of the
              puzzle—branding, software, or marketing—we connect the dots
              between technology, sales, and growth. We take businesses from
              idea to execution with a clear, data-driven approach that actually
              works.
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
            className="relative inline-flex w-fit items-center gap-2 rounded-full border border-transparent bg-dark/40 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-white/90 cursor-pointer"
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
