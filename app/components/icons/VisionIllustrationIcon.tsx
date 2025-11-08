"use client";

import React from "react";

const VisionIllustrationIcon = () => {
  return (
    <svg
      className="pointer-events-none h-[420px] w-full"
      viewBox="0 0 800 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <style>{`
        @keyframes drawPath1 {
          0% {
            stroke-dashoffset: 1000;
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          100% {
            stroke-dashoffset: 0;
          }
        }
        
        @keyframes drawPath2 {
          0% {
            stroke-dashoffset: 1000;
            opacity: 0;
          }
          15% {
            opacity: 1;
          }
          100% {
            stroke-dashoffset: 0;
          }
        }
        
        @keyframes pulseGlow {
          0%, 100% {
            filter: drop-shadow(0 0 20px rgba(245, 142, 242, 0.4)) drop-shadow(0 0 40px rgba(109, 146, 255, 0.3));
          }
          50% {
            filter: drop-shadow(0 0 30px rgba(245, 142, 242, 0.6)) drop-shadow(0 0 60px rgba(109, 146, 255, 0.5));
          }
        }
        
        .path1 {
          stroke-dasharray: 1000;
          stroke-dashoffset: 1000;
          animation: drawPath1 2.5s ease-out forwards, pulseGlow 3s ease-in-out infinite 2.5s;
        }
        
        .path2 {
          stroke-dasharray: 1000;
          stroke-dashoffset: 1000;
          animation: drawPath2 2.8s ease-out 0.3s forwards, pulseGlow 3s ease-in-out infinite 3.1s;
        }
        
        @media (prefers-reduced-motion: reduce) {
          .path1, .path2 {
            animation: none;
            stroke-dasharray: none;
            stroke-dashoffset: 0;
            opacity: 1;
          }
          .particle1, .particle2 {
            display: none;
          }
        }
      `}</style>
      <defs>
        <linearGradient
          id="journeyGradient1"
          x1="120"
          y1="60"
          x2="640"
          y2="360"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#f6b773">
            <animate
              attributeName="stop-color"
              values="#f6b773;#f58ef2;#6d92ff;#f6b773"
              dur="8s"
              repeatCount="indefinite"
            />
          </stop>
          <stop offset="0.5" stopColor="#f58ef2">
            <animate
              attributeName="stop-color"
              values="#f58ef2;#6d92ff;#f6b773;#f58ef2"
              dur="8s"
              repeatCount="indefinite"
            />
          </stop>
          <stop offset="1" stopColor="#6d92ff">
            <animate
              attributeName="stop-color"
              values="#6d92ff;#f6b773;#f58ef2;#6d92ff"
              dur="8s"
              repeatCount="indefinite"
            />
          </stop>
        </linearGradient>
        <linearGradient
          id="journeyGradient2"
          x1="80"
          y1="360"
          x2="680"
          y2="80"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#6bd1ff">
            <animate
              attributeName="stop-color"
              values="#6bd1ff;#ad7dfa;#f7c27d;#6bd1ff"
              dur="8s"
              repeatCount="indefinite"
            />
          </stop>
          <stop offset="0.5" stopColor="#ad7dfa">
            <animate
              attributeName="stop-color"
              values="#ad7dfa;#f7c27d;#6bd1ff;#ad7dfa"
              dur="8s"
              repeatCount="indefinite"
            />
          </stop>
          <stop offset="1" stopColor="#f7c27d">
            <animate
              attributeName="stop-color"
              values="#f7c27d;#6bd1ff;#ad7dfa;#f7c27d"
              dur="8s"
              repeatCount="indefinite"
            />
          </stop>
        </linearGradient>
        <filter id="glow" x="-200" y="-200" width="1200" height="1200">
          <feGaussianBlur stdDeviation="20" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path
        className="path1"
        d="M120 120C220 40 360 140 540 120C640 108 690 100 680 140"
        stroke="url(#journeyGradient1)"
        strokeWidth="6"
        strokeLinecap="round"
        filter="url(#glow)"
      />
      <path
        className="path2"
        d="M120 320C180 380 320 380 460 340C560 310 640 320 680 360"
        stroke="url(#journeyGradient2)"
        strokeWidth="6"
        strokeLinecap="round"
        filter="url(#glow)"
      />
      {/* Animated particles moving along paths using motion along path */}
      <g className="particle1">
        <circle r="5" fill="#f58ef2" filter="url(#glow)" opacity="0.9">
          <animateMotion
            path="M120 120C220 40 360 140 540 120C640 108 690 100 680 140"
            dur="4s"
            begin="2.5s"
            repeatCount="indefinite"
            rotate="auto"
          />
          <animate
            attributeName="r"
            values="4;7;4"
            dur="1.5s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="opacity"
            values="0;0.9;0.9;0"
            dur="4s"
            begin="2.5s"
            repeatCount="indefinite"
          />
        </circle>
        <circle r="3" fill="#ffffff" filter="url(#glow)" opacity="0.6">
          <animateMotion
            path="M120 120C220 40 360 140 540 120C640 108 690 100 680 140"
            dur="4s"
            begin="3.5s"
            repeatCount="indefinite"
            rotate="auto"
          />
          <animate
            attributeName="opacity"
            values="0;0.6;0.6;0"
            dur="4s"
            begin="3.5s"
            repeatCount="indefinite"
          />
        </circle>
      </g>
      <g className="particle2">
        <circle r="5" fill="#6bd1ff" filter="url(#glow)" opacity="0.9">
          <animateMotion
            path="M120 320C180 380 320 380 460 340C560 310 640 320 680 360"
            dur="4.5s"
            begin="3.1s"
            repeatCount="indefinite"
            rotate="auto"
          />
          <animate
            attributeName="r"
            values="4;7;4"
            dur="1.8s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="opacity"
            values="0;0.9;0.9;0"
            dur="4.5s"
            begin="3.1s"
            repeatCount="indefinite"
          />
        </circle>
        <circle r="3" fill="#ffffff" filter="url(#glow)" opacity="0.6">
          <animateMotion
            path="M120 320C180 380 320 380 460 340C560 310 640 320 680 360"
            dur="4.5s"
            begin="4.3s"
            repeatCount="indefinite"
            rotate="auto"
          />
          <animate
            attributeName="opacity"
            values="0;0.6;0.6;0"
            dur="4.5s"
            begin="4.3s"
            repeatCount="indefinite"
          />
        </circle>
      </g>
    </svg>
  );
};

export default VisionIllustrationIcon;
