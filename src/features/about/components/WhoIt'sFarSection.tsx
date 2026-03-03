import React from "react";
import * as motion from "motion/react-client";
import Image from "next/image";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

const WhoItsFarSection = () => {
  return (
    <section className="py-20 bg-accent text-center">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="container mx-auto px-4"
      >
        <h2 className="text-3xl font-semibold mb-6">
          Who Codingsprints Is For
        </h2>

        <p className="max-w-3xl mx-auto text-muted-foreground text-lg leading-relaxed">
          Codingsprints is built for beginners, students, self-learners, and
          working professionals who want to strengthen fundamentals, master
          modern frameworks, and grow into confident developers.
        </p>
      </motion.div>
    </section>
  );
};

export default WhoItsFarSection;
