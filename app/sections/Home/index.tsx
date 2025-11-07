import React from "react";
import HeroSection from "./HeroSection";
import ValuesMarquee from "./ValuesMarquee";
import Services from "./Services";
import Vision from "./Vision";
import VisionNext from "./VisionNext";
import WhyPartner from "./WhyPartner";
import CaseStudy from "./CaseStudy";
import GetInTouch from "./GetInTouch";

const HomeIndex = () => {
  return (
    <section>
      <HeroSection />
      <ValuesMarquee />
      <Services />
      <Vision />
      <VisionNext />
      <WhyPartner />
      <CaseStudy />
      <GetInTouch />
    </section>
  );
};

export default HomeIndex;
