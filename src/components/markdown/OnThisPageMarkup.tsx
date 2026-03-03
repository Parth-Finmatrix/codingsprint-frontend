"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type HeadingItem = {
  id: string;
  text: string;
  level?: number;
};

const OnThisPageMarkup = () => {
  const [headings, setHeadings] = useState<HeadingItem[]>([]);
  const [activeId, setActiveId] = useState<string>("");

  // console.log(htmlContent);

  /* -------------------------------
     1️⃣ Extract H1 → H4
  --------------------------------*/
  useEffect(() => {
    // const temp = document.createElement("div");
    // temp.innerHTML = htmlContent;

    const items: HeadingItem[] = [];

    document.querySelectorAll("h1, h2, h3, h4").forEach((el) => {
      if (!el.id) return;

      items.push({
        id: el.id,
        text: el.textContent || "",
      });
    });

    setHeadings(items);
  }, []);

  /* -------------------------------
     2️⃣ Scroll Spy
  --------------------------------*/
  useEffect(() => {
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

  /* -------------------------------
     3️⃣ Helpers
  --------------------------------*/
  const handleClick = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    const y = el.getBoundingClientRect().top + window.scrollY - 110;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  /* Padding map (increment left side) */
  const paddingByLevel: Record<number, string> = {
    1: "pl-2",
    2: "pl-4",
    3: "pl-7",
    4: "pl-10",
  };

  /* Font size map */
  const textByLevel: Record<number, string> = {
    1: "text-base",
    2: "text-base",
    3: "text-base",
    4: "text-base",
  };

  /* -------------------------------
     4️⃣ UI
  --------------------------------*/
  return (
    <div className="sticky top-30 max-h-[calc(100vh-6rem)] overflow-y-auto font-charter ">
      <h3 className="text-lg font-semibold mb-4">On this page</h3>

      <ul className="relative space-y-2 border-l border-gray-700 pl-4">
        {headings.map((h) => {
          const active = h.id === activeId;

          return (
            <li key={h.id} className="relative">
              {/* Active indicator */}
              <AnimatePresence>
                {active && (
                  <motion.span
                    layoutId="active-indicator"
                    className="absolute -left-[17px] top-1 h-5 w-[3px] rounded-full bg-primary text-base"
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
                transition={{ duration: 0.25 }}
                // className={`
                //   block w-full text-left transition-colors
                //   ${paddingByLevel[h.level]}
                //   ${textByLevel[h.level]}
                //   ${active && "text-primary"}
                // `}
                className={`
                  block w-full text-left transition-colors
                  ${active && "text-primary"} text-base
                `}
              >
                {h.text}
              </motion.button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default OnThisPageMarkup;
