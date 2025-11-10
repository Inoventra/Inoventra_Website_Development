"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import EmailAtIcon from "@/app/components/icons/EmailAtIcon";
import { EMAIL_ADDRESS } from "@/app/utils/constants";
import Modal from "@/app/components/shared/Modal";
import WpBooking from "@/app/components/shared/WpBooking";

const GetInTouch = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id.replace("contact-", "")]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const { name, email, message } = formData;

    // Create mailto link with form data
    const subject = encodeURIComponent("Contact Form Submission");
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    const mailtoLink = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${body}`;

    // Open mailto link
    window.location.href = mailtoLink;
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-dark py-24 px-6 sm:px-10 lg:px-16"
    >
      {/* <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-120px] h-96 w-96 -translate-x-1/2 rounded-full bg-gradient-to-br from-teal-blue/40 via-blue-light/40 to-purple-dark/40 blur-[160px]" />
        <div className="absolute left-[12%] bottom-[-120px] h-48 w-48 rounded-full bg-purple-dark/30 blur-3xl" />
        <div className="absolute right-[10%] bottom-[-100px] h-60 w-60 rounded-full bg-teal-blue/30 blur-[120px]" />
      </div> */}

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center gap-16">
        {/* Orb illustration */}
        <motion.div
          className="relative h-44 w-44"
          initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true, amount: 0.3 }}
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
            Let&apos;s Build Something Amazing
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
          <span className="pointer-events-none absolute left-1/2 top-6 hidden h-[calc(100%-3rem)] w-px -translate-x-1/2 bg-gradient-to-b from-purple-vibrant bg-blue-light sm:block" />

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-around">
            <div className="flex flex-1 flex-col items-center gap-2 text-center">
              <span className="text-2xl">
                <EmailAtIcon />
              </span>
              <p className="text-sm font-semibold text-white/80">Email Us</p>
              <p className="text-sm text-white/60">{EMAIL_ADDRESS}</p>
            </div>

            <div className="flex flex-1 flex-col items-center gap-2 text-center">
              <span className="text-2xl">📅</span>
              <motion.button
                onClick={() => setIsBookingOpen(true)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                animate={{ scale: [1, 1.05, 1] }}
                transition={{
                  scale: {
                    duration: 1.6,
                    repeat: Infinity,
                    repeatType: "loop",
                    ease: "easeInOut",
                  },
                  opacity: { delay: 0.35, duration: 0.5 },
                  y: { delay: 0.35, duration: 0.5 },
                }}
                viewport={{ once: true, amount: 0.4 }}
                className="group relative mt-4 inline-flex w-fit items-center gap-3 rounded-full border border-transparent bg-dark/40 px-7 py-3 text-sm font-semibold  text-white/90 cursor-pointer"
              >
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-teal-blue via-blue-light to-purple-dark opacity-80 blur" />
                <span className="absolute inset-[1px] rounded-full bg-dark" />
                <span className="relative">Book a Meeting</span>
              </motion.button>
              <p className="text-sm text-white/60">Schedule a 30-min call</p>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          onSubmit={handleSubmit}
          className="w-full rounded-[32px] border border-white/10 bg-[#0d0919]/70 p-6 sm:p-8 shadow-[0_30px_100px_-60px_rgba(0,0,0,0.85)]"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="contact-name"
                className="text-xs font-semibold text-white/60"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="rounded-2xl border border-white/10 bg-[#141026] px-4 py-3 text-sm text-white/90 outline-none transition focus:border-blue-light/60 focus:shadow-[0_0_0_2px_rgba(116,215,245,0.25)]"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label
                htmlFor="contact-email"
                className="text-xs font-semibold text-white/60"
              >
                Your Email
              </label>
              <input
                id="contact-email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="rounded-2xl border border-white/10 bg-[#141026] px-4 py-3 text-sm text-white/90 outline-none transition focus:border-blue-light/60 focus:shadow-[0_0_0_2px_rgba(116,215,245,0.25)]"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-2">
            <label
              htmlFor="contact-message"
              className="text-xs font-semibold text-white/60"
            >
              Your Message
            </label>
            <textarea
              id="contact-message"
              rows={5}
              placeholder="Share your project goals..."
              value={formData.message}
              onChange={handleInputChange}
              required
              className="rounded-2xl border border-white/10 bg-[#141026] px-4 py-3 text-sm text-white/90 outline-none transition focus:border-purple-dark/60 focus:shadow-[0_0_0_2px_rgba(93,45,155,0.25)]"
            />
          </div>

          <div className="mt-6">
            <button
              type="submit"
              className="inline-flex w-full cursor-pointer items-center justify-center rounded-2xl bg-gradient-to-r from-purple-vibrant to-purple-dark px-6 py-3 text-sm font-bold uppercase text-white transition-transform hover:scale-[1.01]"
            >
              Send Message
            </button>
          </div>
        </motion.form>
      </div>
      <Modal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)}>
        <div className=" w-[85vw] lg:w-[70vw] h-[85vh]">
          <WpBooking />
        </div>
      </Modal>
    </section>
  );
};

export default GetInTouch;
