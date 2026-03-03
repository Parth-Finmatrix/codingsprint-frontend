// lib/shiki.ts
import { createHighlighter } from "shiki";
import type { Highlighter } from "shiki";

let highlighter: Highlighter | null = null;

export async function getHighlighterInstance() {
  if (!highlighter) {
    highlighter = await createHighlighter({
      themes: [
        "github-light-high-contrast",
        "github-dark-high-contrast",
        "github-dark",
      ],
      langs: [
        "js",
        "jsx",
        "ts",
        "tsx",
        "json",
        "html",
        "css",
        "scss",
        "bash",
        "sh",
        "yaml",
        "md",
        "sql",
      ],
    });
  }

  return highlighter;
}
