"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

export default function MarkdownRenderer({
  content,
  className = "",
}: MarkdownRendererProps) {
  return (
    <div className={`prose prose-slate dark:prose-invert max-w-none ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, rehypeSanitize]}
        components={{
          // Inline code
          code({ node, inline, className, children, ...props }: any) {
            const match = /language-(\w+)/.exec(className || "");

            // Inline code (no language specified)
            if (!match && inline) {
              return (
                <code
                  className="px-1.5 py-0.5 text-sm font-medium rounded-md bg-slate-100 dark:bg-slate-800 text-rose-600 dark:text-rose-400 border border-slate-200 dark:border-slate-700"
                  {...props}
                >
                  {children}
                </code>
              );
            }

            // Block code with language
            if (match) {
              return (
                <div className="not-prose my-6 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm">
                  <div className="bg-slate-800 px-4 py-2 text-xs text-slate-400 flex items-center justify-between">
                    <span>{match[1].toUpperCase()}</span>
                    {/* Optional: copy button could be added here later */}
                  </div>
                  <SyntaxHighlighter
                    language={match[1]}
                    style={oneDark}
                    customStyle={{
                      margin: 0,
                      borderRadius: 0,
                      background: "#1e1e1e",
                    }}
                    PreTag="div"
                    codeTagProps={{
                      className: "text-sm leading-6",
                    }}
                  >
                    {String(children).replace(/\n$/, "")}
                  </SyntaxHighlighter>
                </div>
              );
            }

            // Fallback inline code
            return (
              <code className="px-1 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-rose-600 dark:text-rose-400" {...props}>
                {children}
              </code>
            );
          },

          // Tables – better styling
          table({ children }) {
            return (
              <div className="overflow-x-auto my-6 rounded-xl border border-slate-200 dark:border-slate-700">
                <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">{children}</table>
              </div>
            );
          },

          thead({ children }) {
            return <thead className="bg-slate-100 dark:bg-slate-800">{children}</thead>;
          },

          th({ children }) {
            return (
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700 dark:text-slate-300">
                {children}
              </th>
            );
          },

          td({ children }) {
            return (
              <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400 border-t border-slate-200 dark:border-slate-700">
                {children}
              </td>
            );
          },

          // Links
          a({ href, children }) {
            return (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-600 dark:text-cyan-400 hover:underline hover:text-cyan-500 dark:hover:text-cyan-300 transition-colors"
              >
                {children}
              </a>
            );
          },

          // Blockquote
          blockquote({ children }) {
            return (
              <blockquote className="pl-4 border-l-4 border-cyan-500/50 italic text-slate-600 dark:text-slate-400 my-6">
                {children}
              </blockquote>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}