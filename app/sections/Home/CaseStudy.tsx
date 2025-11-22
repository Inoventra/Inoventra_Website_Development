"use client";

import React from "react";
import { motion } from "framer-motion";

const stories = [
  {
    label: "Meet James Williams",
    icon: "👤",
    title: "Turning Chaos Into Clarity",
    quote:
      "Running a 30-year-old family business, Sarah watched her market share decline as competitors went digital.",
    description:
      "James, an NHS operations manager, struggled with slow manual reporting and inconsistent data that delayed decision-making. We automated his reporting process with a cloud-based dashboard, giving him real-time insights and cutting reporting time from days to minutes.",
    gradient: "from-teal-blue via-blue-light to-purple-dark",
  },
  {
    label: "Meet ALEXANDRA CLARK",
    icon: "🚀",
    title: "E-Commerce Lift-Off",
    quote:
      "A brilliant idea but no tech background. Mike had savings and passion, but struggled to turn his vision into reality.",
    description:
      "Alexandra’s online fashion store kept crashing during peak sales, causing lost revenue and frustrated customers. We rebuilt her store for speed and stability, optimised mobile performance, and integrated analytics, tripling her online sales in three months.",
    gradient: "from-purple-dark via-blue-light to-teal-blue",
  },
  {
    label: "MEET CHUKWUEMEKA OBI",
    icon: "🌐",
    title: "Scaling a Growing Logistics Operation",
    quote:
      "A promising product but infrastructure that couldn't scale. They were losing customers due to performance issues.",
    description:
      "Chukwuemeka was expanding his delivery business across multiple cities, but lacked tracking, routing, and operational visibility. We built a centralised logistics system with real-time rider tracking, automated routing, and performance dashboards, enabling him to handle thousands of deliveries smoothly.",
    gradient: "from-blue-light via-purple-dark to-teal-blue",
  },
  {
    label: "MEET AMARA OKAFOR",
    icon: "📈",
    title: "Farming With Precision",
    quote:
      "Stuck at the same revenue for 3 years, Lisa's tech company had plateaued despite a great product.",
    description:
      "Amara managed a large farm but relied on guesswork to plan production, leading to waste and unpredictable yields. We deployed IoT sensors, introduced predictive analytics, and digitised her inventory, helping her boost yield and cut waste significantly.",
    gradient: "from-teal-blue via-purple-dark to-blue-light",
  },
];

const CaseStudy = () => {
  return (
    <section
      id="case-studies"
      className="relative overflow-hidden bg-dark py-24 px-6 sm:px-10 lg:px-16"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-120px] top-[-100px] h-56 w-56 rounded-full bg-purple-dark/40 blur-3xl" />
        <div className="absolute right-[-140px] top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-teal-blue/25 blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-16">
        <div className="text-center text-white">
          <motion.p
            className="text-xs font-semibold uppercase tracking-[0.4em] text-white/60"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4 }}
          >
            Real Stories
          </motion.p>
          <motion.h2
            className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-[48px]"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Meet the People We&apos;ve Helped
          </motion.h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {stories.map((story, index) => (
            <motion.article
              key={story.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="relative overflow-hidden rounded-[28px] border border-white/8 bg-[#0f0c1a]/90 p-8 text-left shadow-[0_30px_100px_-60px_rgba(0,0,0,0.9)]"
            >
              <div
                className={`pointer-events-none absolute inset-[-1px] rounded-[28px] bg-gradient-to-r ${story.gradient} opacity-40`}
              />
              <div className="absolute inset-[1px] rounded-[26px] bg-[#090712]/95" />

              <div className="relative z-10 flex flex-col gap-6 text-white">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/50">
                  <span>[ {story.label} ]</span>
                  <span className="text-base text-white/60">{story.icon}</span>
                </div>

                <div className="space-y-4">
                  <h3 className="text-2xl font-semibold text-white sm:text-[26px]">
                    {story.title}
                  </h3>
                  {/* <blockquote className="text-sm italic text-white/70">
                    “{story.quote}”
                  </blockquote> */}
                  <p className="text-sm text-white/60 sm:text-[15px]">
                    {story.description}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudy;
