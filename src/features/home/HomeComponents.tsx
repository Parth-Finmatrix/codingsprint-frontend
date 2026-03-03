import React from "react";
import Herosection from "./components/HeroSection";
import CompanyMissionSection from "./components/CompanyMissionSection";
import PhilosophySection from "./components/PhilosophySection";
import CategoriesSection from "./components/CategoriesSection";
import QuotesSection from "./components/QuotesSection";

const HomeComponents = () => {
  return (
    <div className="min-h-screen bg-background">
      <main>
        <Herosection />
        <CompanyMissionSection />
        <PhilosophySection />
        <CategoriesSection />
        <QuotesSection />
        {/* <FeaturedSection />
        <CategoriesSection /> */}
      </main>
    </div>
  );
};

export default HomeComponents;
