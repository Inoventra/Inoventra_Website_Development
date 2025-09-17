import React from "react";

const HomeIndex = () => {
  return (
    <section>
      <main className="min-h-screen p-24 bg-[#240d42] text-[#FFFFFF] flex flex-col items-center justify-center space-y-8">
        {/* A simple header with the light gradient text */}
        <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#5d2d9b] to-[#74d7f5]">
          Welcome to Inoventra
        </h1>

        <p className="text-center max-w-2xl text-lg text-gray-300">
          We are a digital solutions company that builds the future, one byte at
          a time.
        </p>

        {/* A button with the main gradient background */}
        <button
          className="px-8 py-4 rounded-full font-semibold transition-transform transform hover:scale-105 shadow-lg
        bg-gradient-to-r from-[#5d2d9b] to-[#1c7e9a] text-[#FFFFFF]"
        >
          Get Started
        </button>

        <div className="flex space-x-4 mt-8">
          {/* A box with a vibrant purple background */}
          <div
            className="w-32 h-32 rounded-lg flex items-center justify-center p-4 text-center text-sm font-semibold 
          bg-[#5d2d9b] text-white"
          >
            Vibrant Purple
          </div>

          {/* A box with a teal/blue background */}
          <div
            className="w-32 h-32 rounded-lg flex items-center justify-center p-4 text-center text-sm font-semibold 
          bg-[#1c7e9a] text-white"
          >
            Teal/Blue
          </div>

          {/* A box with a light blue background */}
          <div
            className="w-32 h-32 rounded-lg flex items-center justify-center p-4 text-center text-sm font-semibold 
          bg-[#74d7f5] text-[#240d42]"
          >
            Light Blue
          </div>
        </div>
      </main>
    </section>
  );
};

export default HomeIndex;
