"use client";

import { motion } from "framer-motion";
import { Copy } from "lucide-react";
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

    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className={`flex gap-4 ${isUser ? "justify-end" : "justify-start"}`}
        >
            {!isUser && (
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center text-xs font-semibold shadow-md">
                    Fav
                </div>
            )}

            <div className="max-w-2xl">
                <div
                    className={`relative p-4 rounded-2xl shadow-sm group ${isUser
                            ? "bg-slate-700 text-white rounded-tr-none"
                            : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-tl-none"
                        }`}
                >
                    {!isUser && (
                        <div className="absolute left-0 top-3 bottom-3 w-1 rounded-full bg-gradient-to-b from-indigo-500 to-purple-600" />
                    )}

                    <div className="pl-3">
                        {isUser ? (
                            <p className="text-sm leading-relaxed">{message.content}</p>
                        ) : (
                            <>
                                <MarkdownRenderer content={message.content || "..."} />
                                {isStreaming && (
                                    <span className="inline-block ml-1 animate-pulse text-indigo-500">
                                        ▍
                                    </span>
                                )}
                                <button
                                    onClick={() => onCopy(message.content)}
                                    className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600"
                                >
                                    <Copy className="w-4 h-4" />
                                </button>
                            </>
                        )}
                    </div>
                </div>

                <div
                    className={`text-xs mt-1 text-slate-500 ${isUser ? "text-right" : "text-left"
                        }`}
                >
                    {new Date(message.ts).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                    })}
                </div>
            </div>

            {isUser && (
                <div className="w-9 h-9 rounded-full bg-slate-500 text-white flex items-center justify-center text-xs font-semibold shadow-md">
                    You
                </div>
            )}
        </motion.div>
    );
}
