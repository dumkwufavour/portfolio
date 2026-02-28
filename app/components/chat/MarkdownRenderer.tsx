"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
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
    <div className="w-full">
      <div
        className={`
          prose prose-sm sm:prose-base
          dark:prose-invert
          max-w-none

          /* ChatGPT-like rhythm */
          prose-p:my-3
          prose-p:leading-7

          prose-headings:mt-6
          prose-headings:mb-2
          prose-headings:font-semibold
          prose-headings:tracking-tight

          prose-h1:text-xl
          prose-h2:text-lg
          prose-h3:text-base

          prose-ul:my-3
          prose-ol:my-3
          prose-li:my-1

          prose-blockquote:my-4

          prose-pre:my-4
          prose-pre:p-0
          prose-pre:bg-transparent

          prose-code:before:content-none
          prose-code:after:content-none

          ${className}
        `}
      >
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeRaw, rehypeSanitize]}
          components={{
            code({ inline, className, children, ...props }: any) {
              const match = /language-(\w+)/.exec(className || "");

              // Inline code (very subtle)
              if (!match && inline) {
                return (
                  <code
                    className="px-1.5 py-0.5 text-[0.85em] rounded bg-slate-100 dark:bg-slate-800"
                    {...props}
                  >
                    {children}
                  </code>
                );
              }

              // Code block (clean + flat)
              if (match) {
                return (
                  <div className="not-prose my-4 rounded-md overflow-hidden border border-slate-200 dark:border-slate-700">
                    <SyntaxHighlighter
                      language={match[1]}
                      style={oneDark}
                      customStyle={{
                        margin: 0,
                        borderRadius: 0,
                        background: "#111827",
                        padding: "1rem",
                      }}
                      PreTag="div"
                    >
                      {String(children).replace(/\n$/, "")}
                    </SyntaxHighlighter>
                  </div>
                );
              }

              return (
                <code
                  className="px-1 py-0.5 rounded bg-slate-100 dark:bg-slate-800"
                  {...props}
                >
                  {children}
                </code>
              );
            },

            blockquote({ children }) {
              return (
                <blockquote className="pl-4 border-l-4 border-slate-300 dark:border-slate-600 italic text-slate-600 dark:text-slate-400 my-4">
                  {children}
                </blockquote>
              );
            },

            table({ children }) {
              return (
                <div className="overflow-x-auto my-4">
                  <table className="min-w-full text-sm border-collapse">
                    {children}
                  </table>
                </div>
              );
            },

            a({ href, children }) {
              return (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  {children}
                </a>
              );
            },
          }}
        >
          {content}
        </ReactMarkdown>
      </div>
    </div>
  );
}