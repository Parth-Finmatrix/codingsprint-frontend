"use client";
import * as motion from "motion/react-client";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import dynamic from "next/dynamic";

const Typewriter = dynamic(() => import("typewriter-effect"), {
  ssr: false,
});

const Herosection = () => {
  return (
    <>
      <section className="relative min-h-[90vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden">
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="absolute inset-0 -z-10 opacity-100"
        >
          <Image
            src="/images/hero.jpg"
            alt="Tech background"
            fill
            priority
            className="object-cover"
          />
        </motion.div>
        <div className=" max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* LEFT CONTENT (UNCHANGED) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              <h1 className="text-4xl font-FiraMono font-bold text-foreground leading-tight mb-6">
                Learn, Build, And Dominate{" "}
                <span className="text-primary">
                  <Typewriter
                    options={{
                      strings: [
                        "Web Development",
                        "Backend Development",
                        "Data & Artificial Intelligence",
                        "Databases & Storage",
                        "DevOps & Cloud",
                      ],
                      autoStart: true,
                      loop: true,
                    }}
                  />
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-muted-foreground font-SFPro mb-8 max-w-2xl ">
                Insights on tech, design, and creativity from a digital
                craftsman who believes in the power of thoughtful storytelling.
              </p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <Button size="lg" className="group font-sans">
                  Read the Latest Post
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </motion.div>
            </motion.div>

            {/* RIGHT CONTENT (IMAGE REPLACEMENT) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="hidden lg:flex justify-center"
            >
              <div className="relative">
                {/* Soft glow behind image */}
                {/* <div className="absolute -inset-6 bg-primary/20 blur-3xl rounded-full" /> */}

                {/* Image Card */}
                <div className="w-80 h-80 bg-linear-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl absolute -top-10 -right-10"></div>
                <div className="w-96 h-96 bg-linear-to-tl from-secondary/30 to-primary/30 rounded-2xl transform rotate-6 shadow-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1549399905-5d1bad747576?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8b2ZmaWNlfGVufDB8MnwwfHx8MA%3D%3D"
                    alt="Hero placeholder"
                    fill
                    className="object-cover rounded-2xl"
                    priority
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Herosection;
