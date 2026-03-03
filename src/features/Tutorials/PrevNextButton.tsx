"use client";
import { Button } from "@/components/ui/button";
import { MoveLeft, MoveRight } from "lucide-react";
import { useRouter } from "next/navigation";

const staticTags = ["Next.js", "MongoDB", "API", "Backend", "Auth"];

const PrevNextButton = ({ navigation, technologyId }: any) => {
  const router = useRouter();

  return (
    <div className="border-t-2 my-5 pt-6 bg-background">
      <div className="mx-auto max-full px-4">
        <div
          className="
        grid 
        grid-cols-1 
        sm:grid-cols-1
        md:grid-cols-1
        lg:grid-cols-3 
        gap-4
        items-center
      "
        >
          {/* Previous */}
          <div className="flex justify-center md:justify-center lg:justify-start">
            {navigation?.previous && (
              <Button
                onClick={() =>
                  router.push(
                    `/tutorial/${technologyId}/${navigation.previous.slug}`
                  )
                }
                className="flex items-center gap-2"
              >
                <MoveLeft className="w-4 h-4" />
                {navigation.previous.tags}
              </Button>
            )}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap justify-center gap-2">
            {staticTags.map((tag, i) => (
              <span
                key={i}
                className="rounded-full bg-muted px-3 py-1 text-sm text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Next */}
          <div className="flex justify-center md:justify-center lg:justify-end">
            {navigation?.next && (
              <Button
                onClick={() =>
                  router.push(
                    `/tutorial/${technologyId}/${navigation.next.slug}`
                  )
                }
                className="flex items-center gap-2"
              >
                {navigation.next.tags}
                <MoveRight className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrevNextButton;
