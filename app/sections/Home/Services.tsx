"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const Services = () => {
  const services = [
    {
      title: "Engineering",
      excerpt: "Building Reliable, Scalable & Modern Digital Products",
      description:
        "Our Engineering unit is dedicated to helping businesses transform ideas into powerful, real-world digital solutions. We design and develop products that are secure, user-friendly, and built for scale.",
      icon: "☁️",
      gradient: "from-teal-blue via-blue-light to-purple-dark",
      slug: "engineering",
    },
    {
      title: "Consultancy",
      exceprt: "Driving Digital Transformation With Data & Technology",
      description:
        "Our Consultancy services help organisations unlock growth by making smarter, technologydriven decisions. We combine strategy, data, and innovation to position your business for longterm success.",
      icon: "🤖",
      gradient: "from-purple-dark via-blue-light to-teal-blue",
      slug: "consultancy",
    },
    {
      title: "TRAINING & ADVISORY",
      description:
        "Our training programmes are designed with a deep understanding that every organisation has unique learning needs. That’s why we take a fully customised approach, tailoring each course to suit the specific audience, industry, and skill level involved.",
      icon: "💻",
      gradient: "from-blue-light via-teal-blue to-purple-dark",
      slug: "training",
    },
    // {
    //   title: "Product Development",
    //   description:
    //     "From ideation to launch, we help you build innovative products that solve real-world problems.",
    //   icon: "🚀",
    //   gradient: "from-teal-blue via-purple-dark to-blue-light",
    // },
    // {
    //   title: "Cloud Solutions",
    //   description:
    //     "Scalable cloud infrastructure and migration services to modernize your business operations.",
    //   icon: "☁️",
    //   gradient: "from-purple-dark via-teal-blue to-blue-light",
    // },
    // {
    //   title: "DevOps & CI/CD",
    //   description:
    //     "Accelerate development cycles with automated pipelines and modern DevOps practices.",
    //   icon: "⚙️",
    //   gradient: "from-blue-light via-purple-dark to-teal-blue",
    // },
  ];

  return (
    <section
      id="services"
      className="relative bg-dark py-20 px-8 lg:px-16 overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute left-0 top-1/4 w-64 h-64 bg-teal-blue rounded-full blur-3xl" />
        <div className="absolute right-0 bottom-1/4 w-64 h-64 bg-purple-dark rounded-full blur-3xl" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: { opacity: 0, y: 20 },
            show: {
              opacity: 1,
              y: 0,
              transition: { staggerChildren: 0.1 },
            },
          }}
        >
          <motion.div
            className="text-sm font-medium text-white/60 uppercase tracking-wider mb-4"
            variants={{
              hidden: { opacity: 0, y: 10 },
              show: { opacity: 1, y: 0 },
            }}
          >
            OUR SERVICES
          </motion.div>
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0 },
            }}
          >
            <span className="bg-gradient-to-r from-teal-blue via-blue-light to-purple-vibrant bg-clip-text text-transparent">
              Intelligent Solutions
            </span>
            <br />
            <span className="text-white">for Your Business</span>
          </motion.h2>
          <motion.p
            className="text-lg text-white/70 max-w-2xl mx-auto"
            variants={{
              hidden: { opacity: 0, y: 10 },
              show: { opacity: 1, y: 0 },
            }}
          >
            Building the Future of African and UK Businesses through Intelligent
            Technology. We partner with organisations to create modern digital
            products, unlock data-driven insights, and develop the technical
            capabilities needed in today’s fast-changing digital economy.
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.15 },
            },
          }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="group relative"
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: { opacity: 1, y: 0 },
              }}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              {/* Card */}
              <Link
                href={`/services/${service.slug}`}
                className="relative h-full block bg-navy-200/30 backdrop-blur-sm border border-white/10 rounded-2xl p-8 overflow-hidden transition-all duration-300 hover:border-white/20 hover:bg-navy-200/40"
              >
                {/* Gradient overlay on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                />

                {/* Icon */}
                <motion.div
                  className="relative z-10 text-5xl mb-6 inline-block"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  {service.icon}
                </motion.div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-2xl capitalize font-bold text-white mb-4 group-hover:text-blue-light transition-colors">
                    {service.title?.toLowerCase()}
                  </h3>
                  <p className="text-white/70 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Gradient border effect */}
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${service.gradient} opacity-0 group-hover:opacity-20 blur-xl -z-10 transition-opacity duration-300`}
                />

                {/* Arrow indicator */}
                <motion.div
                  className="  text-white/50 text-xs duration-300 transition-colors font-bold group-hover:text-white mt-4 ml-auto w-fit"
                  initial={{ x: 0 }}
                  whileHover={{ x: 4 }}
                >
                  Explore{" "}
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <motion.button
            onClick={() => {
              const servicesSection = document.getElementById("services");
              if (servicesSection) {
                const headerHeight = window.innerWidth >= 1024 ? 120 : 100;
                const elementTop = servicesSection.offsetTop - headerHeight;
                window.scrollTo({
                  top: elementTop,
                  behavior: "smooth",
                });
              }
            }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-vibrant to-teal-blue rounded-full text-white font-semibold text-lg hover:shadow-lg hover:shadow-teal-blue/50 transition-all duration-300 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Explore All Services
            <motion.svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              animate={{ x: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <path
                d="M5 12H19M19 12L12 5M19 12L12 19"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.svg>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
