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
    const [error, setError] = useState<string | null>(null);
    const [providerInfo, setProviderInfo] = useState<{ provider?: string; model?: string }>({});

    const endRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Scroll to bottom on new messages or loading state change
    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isLoading]);

    // Load chat history from localStorage on mount
    useEffect(() => {
        const saved = localStorage.getItem("chat-history");
        if (saved) {
            try {
                const parsed = JSON.parse(saved) as ChatMessage[];
                setMessages(parsed);
            } catch (e) {
                console.warn("Failed to parse saved chat history:", e);
            }
        }
    }, []);

    // Save chat history (debounced)
    useEffect(() => {
        if (messages.length === 0) return;
        const timer = setTimeout(() => {
            localStorage.setItem("chat-history", JSON.stringify(messages));
        }, 800);
        return () => clearTimeout(timer);
    }, [messages]);

    const sendMessage = async (text?: string) => {
        const content = text || input.trim();
        if (!content || isLoading) return;

        setError(null);
        setIsLoading(true);

        const userMsg: ChatMessage = {
            id: crypto.randomUUID(),
            role: "user",
            content,
            ts: Date.now(),
        };

        const updatedMessages = [...messages, userMsg];
        setMessages(updatedMessages);
        setInput("");

        // Add placeholder assistant message
        const assistantId = crypto.randomUUID();
        setMessages((prev) => [
            ...prev,
            { id: assistantId, role: "assistant", content: "", ts: Date.now() },
        ]);

        try {
            // Clean messages for API (remove id/ts)
            const payloadMessages = updatedMessages.map((msg) => ({
                role: msg.role,
                content: msg.content,
            }));

            const res = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ messages: payloadMessages }),
            });

            if (!res.ok) {
                const errText = await res.text().catch(() => "Unknown error");
                throw new Error(`API error ${res.status}: ${errText}`);
            }

            // Capture provider/model from headers
            const provider = res.headers.get("X-AI-Provider") || undefined;
            const model = res.headers.get("X-AI-Model") || undefined;
            setProviderInfo({ provider, model });

            const reader = res.body?.getReader();
            if (!reader) throw new Error("No readable stream");

            const decoder = new TextDecoder();
            let buffer = "";

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                buffer += decoder.decode(value, { stream: true });
                setMessages((prev) =>
                    prev.map((m) =>
                        m.id === assistantId ? { ...m, content: buffer } : m
                    )
                );
            }
        } catch (err: any) {
            console.error("Chat error:", err);
            let msg = "Failed to get response. ";
            if (err.message.includes("quota")) msg += "Quota exceeded on provider.";
            if (err.message.includes("balance")) msg += "Provider has insufficient balance.";
            if (err.message.includes("No endpoints")) msg += "Selected model unavailable.";
            if (err.message.includes("unsupported")) msg += "Invalid message format.";
            setError(msg + " Retrying in 5 seconds...");

            // Auto-retry once
            setTimeout(() => {
                setError(null);
                sendMessage(content);
            }, 5000);
        } finally {
            setIsLoading(false);
            inputRef.current?.focus();
        }
    };

    return (
        <div className="flex flex-col h-screen w-full">
            <ChatHeader />

            <div className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-900">
                <div className="mx-auto w-full max-w-4xl px-4 py-6 flex flex-col">
                    {messages.length === 0 ? (
                        <ChatSuggestions onSelect={sendMessage} />
                    ) : (
                        <>
                            <MessageList
                                messages={messages}
                                isLoading={isLoading}
                                endRef={endRef}
                                onCopy={(text) => navigator.clipboard.writeText(text).catch(console.error)}
                            />

                            {/* Provider badge */}
                            {/* {providerInfo.provider && messages.length > 0 && (
                                <div className="text-center text-xs text-slate-500 mt-3 italic">
                                    Generated by {providerInfo.provider} • {providerInfo.model || "model"}
                                </div>
                            )} */}

                            {/* Error display */}
                            {error && (
                                <div className="text-center text-red-600 dark:text-red-400 mt-4 p-3 bg-red-50 dark:bg-red-950/30 rounded-lg">
                                    {error}
                                </div>
                            )}
                        </>
                    )}
                    <div ref={endRef} />
                </div>
            </div>

            <div className="border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 sticky bottom-0 z-50">
                <div className="mx-auto max-w-4xl px-4 py-3">
                    <ChatInput
                        input={input}
                        setInput={setInput}
                        isLoading={isLoading}
                        onSend={() => sendMessage()}
                        onRegenerate={() => {
                            const lastUser = [...messages].reverse().find((m) => m.role === "user");
                            if (lastUser) sendMessage(lastUser.content);
                        }}
                        inputRef={inputRef}
                        hasMessages={messages.length > 0}
                    />
                </div>
            </div>
        </div>
    );
}