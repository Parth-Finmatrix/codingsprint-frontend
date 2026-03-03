"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollArea } from "@/components/ui/scroll-area";

type HeadingItem = {
  id: string;
  text: string;
  level: 2 | 3;
};

const ShowOnThisPage = ({ htmlContent }: { htmlContent: string }) => {
  const [headings, setHeadings] = useState<HeadingItem[]>([]);
  const [activeId, setActiveId] = useState("");

  /* --------------------------------
     1️⃣ Extract ONLY H2 & H3
  -------------------------------- */
  useEffect(() => {
    if (!htmlContent) return;

    const temp = document.createElement("div");
    temp.innerHTML = htmlContent;

    const items: HeadingItem[] = [];

    temp.querySelectorAll("h2, h3").forEach((el) => {
      if (!el.id) return;

      const level = Number(el.tagName.replace("H", "")) as 2 | 3;

      items.push({
        id: el.id,
        text: el.textContent?.trim() || "",
        level,
      });
    });

    setHeadings(items);
  }, [htmlContent]);

  /* --------------------------------
     2️⃣ Scroll Spy
  -------------------------------- */
  useEffect(() => {
    if (!headings.length) return;

    const onScroll = () => {
      const offset = 130;
      let current = "";

      for (const h of headings) {
        const el = document.getElementById(h.id);
        if (!el) continue;

        if (el.getBoundingClientRect().top <= offset) {
          current = h.id;
        }
      }

      if (current) setActiveId(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, [headings]);

  /* --------------------------------
     3️⃣ Scroll Handler
  -------------------------------- */
  const handleClick = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    const y = el.getBoundingClientRect().top + window.scrollY - 110;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  /* --------------------------------
     4️⃣ Styles by level
  -------------------------------- */
  const paddingByLevel: Record<2 | 3, string> = {
    2: "pl-2 text-sm",
    3: "pl-6 opacity-90 text-sm",
  };

  /* --------------------------------
     5️⃣ UI
  -------------------------------- */
  return (
    <aside className="sticky top-15 max-h-[calc(100vh-10rem)] overflow-y-auto --font-Geist">
      <span className="block text-lg font-semibold mb-4">On this page</span>

      <ul className="relative space-y-2 border-l-2 border-secondary px-4">
        {headings.map((h) => {
          const active = h.id === activeId;

          return (
            <li key={h.id} className="relative">
              {/* Active Indicator */}
              <AnimatePresence>
                {active && (
                  <motion.span
                    layoutId="active-indicator"
                    className="absolute -left-[17px] top-1 h-5 w-[3px] rounded-full bg-primary font-bold"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 20 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  />
                )}
              </AnimatePresence>

              <motion.button
                onClick={() => handleClick(h.id)}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
                className={`
                  block w-full text-left transition-colors
                  ${paddingByLevel[h.level]}
                  ${active ? "text-primary font-bold" : "text-muted-foreground"}
                `}
              >
                {h.text}
              </motion.button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
};

export default ShowOnThisPage;
