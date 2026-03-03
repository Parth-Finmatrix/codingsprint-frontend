"use client";
import Image from "next/image";
import Link from "next/link";
import { Eye, MessageCircle } from "lucide-react";
import * as motion from "motion/react-client";
import { Variants } from "motion/react";

interface Props {
  search: string;
  data: any;
  href: string;
}

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
    scale: 0.96,
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function CategoriesLists({ search, data, href }: Props) {
  const filtered = data?.filter(
    (c: any) =>
      c?.title.toLowerCase().includes(search.toLowerCase()) ||
      c?.subtitle.toLowerCase().includes(search.toLowerCase()),
  );

  console.log(filtered);

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 bg-muted p-10 rounded-2xl w-full">
      {filtered.length > 0 ? (
        filtered.map((CardData: any, index: any) => {
          return (
            <motion.div
              key={CardData?.slug}
              variants={cardVariants}
              whileHover={{
                scale: 1.05,
                y: -10,
                boxShadow: "0 20px 40px rgba(0,0,0,0.35)",
              }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 20,
              }}
              className="overflow-hidden w-full rounded-xl border border-white/10 bg-card backdrop-blur transition hover:border-white/20 "
            >
              {/* IMAGE */}
              <div className="relative h-[220px] w-full">
                <Image
                  src={"https://dummyimage.com/720x400"}
                  alt={CardData?.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* CONTENT */}

              <div className="p-6 flex flex-col gap-1 max-w-full">
                <h3 className="text-xl font-semibold break-words font-SFMono">
                  {CardData?.title}
                </h3>

                <p className="h-20 text-base leading-relaxed text-muted-foreground break-words">
                  {CardData?.description}
                </p>

                <div className="flex items-center justify-between">
                  <Link
                    href={`${href}/${CardData?.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer  font-SFPro text-indigo-400"
                  >
                    Learn More →
                  </Link>

                  <div className="flex items-center gap-4 text-sm text-muted-foreground font-SFPro">
                    <span className="flex items-center gap-1 ">
                      <Eye className="h-4 w-4" />
                      {/* {views} */}
                      13.3k
                    </span>

                    <span className="flex items-center gap-1">
                      <MessageCircle className="h-4 w-4" />
                      {/* {comments} */} 2.5k
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })
      ) : (
        <p className="col-span-full text-center text-muted-foreground">
          No categories found
        </p>
      )}
    </div>
  );
}
