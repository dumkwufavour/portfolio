"use client";

import { useEffect, useRef, useState } from "react";
import { ChatMessage } from "./types";
import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";
import ChatInput from "./ChatInput";
import ChatSuggestions from "./ChatSuggestions";

export default function ChatBox() {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const endRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Scroll to bottom on new messages
    const scrollToBottom = () => {
        endRef.current?.scrollIntoView({ behavior: "smooth" });
    };
    useEffect(scrollToBottom, [messages, isLoading]);

    // Transform text: preserve all paragraphs exactly
    const formatMessage = (text: string) => {
        // Replace all consecutive newlines with two newlines for Markdown
        return text.replace(/\n{1,}/g, "\n\n");
    };


    // Send message (from input or suggestion)
    const sendMessage = async (text?: string) => {
        const content = text || input.trim();
        if (!content || isLoading) return;

        const userMsg: ChatMessage = {
            id: Math.random().toString(36).substring(2, 10), // fallback for UUID
            role: "user",
            content,
            ts: Date.now(),
        };

        const updatedMessages = [...messages, userMsg];
        setMessages(updatedMessages);
        setInput("");
        setIsLoading(true);

        const assistantId = Math.random().toString(36).substring(2, 10);
        setMessages([
            ...updatedMessages,
            { id: assistantId, role: "assistant", content: "", ts: Date.now() },
        ]);

        try {
            const res = await fetch("/api/chat", {
                method: "POST",
                body: JSON.stringify({ messages: updatedMessages }),
            });

            const reader = res.body?.getReader();
            const decoder = new TextDecoder();

            while (true) {
                const { done, value } = await reader!.read();
                if (done) break;

                const chunk = decoder.decode(value);
                setMessages((prev) =>
                    prev.map((m) =>
                        m.id === assistantId
                            ? { ...m, content: m.content + chunk }
                            : m
                    )
                );
            }
        } finally {
            setIsLoading(false);
            inputRef.current?.focus();
        }
    };

    // Regenerate last AI response
    const regenerate = () => {
        const lastUser = [...messages].reverse().find((m) => m.role === "user");
        if (lastUser) sendMessage(lastUser.content);
    };

    return (
        <div className="flex flex-col h-screen w-full">
            <ChatHeader />

            {/* Scrollable chat */}
            <div className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-900">
                <div className="mx-auto w-full max-w-full sm:max-w-screen-lg px-2 sm:px-4 py-4 flex flex-col">
                    {messages.length === 0 ? (
                        <div className="grid grid-cols-1 gap-4">
                            <ChatSuggestions onSelect={sendMessage} />
                        </div>
                    ) : (
                        <MessageList
                            messages={messages.map((m) => ({
                                ...m,
                                content: formatMessage(m.content),
                            }))}
                            isLoading={isLoading}
                            endRef={endRef}
                            scrollRef={endRef}
                            onCopy={(text) => {
                                if (typeof navigator !== "undefined" && navigator.clipboard) {
                                    navigator.clipboard.writeText(text).catch((err) => {
                                        console.error("Failed to copy:", err);
                                    });
                                } else {
                                    console.warn("Clipboard API not available");
                                }
                            }}
                        />
                    )}
                    <div ref={endRef} />
                </div>
            </div>

            {/* Input */}
            <div className="border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 sticky bottom-0 z-50">
                <div className="mx-auto w-full max-w-full sm:max-w-screen-lg px-2 sm:px-4 py-3">
                    <ChatInput
                        input={input}
                        setInput={setInput}
                        isLoading={isLoading}
                        onSend={() => sendMessage()}
                        onRegenerate={regenerate}
                        inputRef={inputRef}
                        hasMessages={messages.length > 0}
                    />
                </div>
            </div>
        </div>
    );
}
