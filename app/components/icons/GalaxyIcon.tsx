"use client";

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
          <stop offset="0%" stopColor="#74d7f5">
            <animate
              attributeName="stop-color"
              values="#74d7f5;#5d2d9b;#1c7e9a;#74d7f5"
              dur="4s"
              repeatCount="indefinite"
            />
          </stop>
          <stop offset="50%" stopColor="#5d2d9b">
            <animate
              attributeName="stop-color"
              values="#5d2d9b;#1c7e9a;#74d7f5;#5d2d9b"
              dur="4s"
              repeatCount="indefinite"
            />
          </stop>
          <stop offset="100%" stopColor="#1c7e9a">
            <animate
              attributeName="stop-color"
              values="#1c7e9a;#74d7f5;#5d2d9b;#1c7e9a"
              dur="4s"
              repeatCount="indefinite"
            />
          </stop>
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Outer ring - slow rotation */}
      <g style={{ transformOrigin: "260 220" }}>
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 260 220"
          to="360 260 220"
          dur="20s"
          repeatCount="indefinite"
        />
        <circle cx="260" cy="220" r="150" stroke="#5d2d9b" strokeOpacity="0.5">
          <animate
            attributeName="stroke-opacity"
            values="0.5;0.8;0.5"
            dur="3s"
            repeatCount="indefinite"
          />
        </circle>
      </g>

      {/* Middle ring - counter rotation */}
      <g style={{ transformOrigin: "260 220" }}>
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="360 260 220"
          to="0 260 220"
          dur="15s"
          repeatCount="indefinite"
        />
        <circle cx="260" cy="220" r="110" stroke="#1c7e9a" strokeOpacity="0.35">
          <animate
            attributeName="stroke-opacity"
            values="0.35;0.6;0.35"
            dur="2.5s"
            repeatCount="indefinite"
          />
        </circle>
      </g>

      {/* Inner ring - fast rotation */}
      <g style={{ transformOrigin: "260 220" }}>
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 260 220"
          to="360 260 220"
          dur="10s"
          repeatCount="indefinite"
        />
        <circle cx="260" cy="220" r="70" stroke="#74d7f5" strokeOpacity="0.2">
          <animate
            attributeName="stroke-opacity"
            values="0.2;0.5;0.2"
            dur="2s"
            repeatCount="indefinite"
          />
        </circle>
      </g>

      {/* Animated arc path */}
      <path
        d="M160 220 C200 120 320 120 360 220"
        stroke="url(#arc)"
        strokeWidth="6"
        fill="none"
        filter="url(#glow)"
      >
        <animate
          attributeName="stroke-dasharray"
          values="0,500;250,250;500,0"
          dur="3s"
          repeatCount="indefinite"
        />
        <animate
          attributeName="opacity"
          values="0.8;1;0.8"
          dur="2s"
          repeatCount="indefinite"
        />
      </path>

      {/* Central node - pulsing */}
      <circle
        cx="260"
        cy="220"
        r="22"
        fill="url(#node)"
        stroke="#0518e621"
        filter="url(#glow)"
      >
        <animate
          attributeName="r"
          values="22;28;22"
          dur="2s"
          repeatCount="indefinite"
        />
        <animate
          attributeName="opacity"
          values="0.9;1;0.9"
          dur="1.5s"
          repeatCount="indefinite"
        />
      </circle>

      {/* Orbiting nodes */}
      <g fill="url(#node)" stroke="#ffffff22">
        <g style={{ transformOrigin: "260 220" }}>
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 260 220"
            to="360 260 220"
            dur="25s"
            repeatCount="indefinite"
          />
          <circle cx="200" cy="290" r="16">
            <animate
              attributeName="r"
              values="16;20;16"
              dur="2.5s"
              repeatCount="indefinite"
            />
          </circle>
        </g>

        <g style={{ transformOrigin: "260 220" }}>
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="120 260 220"
            to="480 260 220"
            dur="20s"
            repeatCount="indefinite"
          />
          <circle cx="320" cy="290" r="16">
            <animate
              attributeName="r"
              values="16;20;16"
              dur="3s"
              repeatCount="indefinite"
            />
          </circle>
        </g>

        <g style={{ transformOrigin: "260 220" }}>
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="240 260 220"
            to="600 260 220"
            dur="18s"
            repeatCount="indefinite"
          />
          <circle cx="190" cy="170" r="12">
            <animate
              attributeName="r"
              values="12;16;12"
              dur="2s"
              repeatCount="indefinite"
            />
          </circle>
        </g>

        <g style={{ transformOrigin: "260 220" }}>
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="300 260 220"
            to="660 260 220"
            dur="22s"
            repeatCount="indefinite"
          />
          <circle cx="330" cy="160" r="12">
            <animate
              attributeName="r"
              values="12;16;12"
              dur="2.2s"
              repeatCount="indefinite"
            />
          </circle>
        </g>

        <g style={{ transformOrigin: "260 220" }}>
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 260 220"
            to="360 260 220"
            dur="30s"
            repeatCount="indefinite"
          />
          <circle cx="260" cy="120" r="10">
            <animate
              attributeName="r"
              values="10;14;10"
              dur="1.8s"
              repeatCount="indefinite"
            />
          </circle>
        </g>
      </g>
    </svg>
  );
};

export default GalaxyIcon;
