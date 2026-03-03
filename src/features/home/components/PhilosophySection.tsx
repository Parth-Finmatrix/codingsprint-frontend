"use client";

import * as motion from "motion/react-client";

const PhilosophySection = () => {
  return (
    <>
      {/* PHILOSOPHY SECTION */}
      <section className="py-20 bg-muted">
        <div className="mx-auto max-w-5xl px-6 grid gap-10 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-col justify-center items-center"
          >
            <h2 className="text-3xl font-semibold font-kievit">
              Why This Platform?
            </h2>
            <p className="mt-4 text-muted-foreground text-lg font-SFPro">
              This platform focuses on tools and technologies that matter in
              real projects — modern frontend frameworks, scalable backends,
              DevOps pipelines, cloud deployments, and AI concepts made
              approachable for web developers.
            </p>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center space-y-4 text-muted-foreground text-lg font-SFPro"
          >
            <li>• Step-by-step, example-driven tutorials</li>
            <li>• Clear explanations without fluff</li>
            <li>• Focus on practical, real-world use cases</li>
            <li>• Content that’s instantly useful</li>
          </motion.ul>
        </div>
      </section>
    </>
  );
};

export default PhilosophySection;
