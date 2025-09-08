"use client";

import Link from "next/link";
import React from "react";

const NotFoundPage: React.FC = () => {
  return (
    <section className="relative h-screen w-full bg-grid pt-4 pb-4 flex items-center justify-center">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-8xl md:text-9xl xl:text-[14rem] font-bold text-blue-450 mb-4 tracking-tight">
          404
        </h1>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy-800 mb-4">
          Oops! Page Not Found
        </h2>
        <p className="text-base md:text-lg text-navy-150 mb-8 max-w-lg mx-auto leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist. It might have
          been moved or deleted. Let&apos;s get you back on track.
        </p>
        <Link href="/">
          <span className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-blue-450 hover:bg-blue-500 transition-colors duration-200">
            Go Back Home
          </span>
        </Link>
      </div>
    </section>
  );
};

export default NotFoundPage;
