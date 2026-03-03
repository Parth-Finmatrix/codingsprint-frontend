import matter from "gray-matter";
import rehypeParse from "rehype-parse";
import rehypeDocument from "rehype-document";
import rehypeFormat from "rehype-format";
import rehypeStringify from "rehype-stringify";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeSlug from "rehype-slug";
import { unified } from "unified";
import { transformerCopyButton } from "@rehype-pretty/transformers";
import { TransformerLanguageLabel } from "./transformerLanguageLabel";
import ShowOnThisPage from "./ShowOnThisPage";

export default async function RehypeContent({
  fileContent,
}: {
  fileContent: string;
}) {
  const { content } = matter(fileContent);

  const processor = unified()
    // ✅ HTML → AST
    .use(rehypeParse, { fragment: true })

    // ✅ Enhancements
    .use(rehypeSlug)
    .use(rehypeAutolinkHeadings)
    .use(rehypePrettyCode, {
      theme: "github-dark",
      transformers: [
        TransformerLanguageLabel(),
        transformerCopyButton({
          visibility: "always",
          feedbackDuration: 3000,
        }),
      ],
    })

    // ✅ Output
    .use(rehypeFormat)
    .use(rehypeStringify);

  const htmlContent = (await processor.process(content)).toString();

  return (
    <div className="w-full --font-Geist ">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8">
        {/* <div className="flex flex-col"> */}
        {/* MAIN CONTENT */}
        <article className="min-w-0 ">
          <div className="article-content">
            <div
              className="prose dark:prose-invert max-w-none 
                     prose-headings:scroll-mt-24 
                     prose-pre:bg-zinc-900 
                     prose-code:text-primary"
              dangerouslySetInnerHTML={{ __html: htmlContent }}
            />
          </div>
        </article>
        {/* </div> */}

        {/* RIGHT SIDEBAR */}
        <aside className="hidden lg:block sticky top-24 h-fit">
          <ShowOnThisPage htmlContent={htmlContent} />
        </aside>
      </div>
    </div>
  );
}
