"use client";
import { quotesLists } from "@/utils/constant/quotesLists";
import { Quote } from "lucide-react";
import * as motion from "motion/react-client";
import { useEffect, useState } from "react";

const getRandomQuote = () => {
  return quotesLists[Math.floor(Math.random() * quotesLists.length)];
};

export default function QuotesSection() {
  const [randomQuote, setRandomQuote] = useState<{
    text: string;
    author: string;
  } | null>(null);

  useEffect(() => {
    setRandomQuote(getRandomQuote());
  }, []);

  if (!randomQuote) return null; // prevents hydration mismatch

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-accent">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div>
            <Quote className="h-12 w-12 text-primary/30 mx-auto mb-6" />
            <blockquote className="text-2xl md:text-3xl font-charter font-medium text-foreground leading-relaxed mb-6">
              {`"${randomQuote.text}"`}
            </blockquote>
            <cite className="text-lg text-foreground font-charter font-medium not-italic">
              - {randomQuote.author}
            </cite>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
