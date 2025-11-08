"use client";

import React from "react";

const UnderlineIcon = () => {
  return (
    <svg
      className="pointer-events-none absolute -bottom-4 left-1/2 -translate-x-1/2"
      width="480"
      height="24"
      viewBox="0 0 480 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient
          id="g"
          x1="0"
          y1="0"
          x2="480"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#1c7e9a">
            <animate
              attributeName="stop-color"
              values="#1c7e9a;#74d7f5;#5d2d9b;#1c7e9a"
              dur="3s"
              repeatCount="indefinite"
            />
          </stop>
          <stop offset="50%" stopColor="#74d7f5">
            <animate
              attributeName="stop-color"
              values="#74d7f5;#5d2d9b;#1c7e9a;#74d7f5"
              dur="3s"
              repeatCount="indefinite"
            />
          </stop>
          <stop offset="100%" stopColor="#5d2d9b">
            <animate
              attributeName="stop-color"
              values="#5d2d9b;#1c7e9a;#74d7f5;#5d2d9b"
              dur="3s"
              repeatCount="indefinite"
            />
          </stop>
        </linearGradient>
        <filter id="underlineGlow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path
        d="M2 12 C140 30 340 -6 478 12"
        stroke="url(#g)"
        strokeWidth="4"
        strokeLinecap="round"
        filter="url(#underlineGlow)"
      >
        {/* Drawing animation */}
        <animate
          attributeName="stroke-dasharray"
          values="0,500;480,0"
          dur="1.5s"
          fill="freeze"
        />
        {/* Pulsing glow */}
        <animate
          attributeName="opacity"
          values="0.8;1;0.8"
          dur="2s"
          repeatCount="indefinite"
        />
        {/* Subtle width animation */}
        <animate
          attributeName="stroke-width"
          values="4;5;4"
          dur="2.5s"
          repeatCount="indefinite"
        />
      </path>
    </svg>
  );
};

export default UnderlineIcon;
