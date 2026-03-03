import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import CodeBlock from "./CodeBlock";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import OnThisPageMarkup from "./OnThisPageMarkup";
import { getHighlighterInstance } from "@/utils/common/shiki";

export default async function MarkdownRenderer({
  content,
}: {
  content: string;
}) {
  const highlighter = await getHighlighterInstance();

  return (
    <div className="max-w-6xl px-4 py-6">
      <div className="flex gap-10">
        <article className="prose dark:prose-invert prose-pre:p-0 prose-pre:bg-transparent article-content">
          <ReactMarkdown
            rehypePlugins={[
              rehypeSlug,
              [
                rehypeAutolinkHeadings,
                {
                  behavior: "wrap",
                },
              ],
            ]}
            remarkPlugins={[remarkGfm]}
            components={{
              code({ className, children }) {
                if (!className) {
                  return (
                    <code className="rounded bg-muted px-1 py-0.5 text-sm font-char">
                      {children}
                    </code>
                  );
                }

                const lang = className?.replace("language-", "") || "text";

                const html = highlighter?.codeToHtml(
                  String(children).replace(/\n$/, ""),
                  {
                    lang,
                    theme: "github-dark",
                    cssVariablePrefix: "--shiki-",
                  },
                );

                return <CodeBlock html={html} language={lang} />;
              },
            }}
          >
            {content}
          </ReactMarkdown>
          {/* ✅ RIGHT SIDEBAR */}
        </article>
        <aside className="hidden lg:block" style={{ width: "500px" }}>
          <OnThisPageMarkup />
        </aside>
      </div>
    </div>
  );
}
