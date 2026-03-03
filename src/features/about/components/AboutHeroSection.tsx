import React from "react";
import * as motion from "motion/react-client";
import Image from "next/image";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

const AboutHeroSection = () => {
  return (
    <section className="relative py-24 text-center">
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
          alt="Codingsprints learning platform"
          fill
          className="object-cover opacity-10"
        />
      </div>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        transition={{ duration: 0.8 }}
        className="container mx-auto px-4"
      >
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
          About <br />
          Codingsprints
        </h1>

        <p className="mt-6 max-w-3xl mx-auto text-muted-foreground text-lg leading-relaxed">
          Codingsprints is a modern learning platform designed to help
          developers master real-world skills through structured tutorials,
          clean examples, and practical knowledge that actually sticks.
        </p>
      </motion.div>
    </section>
  );
};

export default AboutHeroSection;
