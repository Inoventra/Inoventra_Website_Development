import React from "react";

const YouTubeIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-1.94C18.8 4 12 4 12 4s-6.8 0-8.6.48a2.78 2.78 0 0 0-1.94 1.94C2 8.2 2 12 2 12s0 3.8.54 5.58a2.78 2.78 0 0 0 1.94 1.94C5.2 20 12 20 12 20s6.8 0 8.6-.48a2.78 2.78 0 0 0 1.94-1.94C22 15.8 22 12 22 12s0-3.8-.54-5.58z" />
    <path d="M15 12l-5 3V9l5 3z" fill="currentColor" />
  </svg>
);

export default YouTubeIcon;
