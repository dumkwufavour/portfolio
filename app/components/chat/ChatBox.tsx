"use client";

import { useEffect, useRef, useState } from "react";
import { ChatMessage } from "./types";
import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";
import ChatInput from "./ChatInput";
import ChatSuggestions from "./ChatSuggestions";
import { Trash2 } from "lucide-react";

export default function ChatBox() {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [providerInfo, setProviderInfo] = useState<{ provider?: string; model?: string }>({});

    const endRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLTextAreaElement>(null);

    // Scroll to bottom
    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isLoading]);

    // Load history
    useEffect(() => {
        const saved = localStorage.getItem("chat-history");
        if (saved) {
            try {
                setMessages(JSON.parse(saved));
            } catch { }
        }
    }, []);

    // Save (debounced)
    useEffect(() => {
        if (messages.length === 0) return;
        const timer = setTimeout(() => {
            localStorage.setItem("chat-history", JSON.stringify(messages));
        }, 800);
        return () => clearTimeout(timer);
    }, [messages]);

    const clearChat = () => {
        if (window.confirm("Clear chat history?")) {
            setMessages([]);
            localStorage.removeItem("chat-history");
            setError(null);
            setProviderInfo({});
        }
    };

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

        const assistantId = crypto.randomUUID();
        setMessages((prev) => [
            ...prev,
            { id: assistantId, role: "assistant", content: "", ts: Date.now() },
        ]);

        try {
            const payloadMessages = updatedMessages.map((msg) => ({
                role: msg.role,
                content: msg.content,
            }));

            const res = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ messages: payloadMessages }),
            });

            if (!res.ok) throw new Error(`HTTP ${res.status}`);

            const provider = res.headers.get("X-AI-Provider") || undefined;
            const model = res.headers.get("X-AI-Model") || undefined;
            setProviderInfo({ provider, model });

            const reader = res.body?.getReader();
            if (!reader) throw new Error("No stream");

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
            console.error(err);
            let msg = "Failed to connect. ";
            if (err.message.includes("quota")) msg += "Quota exceeded.";
            if (err.message.includes("balance")) msg += "Provider balance issue.";
            if (err.message.includes("No endpoints")) msg += "Model unavailable.";
            setError(msg + " Retrying...");
            setTimeout(() => sendMessage(content), 5000);
        } finally {
            setIsLoading(false);
            inputRef.current?.focus();
        }
    };

    return (
        <div className="flex flex-col h-screen w-full bg-slate-50 dark:bg-slate-900">
            <ChatHeader />

            {/* Messages area */}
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

            {/* Bottom input bar – responsive flex */}
            <div className="border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 sticky bottom-0 z-50">
                <div className="mx-auto max-w-4xl px-3 sm:px-4 py-3 flex items-center">
                    {/* Clear button (alternative placement: next to input on mobile) */}
                    {messages.length > 0 && (
                        <button
                            onClick={clearChat}
                            title="Clear chat"
                            className="p-2 sm:p-3 bg-slate-100 dark:bg-slate-800 text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 rounded-full hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors shrink-0 hover:cursor-pointer"
                        >
                            <Trash2 size={20} className="sm:size-5" />
                        </button>
                    )}

                    {/* Input grows to fill space */}
                    <div className="grow min-w-0">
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
        </div>
    );
}