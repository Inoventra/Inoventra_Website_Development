import React from "react";
import HeroSection from "./HeroSection";
import ValuesMarquee from "./ValuesMarquee";
import Services from "./Services";
import Vision from "./Vision";
import VisionNext from "./VisionNext";
import WhyPartner from "./WhyPartner";

const HomeIndex = () => {
  return (
    <section>
      <HeroSection />
      <ValuesMarquee />
      <Services />
      <Vision />
      <VisionNext />
      <WhyPartner />
    </section>
  );
};

export default HomeIndex;
