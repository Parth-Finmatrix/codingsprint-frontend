import React from "react";
import * as motion from "motion/react-client";
import Image from "next/image";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

const AISection = () => {
  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl font-semibold mb-4">
            AI & Machine Learning for Beginners
          </h2>

          <p className="text-muted-foreground leading-relaxed text-base mb-4">
            AI can feel intimidating at first — full of complex terms and
            abstract concepts. At Codingsprints, we simplify everything from the
            ground up.
          </p>

          <p className="text-muted-foreground leading-relaxed text-base">
            We focus on **strong foundations**, real-world use cases, and simple
            explanations so learners can confidently step into AI, ML, and data
            science.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <Image
            src="https://images.unsplash.com/photo-1677442136019-21780ecad995"
            alt="AI learning"
            width={800}
            height={400}
            className="rounded-xl object-cover shadow-lg"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default AISection;
