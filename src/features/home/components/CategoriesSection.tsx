"use client";

import * as motion from "motion/react-client";
import { Card, CardContent } from "@/components/ui/card";
import { HeroPageCategoriesLists } from "@/utils/constant/categroiesList";

const CategoriesSection = () => {
  return (
    <>
      {/* CATEGORIES SECTION */}
      <section className="py-20 bg-popover">
        <div className="mx-auto w-full px-6">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-3xl font-semibold font-kievit"
          >
            What You’ll Learn
          </motion.h2>

          <div className="mt-12 w-full grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4">
            {HeroPageCategoriesLists?.map((cat, i) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full border-muted-foreground/10 backdrop-blur bg-muted">
                  <CardContent className="p-6">
                    <cat.icon className="h-8 w-8 text-primary" />
                    <h3 className="mt-4 font-semibold text-lg font-sans">
                      {cat.title}
                    </h3>
                    <p className="mt-2 text-base text-muted-foreground font-SFPro">
                      {cat.desc}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default CategoriesSection;
