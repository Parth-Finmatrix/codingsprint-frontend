import Image from "next/image";
import { Button } from "@/components/ui/button";
import CategoriesSection from "@/components/Home/CategoriesSection";
import * as motion from "motion/react-client";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

export default function AboutPage() {
  return (
    <div className="relative overflow-hidden">
      {/* ================= HERO ================= */}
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

      {/* ================= STORY ================= */}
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
              <b>clarity, structure, and practical understanding</b>, so
              learners build confidence step by step — just like real developers
              do.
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

      {/* ================= CATEGORIES ================= */}
      <CategoriesSection />

      {/* ================= TEACHING ================= */}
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

      {/* ================= AI SECTION ================= */}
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
              abstract concepts. At Codingsprints, we simplify everything from
              the ground up.
            </p>

            <p className="text-muted-foreground leading-relaxed text-base">
              We focus on **strong foundations**, real-world use cases, and
              simple explanations so learners can confidently step into AI, ML,
              and data science.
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

      {/* ================= WHO IT'S FOR ================= */}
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

      {/* ================= CREATOR ================= */}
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
              Built by developers who understand the struggle of learning to
              code — and are passionate about making education clear,
              structured, and accessible for everyone.
            </p>
          </div>
        </motion.div>
      </section>

      {/* ================= CTA ================= */}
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
    </div>
  );
}
