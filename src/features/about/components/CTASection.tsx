import React from "react";
import { Button } from "@/components/ui/button";
import * as motion from "motion/react-client";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

const CTASection = () => {
  return (
    <section className="py-24 bg-background/40 text-center">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="container mx-auto px-4"
      >
        <h2 className="text-3xl font-semibold mb-4">
          Start Your Coding Sprint
        </h2>

        <p className="mb-8 text-lg text-muted-foreground">
          Learn coding the right way — with clarity, structure, and real-world
          relevance.
        </p>

        <Button size="lg" className="shadow-lg">
          Explore Tutorials
        </Button>
      </motion.div>
    </section>
  );
};

export default CTASection;
