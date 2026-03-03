import React from "react";
import * as motion from "motion/react-client";
import Image from "next/image";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

const CreatorSection = () => {
  return (
    <section className="py-20 bg-muted/60 text-center">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="container mx-auto px-4"
      >
        <h2 className="text-3xl font-semibold mb-12">Behind Codingsprints</h2>

        <div className="flex flex-col items-center">
          <Image
            src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d"
            alt="Creator"
            width={160}
            height={160}
            className="rounded-full object-cover mb-4 shadow-lg"
          />

          <h3 className="text-xl font-semibold">Creator & Maintainer</h3>

          <p className="text-muted-foreground max-w-xl mt-2 leading-relaxed">
            Built by developers who understand the struggle of learning to code
            — and are passionate about making education clear, structured, and
            accessible for everyone.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default CreatorSection;
