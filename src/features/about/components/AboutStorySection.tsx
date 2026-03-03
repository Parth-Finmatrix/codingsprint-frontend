import React from "react";
import * as motion from "motion/react-client";
import Image from "next/image";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

const AboutStorySection = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl font-semibold mb-4">Our Story</h2>

          <p className="text-muted-foreground text-lg leading-relaxed mb-4">
            Learning to code shouldn't feel overwhelming — but for many
            beginners, it does. Tutorials often jump too fast, skip
            fundamentals, or assume prior knowledge.
          </p>

          <p className="text-muted-foreground text-lg leading-relaxed">
            Codingsprints was created to fix this gap. We focus on{" "}
            <b>clarity, structure, and practical understanding</b>, so learners
            build confidence step by step — just like real developers do.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <Image
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
            alt="Developer learning journey"
            width={800}
            height={400}
            className="rounded-xl object-cover shadow-lg"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default AboutStorySection;
