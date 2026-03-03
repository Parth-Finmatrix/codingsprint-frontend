"use client";
import * as motion from "motion/react-client";

const CompanyMissionSection = () => {
  return (
    <>
      {/* MISSION SECTION */}
      <section className="py-20 bg-secondary text-secondary-foreground">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-4xl px-6 text-center"
        >
          <h2 className="text-3xl font-semibold font-kievit">My Mission</h2>
          <p className="mt-6 text-muted-foreground text-xl font-SFPro">
            I’m on a mission to make complex web and cloud technologies simple,
            practical, and accessible for developers at every stage. Through
            example-rich tutorials, I focus on helping you understand not only
            how to build things — but why they work the way they do.
          </p>
        </motion.div>
      </section>
    </>
  );
};

export default CompanyMissionSection;
