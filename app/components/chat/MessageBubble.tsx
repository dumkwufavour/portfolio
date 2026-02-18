"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Copy } from "lucide-react";
import { useState } from "react";
import { ChatMessage } from "./types";
import MarkdownRenderer from "./MarkdownRenderer";

interface Props {
    message: ChatMessage;
    isStreaming?: boolean;
    onCopy: (text: string) => void;
}

export default function MessageBubble({
    message,
    isStreaming,
    onCopy,
}: Props) {
    const isUser = message.role === "user";
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        onCopy(message.content);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className={`flex gap-3 sm:gap-4 ${isUser ? "justify-end" : "justify-start"} group/message`}
        >
            {/* Assistant Avatar */}
            {!isUser && (
                <div className="w-9 h-9 shrink-0 rounded-full bg-gradient-to-br from-cyan-500 to-teal-600 text-white flex items-center justify-center text-sm font-semibold shadow-md ring-1 ring-cyan-400/30">
                    Fav
                </div>
            )}

            {/* Message Content Container */}
            <div className="max-w-[85%] sm:max-w-3xl relative">
                <div
                    className={`p-4 sm:p-5 rounded-2xl shadow-md transition-all duration-200 group-hover/message:shadow-lg ${isUser
                            ? "bg-gradient-to-br from-slate-700 to-slate-800 text-white rounded-tr-none"
                            : "bg-white dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700/70 rounded-tl-none"
                        }`}
                >
                    {/* Optional vertical accent line for assistant */}
                    {!isUser && (
                        <div className="absolute -left-3 top-4 bottom-4 w-1 bg-gradient-to-b from-cyan-500 to-teal-500 rounded-full opacity-70" />
                    )}

                    {/* Message Body – improved readability */}
                    <div className="break-words prose prose-slate dark:prose-invert prose-sm sm:prose-base max-w-none leading-relaxed">
                        {isUser ? (
                            <div className="whitespace-pre-wrap text-sm sm:text-base">
                                {message.content}
                            </div>
                        ) : (
                            <MarkdownRenderer content={message.content || "…"} />
                        )}

                        {/* Streaming cursor – more subtle */}
                        {isStreaming && (
                            <span className="inline-block ml-1 animate-pulse text-cyan-400 font-bold">|</span>
                        )}
                    </div>

                    {/* Copy Button – always visible on mobile */}
                    <button
                        onClick={handleCopy}
                        aria-label="Copy message content"
                        className={`absolute ${isUser ? "top-2 right-2" : "top-2 right-2"
                            } z-20 p-2 rounded-lg bg-slate-800/80 dark:bg-slate-700/80 hover:bg-slate-700 dark:hover:bg-slate-600 text-slate-300 hover:text-white transition-all duration-200 opacity-60 sm:opacity-0 group-hover/message:opacity-100 active:scale-95`}
                    >
                        <Copy className="w-4 h-4" />
                    </button>

                    {/* Copied Tooltip – cleaner positioning */}
                    <AnimatePresence>
                        {copied && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9, y: 8 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9, y: 8 }}
                                transition={{ duration: 0.2 }}
                                className="absolute top-[-40px] right-2 z-30 px-3 py-1.5 text-xs rounded-md bg-black/90 text-white shadow-lg whitespace-nowrap pointer-events-none"
                            >
                                Copied!
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Timestamp – slightly larger & clearer */}
                <div
                    className={`text-xs mt-1.5 text-slate-500 dark:text-slate-400 ${isUser ? "text-right" : "text-left"
                        }`}
                >
                    {new Date(message.ts).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                    })}
                </div>
            </div>

            {/* User Avatar */}
            {isUser && (
                <div className="w-9 h-9 shrink-0 rounded-full bg-gradient-to-br from-slate-500 to-slate-700 text-white flex items-center justify-center text-sm font-semibold shadow-md ring-1 ring-slate-400/20">
                    You
                </div>
            )}
        </motion.div>
    );
}