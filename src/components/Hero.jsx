import React from "react";
import bgImage from "../assets/bg3.gif";

const HeroSection = () => {
  return (
    <section
      className="relative bg-cover bg-center bg-no-repeat h-screen flex items-center justify-center text-center"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-black/70 to-black/90 opacity-80 z-0"></div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl px-6">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
          Empowering Innovation with IT Solutions
        </h1>
        <p className="text-lg md:text-xl text-white">
          We build enterprise-grade solutions that are scalable, secure, and aligned with your business goals.
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
