import React from "react";
import HeroSection from "./HeroSection";
import ServicesSection from "./ServicesSection";
import ClientsSection from "./ClientsSection";
import AIHighlightSection from "./AIHighlightSection";
import CompanySection from "./CompanySection";
import CTABanner from "./CTABanner";

const HomeIndex = () => {
  return (
    <section>
      <HeroSection />
      <ServicesSection />
      <ClientsSection />
      <AIHighlightSection />
      <CompanySection />
      <CTABanner />
    </section>
  );
};

export default HomeIndex;
