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
      <path
        d="M2 12 C140 30 340 -6 478 12"
        stroke="url(#g)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient
          id="g"
          x1="0"
          y1="0"
          x2="480"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#1c7e9a" />
          <stop offset="0.5" stopColor="#74d7f5" />
          <stop offset="1" stopColor="#240d42" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export default UnderlineIcon;
