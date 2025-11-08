import React from "react";

const GalaxyIcon = () => {
  return (
    <svg
      width="520"
      height="420"
      viewBox="0 0 520 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="opacity-90"
    >
      <defs>
        <radialGradient id="node" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.15" />
        </radialGradient>
        <linearGradient id="arc" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#74d7f5" />
          <stop offset="50%" stopColor="#240d42" />
          <stop offset="100%" stopColor="#1c7e9a" />
        </linearGradient>
      </defs>
      <circle cx="260" cy="220" r="150" stroke="#240d42" strokeOpacity="0.5" />
      <circle cx="260" cy="220" r="110" stroke="#1c7e9a" strokeOpacity="0.35" />
      <circle cx="260" cy="220" r="70" stroke="#74d7f5" strokeOpacity="0.2" />
      <path
        d="M160 220 C200 120 320 120 360 220"
        stroke="url(#arc)"
        strokeWidth="6"
        fill="none"
      />
      <circle cx="260" cy="220" r="22" fill="url(#node)" stroke="#0518e621" />
      <g fill="url(#node)" stroke="#ffffff22">
        <circle cx="200" cy="290" r="16" />
        <circle cx="320" cy="290" r="16" />
        <circle cx="190" cy="170" r="12" />
        <circle cx="330" cy="160" r="12" />
        <circle cx="260" cy="120" r="10" />
      </g>
    </svg>
  );
};

export default GalaxyIcon;
