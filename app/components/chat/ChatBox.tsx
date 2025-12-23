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
        <div className="max-w-4xl mx-auto my-12 flex flex-col h-[80vh] rounded-2xl shadow-2xl ring-1 ring-slate-200 dark:ring-slate-700 overflow-hidden">
            <ChatHeader />

            {messages.length === 0 ? (
                <ChatSuggestions onSelect={(prompt) => sendMessage(prompt)} />
            ) : (
                <MessageList
                    messages={messages}
                    isLoading={isLoading}
                    scrollRef={scrollRef}
                    endRef={endRef}
                    onCopy={(text) => navigator.clipboard.writeText(text)}
                />
            )}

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
    );
}
