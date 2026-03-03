import React from "react";
import * as motion from "motion/react-client";
import Image from "next/image";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

const TechingSection = () => {
  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <Image
            src="https://images.unsplash.com/photo-1517433456452-f9633a875f6f"
            alt="Teaching approach"
            width={800}
            height={400}
            className="rounded-xl object-cover shadow-lg"
          />
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl font-semibold mb-6">How We Teach</h2>

          <ul className="space-y-3 text-muted-foreground text-lg">
            <li>✔ Beginner-friendly explanations</li>
            <li>✔ Step-by-step learning paths</li>
            <li>✔ Real-world coding patterns</li>
            <li>✔ Clean & readable code</li>
            <li>✔ Practical project guidance</li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

export default TechingSection;
