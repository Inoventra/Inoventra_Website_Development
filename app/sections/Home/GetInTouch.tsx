"use client";

import React from "react";
import { motion } from "framer-motion";

const contactOptions = [
  {
    title: "Email Us",
    description: "info@qualione.com",
    icon: "✉️",
  },
  {
    title: "Book a Meeting",
    description: "Schedule a 30-min call",
    icon: "📅",
  },
];

const GetInTouch = () => {
  return (
    <section id="contact" className="relative overflow-hidden bg-dark py-24 px-6 sm:px-10 lg:px-16">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-120px] h-96 w-96 -translate-x-1/2 rounded-full bg-gradient-to-br from-teal-blue/40 via-blue-light/40 to-purple-dark/40 blur-[160px]" />
        <div className="absolute left-[12%] bottom-[-120px] h-48 w-48 rounded-full bg-purple-dark/30 blur-3xl" />
        <div className="absolute right-[10%] bottom-[-100px] h-60 w-60 rounded-full bg-teal-blue/30 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center gap-16">
        {/* Orb illustration */}
        <motion.div
          className="relative h-44 w-44"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div className="absolute inset-0 rounded-full border border-white/10 bg-gradient-to-br from-[#241a3f] via-[#171029] to-[#0c0718] shadow-[0_30px_120px_-60px_rgba(0,0,0,0.8)]" />
          <div className="absolute inset-[18px] rounded-full border border-white/5" />
          <div className="absolute inset-0 animate-[spin_18s_linear_infinite] rounded-full border border-white/20" />
          <div className="absolute inset-[6px] animate-[spin_24s_linear_infinite_reverse] rounded-full border border-white/10" />
          <div className="absolute inset-[12px] rounded-full bg-gradient-to-r from-teal-blue via-blue-light to-purple-dark opacity-60" />
          <div className="absolute inset-[32px] rounded-full bg-gradient-to-br from-teal-blue/20 via-blue-light/20 to-purple-dark/20 blur-xl" />
          <div className="absolute inset-[28px] grid place-items-center text-sm font-semibold uppercase tracking-[0.3em] text-white/80">
            Align
          </div>
          <div className="absolute left-[-18px] top-6 h-2 w-2 rounded-full bg-purple-dark/80 shadow-[0_0_12px_rgba(124,87,255,0.8)]" />
          <div className="absolute right-[-22px] top-12 h-3 w-3 rounded-full bg-teal-blue/80 shadow-[0_0_16px_rgba(90,195,255,0.7)]" />
          <div className="absolute right-16 bottom-[-12px] h-2.5 w-2.5 rounded-full bg-blue-light/80 shadow-[0_0_14px_rgba(140,220,255,0.7)]" />
        </motion.div>

        {/* Heading */}
        <div className="text-center text-white">
          <motion.p
            className="text-xs font-semibold uppercase tracking-[0.35em] text-white/60"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4 }}
          >
            Get In Touch
          </motion.p>
          <motion.h2
            className="mt-5 text-3xl font-bold leading-tight sm:text-4xl lg:text-[46px]"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Let's Build Something Amazing
          </motion.h2>
        </div>

        {/* Contact Options */}
        <motion.div
          className="relative w-full rounded-[32px] border border-white/10 bg-[#0f0a1a]/60 p-6 text-white shadow-[0_30px_100px_-60px_rgba(0,0,0,0.8)]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <span className="pointer-events-none absolute left-1/2 top-6 hidden h-[calc(100%-3rem)] w-px -translate-x-1/2 bg-gradient-to-b from-teal-blue via-blue-light to-purple-dark sm:block" />

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-around">
            {contactOptions.map((option) => (
              <div key={option.title} className="flex flex-1 flex-col items-center gap-2 text-center">
                <span className="text-2xl">{option.icon}</span>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/80">
                  {option.title}
                </p>
                <p className="text-sm text-white/60">{option.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          className="w-full rounded-[32px] border border-white/10 bg-[#0d0919]/70 p-6 sm:p-8 shadow-[0_30px_100px_-60px_rgba(0,0,0,0.85)]"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="contact-name" className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                placeholder="Enter your name"
                className="rounded-2xl border border-white/10 bg-[#141026] px-4 py-3 text-sm text-white/90 outline-none transition focus:border-blue-light/60 focus:shadow-[0_0_0_2px_rgba(116,215,245,0.25)]"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="contact-email" className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
                Your Email
              </label>
              <input
                id="contact-email"
                type="email"
                placeholder="Enter your email"
                className="rounded-2xl border border-white/10 bg-[#141026] px-4 py-3 text-sm text-white/90 outline-none transition focus:border-blue-light/60 focus:shadow-[0_0_0_2px_rgba(116,215,245,0.25)]"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-2">
            <label htmlFor="contact-message" className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
              Your Message
            </label>
            <textarea
              id="contact-message"
              rows={5}
              placeholder="Share your project goals..."
              className="rounded-2xl border border-white/10 bg-[#141026] px-4 py-3 text-sm text-white/90 outline-none transition focus:border-purple-dark/60 focus:shadow-[0_0_0_2px_rgba(93,45,155,0.25)]"
            />
          </div>

          <div className="mt-6">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-teal-blue via-blue-light to-purple-dark px-6 py-3 text-sm font-semibold uppercase tracking-[0.22em] text-white transition-transform hover:scale-[1.01]"
            >
              Send Message
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
};

export default GetInTouch;
