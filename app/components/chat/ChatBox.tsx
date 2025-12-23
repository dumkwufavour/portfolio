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

    const scrollRef = useRef<HTMLDivElement>(null);
    const endRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const scrollToBottom = () =>
        endRef.current?.scrollIntoView({ behavior: "smooth" });

    useEffect(scrollToBottom, [messages, isLoading]);

    const sendMessage = async (text?: string) => {
        const content = text || input.trim();
        if (!content || isLoading) return;

        const userMsg: ChatMessage = {
            id: crypto.randomUUID(),
            role: "user",
            content,
            ts: Date.now(),
        };

        setMessages((prev) => [...prev, userMsg]);
        setInput("");
        setIsLoading(true);

        const assistantId = crypto.randomUUID();
        setMessages((prev) => [
            ...prev,
            { id: assistantId, role: "assistant", content: "", ts: Date.now() },
        ]);

        try {
            const res = await fetch("/api/chat", {
                method: "POST",
                body: JSON.stringify({ messages: [...messages, userMsg] }),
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

    const regenerate = () => {
        const lastUser = [...messages].reverse().find((m) => m.role === "user");
        if (lastUser) sendMessage(lastUser.content);
    };

    return (
        <div className="flex flex-col h-screen w-full">
            {/* Header */}
            <ChatHeader />

            {/* Main scrollable content */}
            <div className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-900">
                <div className="mx-auto w-full max-w-full sm:max-w-screen-lg px-2 sm:px-4 py-4 flex flex-col">
                    {messages.length === 0 ? (
                        <div className="grid grid-cols-1 gap-4">
                            <ChatSuggestions onSelect={(prompt) => sendMessage(prompt)} />
                        </div>
                    ) : (
                        <MessageList
                            messages={messages}
                            isLoading={isLoading}
                            scrollRef={scrollRef}
                            endRef={endRef}
                            onCopy={(text) => navigator.clipboard.writeText(text)}
                        />
                    )}
                    {/* Dummy div for scroll-to-bottom */}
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
