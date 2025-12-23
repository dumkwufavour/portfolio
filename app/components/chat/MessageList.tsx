"use client";

import { RefObject } from "react";
import { ChatMessage } from "./types";
import MessageBubble from "./MessageBubble";

interface Props {
    messages: ChatMessage[];
    isLoading: boolean;
    scrollRef: RefObject<HTMLDivElement | null>;
    endRef: RefObject<HTMLDivElement | null>;
    onCopy: (text: string) => void;
}

export default function MessageList({
    messages,
    isLoading,
    scrollRef,
    endRef,
    onCopy,
}: Props) {
    return (
        <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50 dark:bg-slate-900"
        >
            {messages.map((msg, idx) => (
                <MessageBubble
                    key={msg.id}
                    message={msg}
                    isStreaming={isLoading && idx === messages.length - 1}
                    onCopy={onCopy}
                />
            ))}

            {isLoading && (
                <div className="flex gap-2 text-sm text-slate-500">
                    <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" />
                    <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce delay-150" />
                    <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce delay-300" />
                </div>
            )}

            <div ref={endRef} />
        </div>
    );
}
