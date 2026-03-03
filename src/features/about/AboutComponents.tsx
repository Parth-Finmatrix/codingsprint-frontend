import React from "react";
import AboutHeroSection from "./components/AboutHeroSection";
import AboutStorySection from "./components/AboutStorySection";
import CategoriesSection from "../home/components/CategoriesSection";
import TechingSection from "./components/TechingSection";
import AISection from "./components/AISection";
import WhoItsFarSection from "./components/WhoIt'sFarSection";
import CreatorSection from "./components/CreatorSection";
import CTASection from "./components/CTASection";

const AboutComponents = () => {
  return (
    <div>
      <AboutHeroSection />
      <AboutStorySection />
      <CategoriesSection />
      <TechingSection />
      <AISection />
      <WhoItsFarSection />
      <CreatorSection />
      <CTASection />
    </div>
  );
};

export default AboutComponents;
