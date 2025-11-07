"use client";

import React from "react";

const ValuesMarquee = () => {
  const values = [
    "Empowerment",
    "Quality First",
    "User-Centric",
    "Accountability",
    "Innovation",
    "Long-Term Vision",
    "Operational Efficiency",
    "Nimbleness",
  ];

  // Duplicate the array multiple times for seamless infinite scroll
  const duplicatedValues = [...values, ...values, ...values];

  return (
    <section className="relative overflow-hidden bg-dark py-12 md:py-16">
      {/* Gradient overlays for fade effect */}
      <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-dark to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-dark to-transparent" />

      {/* First Marquee - Moving Left to Right */}
      <div className="mb-6 flex overflow-hidden">
        <div className="flex animate-marquee-left gap-8 whitespace-nowrap">
          {duplicatedValues.map((value, index) => (
            <div key={`marquee-1-${index}`} className="flex items-center gap-8">
              <span className="text-2xl font-bold uppercase tracking-wider text-white/90 md:text-3xl lg:text-4xl">
                {value}
              </span>
              <div className="h-8 w-8 rounded-full bg-gradient-to-r from-teal-blue via-blue-light to-purple-dark opacity-60" />
            </div>
          ))}
        </div>
        <div
          className="flex animate-marquee-left gap-8 whitespace-nowrap"
          aria-hidden="true"
        >
          {duplicatedValues.map((value, index) => (
            <div
              key={`marquee-1-duplicate-${index}`}
              className="flex items-center gap-8"
            >
              <span className="text-2xl font-bold uppercase tracking-wider text-white/90 md:text-3xl lg:text-4xl">
                {value}
              </span>
              <div className="h-8 w-8 rounded-full bg-gradient-to-r from-teal-blue via-blue-light to-purple-dark opacity-60" />
            </div>
          ))}
        </div>
      </div>

      {/* Second Marquee - Moving Right to Left */}
      <div className="flex overflow-hidden">
        <div className="flex animate-marquee-right gap-8 whitespace-nowrap">
          {duplicatedValues.map((value, index) => (
            <div key={`marquee-2-${index}`} className="flex items-center gap-8">
              <div className="h-8 w-8 rounded-full bg-gradient-to-l from-purple-dark via-blue-light to-teal-blue opacity-60" />
              <span className="bg-gradient-to-r from-teal-blue via-blue-light to-purple-dark bg-clip-text text-2xl font-bold uppercase tracking-wider text-transparent md:text-3xl lg:text-4xl">
                {value}
              </span>
            </div>
          ))}
        </div>
        <div
          className="flex animate-marquee-right gap-8 whitespace-nowrap"
          aria-hidden="true"
        >
          {duplicatedValues.map((value, index) => (
            <div
              key={`marquee-2-duplicate-${index}`}
              className="flex items-center gap-8"
            >
              <div className="h-8 w-8 rounded-full bg-gradient-to-l from-purple-dark via-blue-light to-teal-blue opacity-60" />
              <span className="bg-gradient-to-r from-teal-blue via-blue-light to-purple-dark bg-clip-text text-2xl font-bold uppercase tracking-wider text-transparent md:text-3xl lg:text-4xl">
                {value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValuesMarquee;
