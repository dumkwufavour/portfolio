"use client";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Copy, Sparkles, Send, RotateCw } from "lucide-react";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
  id: string;
  ts: number;
};

const AUTO_SCROLL_THRESHOLD = 100;

const EXAMPLE_PROMPTS = [
  "Tell me about Favour's experience with Power BI",
  "What are some of his recent sustainability projects?",
  "Can you summarize his CV?",
  "Tell me about his software engineering skills",
];

export default function ChatBox() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showScrollBtn, setShowScrollBtn] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when near
  const scrollToBottom = (behavior: "smooth" | "auto" = "smooth") => {
    messagesEndRef.current?.scrollIntoView({ behavior });
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const checkIfNearBottom = () => {
      const { scrollTop, scrollHeight, clientHeight } = el;
      const isNearBottom = scrollHeight - scrollTop - clientHeight < AUTO_SCROLL_THRESHOLD;
      setShowScrollBtn(!isNearBottom && messages.length > 0);
    };

    checkIfNearBottom();

    el.addEventListener("scroll", checkIfNearBottom);
    return () => el.removeEventListener("scroll", checkIfNearBottom);
  }, [messages]);

  // Auto-scroll on new messages or loading
  useEffect(() => {
    if (!isLoading) scrollToBottom("smooth");
  }, [messages, isLoading]);

  const appendMessage = (msg: Partial<ChatMessage>) => {
    setMessages((prev) => [
      ...prev,
      { ...msg, id: `${Date.now()}-${Math.random()}`, ts: Date.now() } as ChatMessage,
    ]);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    // Optional: add toast feedback here
  };

  const handleRegenerate = async () => {
    if (isLoading || messages.length === 0) return;

    const lastUserMessage = [...messages].reverse().find(m => m.role === "user");
    if (!lastUserMessage) return;

    // Remove assistant's last response(s)
    setMessages(prev => prev.filter(m => m.role !== "assistant" || m.ts < lastUserMessage.ts));
    await sendMessage(lastUserMessage.content);
  };

  const sendMessage = async (preFilledText?: string) => {
    const text = preFilledText || input.trim();
    if (!text || isLoading) return;

    const userMsg: ChatMessage = {
      role: "user",
      content: text,
      id: `${Date.now()}-user`,
      ts: Date.now(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMsg] }),
      });

      if (!response.ok || !response.body) {
        throw new Error("Failed to get response");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      const assistantMsg: ChatMessage = {
        role: "assistant",
        content: "",
        id: `${Date.now()}-assistant`,
        ts: Date.now(),
      };

      appendMessage(assistantMsg);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        assistantMsg.content += chunk;

        setMessages(prev => {
          const copy = [...prev];
          const last = copy[copy.length - 1];
          if (last?.role === "assistant" && last.id === assistantMsg.id) {
            copy[copy.length - 1] = { ...assistantMsg };
          }
          return copy;
        });
      }
    } catch (error) {
      appendMessage({
        role: "assistant",
        content: "Sorry, something went wrong. Please try again.",
        id: `${Date.now()}-error`,
        ts: Date.now(),
      });
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void sendMessage();
    }
  };

  const formatTime = (ts: number) =>
    new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <div className="relative max-w-4xl mx-auto my-12 flex flex-col h-[80vh] max-h-[800px] bg-white dark:bg-slate-900 rounded-2xl shadow-2xl ring-1 ring-slate-200 dark:ring-slate-700 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-5 border-b border-slate-200 dark:border-slate-700 bg-gradient-to-r from-slate-500 to-slate-600 text-white">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-semibold text-lg">Favour&apos;s AI Assistant</h2>
            <p className="text-sm opacity-90">Ask about projects, experience, or availability</p>
          </div>
        </div>
        <div className="text-xs opacity-80">Online • Powered by Favourite</div>
      </div>

      {/* Messages Area */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50 dark:bg-slate-900/50"
      >
        {messages.length === 0 && (
          <div className="text-center py-12">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-tr from-slate-400 to-slate-500 opacity-20" />
            <h3 className="text-lg font-medium text-slate-700 dark:text-slate-300 mb-2">
              How can I help you today?
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-8 max-w-md mx-auto">
              Ask me anything about Favour&apos;s experience, projects, dashboards, or availability.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl mx-auto">
              {EXAMPLE_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => {
                    setInput(prompt);
                    inputRef.current?.focus();
                  }}
                  className="text-left p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500 transition-colors text-sm hover:cursor-pointer"
                >
                  <span className="text-slate-600 dark:text-slate-300">“</span>
                  {prompt}
                  <span className="text-slate-600 dark:text-slate-300">”</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-4 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            {msg.role === "assistant" && (
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-slate-500 to-slate-600 flex items-center justify-center text-white text-sm font-semibold shadow-md">
                Fav
              </div>
            )}

            <div className={`max-w-2xl ${msg.role === "user" ? "order-2" : ""}`}>
              <div
                className={`p-4 rounded-2xl shadow-sm relative group ${
                  msg.role === "user"
                    ? "bg-slate-600 text-white rounded-tr-none"
                    : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-tl-none"
                }`}
              >
                {msg.role === "assistant" ? (
                  <>
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        code({ node, inline, className, children, ...props }: any) {
                          const match = /language-(\w+)/.exec(className || "");
                          return !inline && match ? (
                            <SyntaxHighlighter
                              style={vscDarkPlus as any}
                              language={match[1]}
                              PreTag="div"
                              {...props}
                            >
                              {String(children).replace(/\n$/, "")}
                            </SyntaxHighlighter>
                          ) : (
                            <code className="px-1.5 py-0.5 bg-slate-100 dark:bg-slate-700 rounded text-sm" {...props}>
                              {children}
                            </code>
                          );
                        },
                      }}
                    >
                      {msg.content || "..."}
                    </ReactMarkdown>

                    <button
                      onClick={() => handleCopy(msg.content)}
                      className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600"
                      title="Copy message"
                    >
                      <Copy className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                    </button>
                  </>
                ) : (
                  <p className="text-sm leading-relaxed">{msg.content}</p>
                )}
              </div>
              <div className={`text-xs text-slate-500 dark:text-slate-400 mt-1.5 ${msg.role === "user" ? "text-right" : "text-left"}`}>
                {formatTime(msg.ts)}
              </div>
            </div>

            {msg.role === "user" && (
              <div className="w-9 h-9 rounded-full bg-slate-500 flex items-center justify-center text-white text-sm font-semibold shadow-md">
                You
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex gap-4">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-slate-500 to-purple-600 flex items-center justify-center text-white text-sm font-semibold">
              AI
            </div>
            <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl rounded-tl-none border border-slate-200 dark:border-slate-700">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Scroll to bottom button */}
      {showScrollBtn && (
        <button
          onClick={() => scrollToBottom("smooth")}
          className="absolute bottom-24 right-6 bg-slate-600 text-white px-4 py-2 rounded-full shadow-lg hover:bg-slate-700 text-sm flex items-center gap-2"
        >
          New message ↓
        </button>
      )}

      {/* Input Area */}
      <div className="border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendMessage();
          }}
          className="flex gap-3 max-w-4xl mx-auto"
        >
          {messages.length > 0 && (
            <button
              type="button"
              onClick={handleRegenerate}
              disabled={isLoading}
              className="self-center p-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50 transition-colors"
              title="Regenerate response"
            >
              <RotateCw className="w-5 h-5" />
            </button>
          )}

          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about Favour's experience, projects, or dashboards..."
            className="flex-1 px-5 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-transparent text-sm"
            disabled={isLoading}
          />

          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-medium hover:from-blue-950 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2 shadow-md hover:cursor-pointer"
          >
            <Send className="w-4 h-4" />
            Send
          </button>
        </form>

        <p className="text-center text-xs text-slate-500 dark:text-slate-400 mt-3">
          Shift + Enter for new line • Responses may take a few seconds
        </p>
      </div>
    </div>
  );
}