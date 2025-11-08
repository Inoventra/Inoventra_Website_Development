"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const approachItems = [
  {
    title: "End-to-End Excellence",
    description:
      "From ideation to market success, we handle every aspect of your digital journey.",
  },
  {
    title: "Proven Methodology",
    description:
      "Our systematic approach ensures consistent results and measurable outcomes.",
  },
  {
    title: "Technology Mastery",
    description:
      "Expert implementation of cutting-edge tools and technologies.",
  },
  {
    title: "Growth Focus",
    description:
      "Strategic solutions designed to scale and adapt as your business evolves.",
  },
];

const impactTabs = [
  { id: "reach", label: "Reach" },
  { id: "growth", label: "Growth" },
  { id: "trust", label: "Trust", active: true },
  { id: "scale", label: "Scale" },
];

const WhyPartner = () => {
  return (
    <section
      id="why-partner"
      className="relative overflow-hidden bg-dark py-24 px-6 sm:px-10 lg:px-16"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-[-80px] left-[-120px] h-64 w-64 rounded-full bg-purple-dark/40 blur-3xl" />
        <div className="absolute bottom-[-120px] right-[-100px] h-72 w-72 rounded-full bg-teal-blue/25 blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-16">
        <div className="text-center text-white">
          <motion.p
            className="text-sm font-semibold uppercase tracking-[0.28em] text-white/60"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4 }}
          >
            Why Partner With Us
          </motion.p>
          <motion.h2
            className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[44px]"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Your success is built on our proven expertise
          </motion.h2>
          <motion.p
            className="mt-3 text-base text-white/65 sm:text-lg"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.18 }}
          >
            We combine strategic thinking with technical excellence to deliver
            transformative results.
          </motion.p>
        </div>

        {/* Top Row */}
        <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr]">
          <motion.div
            className="relative overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-[#1b1729] via-[#151026] to-[#0d0a17] shadow-[0_40px_120px_-60px_rgba(0,0,0,0.8)]"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
          >
            <Image
              src="/images/WhatsApp Image 2025-09-08 at 14.13.06.jpeg"
              alt="Business partnership"
              width={960}
              height={720}
              className="h-full w-full object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#05040c]/20 via-transparent to-[#06040d]/30" />
          </motion.div>

          <motion.div
            className="flex h-full flex-col justify-between gap-8 rounded-[28px] border border-white/10 bg-[#121020]/70 p-10 text-white shadow-[0_30px_100px_-60px_rgba(0,0,0,0.85)]"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div>
              <h3 className="text-2xl font-semibold">Our Approach</h3>
              <p className="mt-2 text-sm text-white/65 sm:text-base">
                We combine strategic thinking with technical excellence to
                deliver transformative results.
              </p>
            </div>

            <ul className="space-y-5">
              {approachItems.map((item, index) => (
                <li key={item.title} className="flex gap-4">
                  <motion.span
                    className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-teal-blue via-blue-light to-purple-dark text-sm text-white"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 0.3, delay: index * 0.06 }}
                  >
                    ✓
                  </motion.span>
                  <div className="space-y-1 text-left">
                    <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
                      {item.title}
                    </p>
                    <p className="text-sm text-white/60 sm:text-[15px]">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Row */}
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <motion.div
            className="relative overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-[#1b1729] via-[#151026] to-[#0d0a17] shadow-[0_30px_100px_-60px_rgba(0,0,0,0.8)]"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
          >
            <Image
              src="/images/WhatsApp Image 2025-09-08 at 14.13.01.jpeg"
              alt="Strategic Excellence"
              width={960}
              height={720}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080613]/70 via-[#0c0918]/20 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 space-y-2 text-left text-white">
              <h4 className="text-xl font-semibold">Strategic Excellence</h4>
              <p className="text-sm text-white/70">
                Turning complex challenges into streamlined solutions that drive
                growth.
              </p>
            </div>
          </motion.div>

          <motion.div
            className="flex h-full flex-col rounded-[28px] border border-white/10 bg-[#121020]/70 p-10 text-white shadow-[0_30px_100px_-60px_rgba(0,0,0,0.85)]"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div>
              <h3 className="text-2xl font-semibold">Our Impact</h3>
              <p className="mt-2 text-sm text-white/65 sm:text-base">
                Delivering measurable results through innovative solutions.
              </p>
            </div>

            <div className="mt-8 flex gap-3">
              {impactTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 text-sm font-semibold transition-colors ${
                    tab.active
                      ? "bg-gradient-to-br from-teal-blue via-blue-light to-purple-dark text-white"
                      : "bg-white/5 text-white/50 hover:text-white"
                  }`}
                >
                  {tab.label.slice(0, 1)}
                </button>
              ))}
            </div>

            <div className="mt-8 flex flex-1 items-center justify-center rounded-[24px] border border-white/10 bg-gradient-to-br from-[#1c132a] via-[#120d22] to-[#080610] p-6">
              <div className="relative flex w-full max-w-[260px] flex-col items-center gap-4 text-center">
                <div className="relative h-28 w-full overflow-hidden rounded-2xl border border-white/15">
                  <Image
                    src="/images/IMG_4540.PNG"
                    alt="Happy clients"
                    fill
                    className="object-cover"
                    sizes="240px"
                  />
                </div>
                <div className="space-y-1 text-white">
                  <p className="text-sm font-semibold uppercase tracking-[0.16em]">
                    Client Confidence
                  </p>
                  <p className="text-xs text-white/60">
                    98% of partners report improved trust and collaboration
                    after 3 months.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyPartner;
