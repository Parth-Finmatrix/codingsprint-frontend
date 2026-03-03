// TransformerLanguageLabel.ts
import type { ShikiTransformer } from "shiki";

export function TransformerLanguageLabel(): ShikiTransformer {
  return {
    name: "language-label",
    pre(node) {
      const lang = this.options.lang || "text";

      node.children.unshift({
        type: "element",
        tagName: "div",
        properties: {
          className: ["code-header"],
        },
        children: [
          {
            type: "text",
            value: lang.toLocaleLowerCase(),
          },
        ],
      });
    },
  };
}
