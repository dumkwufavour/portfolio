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
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className={`flex gap-3 sm:gap-4 ${isUser ? "justify-end" : "justify-start"}`}
        >
            {/* Avatar */}
            {!isUser && (
                <div className="w-9 h-9 shrink-0 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center text-xs font-semibold shadow-md">
                    Fav
                </div>
            )}

            {/* Message container */}
            <div className="w-full max-w-[90%] sm:max-w-3xl relative">
                <div
                    className={`p-4 sm:p-5 rounded-2xl shadow-sm group ${isUser
                        ? "bg-slate-700 text-white rounded-tr-none"
                        : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-tl-none"
                        }`}
                >
                    {!isUser && (
                        <div className="absolute left-0 top-3 bottom-10 w-1 rounded-full bg-gradient-to-b from-indigo-500 to-purple-600" />
                    )}

                    <div className="pl-2 sm:pl-3 break-words">
                        {isUser ? (
                            <p className="text-sm leading-relaxed whitespace-pre-line">
                                {message.content}
                            </p>
                        ) : (
                            <div className="prose prose-slate dark:prose-invert max-w-none">
                                {/* Pass content with preserved line breaks */}
                                <MarkdownRenderer content={message.content || "..."} />
                            </div>
                        )}

                        {isStreaming && (
                            <span className="inline-block ml-1 animate-pulse text-indigo-500">
                                ▍
                            </span>
                        )}
                    </div>


                    {/* Copy button */}
                    <button
                        onClick={handleCopy}
                        className="absolute bottom-2 md:top-3 md:bottom-auto right-2 md:right-3 z-20 cursor-pointer opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity p-2 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 active:scale-95"
                    >
                        <Copy className="w-4 h-4" />
                    </button>

                    {/* Copied tooltip */}
                    <AnimatePresence>
                        {copied && (
                            <motion.div
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 6 }}
                                transition={{ duration: 0.2 }}
                                className="absolute bottom-12 md:top-2 md:bottom-auto md:right-12 right-2 z-30 text-xs px-2 py-1 rounded-md bg-black/80 text-white whitespace-nowrap pointer-events-none"
                            >
                                Message copied
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Timestamp */}
                <div className={`text-xs mt-1 text-slate-500 ${isUser ? "text-right" : "text-left"}`}>
                    {new Date(message.ts).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                    })}
                </div>
            </div>

            {isUser && (
                <div className="w-9 h-9 shrink-0 rounded-full bg-slate-500 text-white flex items-center justify-center text-xs font-semibold shadow-md">
                    You
                </div>
            )}
        </motion.div>
    );
}
