"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

interface CodeBlockProps {
  html: string;
  language: string;
}

export default function CodeBlock({ html, language }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = html.replace(/<[^>]+>/g, "");
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="overflow-hidden rounded-lg font-SFMono">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2">
        <span className="text-base font-semibold ">{language}</span>

        <button
          onClick={handleCopy}
          className="flex items-center gap-2 text-base hover:text-white"
        >
          {copied ? (
            <Check className="w-4 h-4 text-green-500" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Code */}
      <div
        className="overflow-x-auto text-base font-SFMono"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
