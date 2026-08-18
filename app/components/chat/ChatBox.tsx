// components/chat/ChatBox.tsx

// components/chat/ChatBox.tsx

"use client";

import { useEffect, useRef, useState } from "react";
import { ChatMessage } from "./types";
import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";
import ChatInput from "./ChatInput";
import ChatSuggestions from "./ChatSuggestions";
import { Trash2 } from "lucide-react";

type ProviderInfo = {
    provider?: string;
    model?: string;
};

type ApiErrorResponse = {
    error?: string;
    message?: string;
};

export default function ChatBox() {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [providerInfo, setProviderInfo] = useState<ProviderInfo>({});

    const endRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLTextAreaElement>(null);

    // -------------------------------------------------------------------------
    // Scroll to bottom
    // -------------------------------------------------------------------------

    useEffect(() => {
        endRef.current?.scrollIntoView({
            behavior: "smooth",
        });
    }, [messages, isLoading]);

    // -------------------------------------------------------------------------
    // Load chat history
    // -------------------------------------------------------------------------

    useEffect(() => {
        const saved = localStorage.getItem("chat-history");

        if (!saved) return;

        try {
            const parsed: unknown = JSON.parse(saved);

            if (!Array.isArray(parsed)) {
                localStorage.removeItem("chat-history");
                return;
            }

            const validMessages = parsed.filter(
                (message): message is ChatMessage => {
                    if (!message || typeof message !== "object") {
                        return false;
                    }

                    const candidate = message as Partial<ChatMessage>;

                    return (
                        (candidate.role === "user" ||
                            candidate.role === "assistant" ||
                            candidate.role === "system") &&
                        typeof candidate.content === "string" &&
                        candidate.content.trim().length > 0
                    );
                }
            );

            setMessages(validMessages);
        } catch (error) {
            console.error(
                "[Chat History] Failed to load history:",
                error
            );

            localStorage.removeItem("chat-history");
        }
    }, []);

    // -------------------------------------------------------------------------
    // Save chat history
    // -------------------------------------------------------------------------

    useEffect(() => {
        if (messages.length === 0) return;

        const timer = setTimeout(() => {
            localStorage.setItem(
                "chat-history",
                JSON.stringify(messages)
            );
        }, 800);

        return () => clearTimeout(timer);
    }, [messages]);

    // -------------------------------------------------------------------------
    // Clear chat
    // -------------------------------------------------------------------------

    const clearChat = () => {
        if (!window.confirm("Clear chat history?")) return;

        setMessages([]);
        setInput("");
        setError(null);
        setProviderInfo({});

        localStorage.removeItem("chat-history");

        inputRef.current?.focus();
    };

    // -------------------------------------------------------------------------
    // Send message
    // -------------------------------------------------------------------------

    const sendMessage = async (text?: string) => {
        const content = (text ?? input).trim();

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
            {
                id: assistantId,
                role: "assistant",
                content: "",
                ts: Date.now(),
            },
        ]);

        try {
            // -----------------------------------------------------------------
            // Prepare messages for API
            // -----------------------------------------------------------------

            const payloadMessages = updatedMessages
                .filter(
                    (msg) =>
                        (msg.role === "user" ||
                            msg.role === "assistant" ||
                            msg.role === "system") &&
                        typeof msg.content === "string" &&
                        msg.content.trim().length > 0
                )
                .map((msg) => ({
                    role: msg.role,
                    content: msg.content.trim(),
                }));

            if (payloadMessages.length === 0) {
                throw new Error("No valid messages to send.");
            }

            // -----------------------------------------------------------------
            // API request
            // -----------------------------------------------------------------

            const res = await fetch("/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    messages: payloadMessages,
                }),
            });

            // -----------------------------------------------------------------
            // Handle API errors
            // -----------------------------------------------------------------

            if (!res.ok) {
                let errorMessage = `Request failed (${res.status}).`;

                try {
                    const data: ApiErrorResponse = await res.json();

                    if (typeof data.error === "string") {
                        errorMessage = data.error;
                    } else if (typeof data.message === "string") {
                        errorMessage = data.message;
                    }
                } catch {
                    // Response wasn't JSON.
                }

                switch (res.status) {
                    case 400:
                        errorMessage =
                            errorMessage ||
                            "The message sent to the AI service was invalid.";
                        break;

                    case 429:
                        errorMessage =
                            "Too many requests. Please wait a moment and try again.";
                        break;

                    case 500:
                        errorMessage =
                            "Something went wrong on the server. Please try again.";
                        break;

                    case 503:
                        errorMessage =
                            "The AI service is temporarily unavailable. Please try again later.";
                        break;

                    default:
                        break;
                }

                throw new Error(errorMessage);
            }

            // -----------------------------------------------------------------
            // Provider information
            // -----------------------------------------------------------------

            const provider =
                res.headers.get("X-AI-Provider") || undefined;

            const model =
                res.headers.get("X-AI-Model") || undefined;

            setProviderInfo({
                provider,
                model,
            });

            // -----------------------------------------------------------------
            // Get response stream
            // -----------------------------------------------------------------

            const reader = res.body?.getReader();

            if (!reader) {
                throw new Error(
                    "No response stream received from the AI service."
                );
            }

            const decoder = new TextDecoder();

            let buffer = "";

            // -----------------------------------------------------------------
            // Read streamed response
            // -----------------------------------------------------------------

            while (true) {
                const { done, value } = await reader.read();

                if (done) break;

                buffer += decoder.decode(value, {
                    stream: true,
                });

                setMessages((prev) =>
                    prev.map((message) =>
                        message.id === assistantId
                            ? {
                                ...message,
                                content: buffer,
                            }
                            : message
                    )
                );
            }

            // -----------------------------------------------------------------
            // Flush remaining decoder content
            // -----------------------------------------------------------------

            buffer += decoder.decode();

            setMessages((prev) =>
                prev.map((message) =>
                    message.id === assistantId
                        ? {
                            ...message,
                            content: buffer,
                        }
                        : message
                )
            );

            // -----------------------------------------------------------------
            // Handle an empty AI response
            // -----------------------------------------------------------------

            if (!buffer.trim()) {
                throw new Error(
                    "The AI service returned an empty response."
                );
            }
        } catch (err: unknown) {
            console.error("[Chat Error]", err);

            let errorMessage =
                "Something went wrong while contacting the AI service.";

            if (err instanceof Error) {
                errorMessage = err.message;

                // More user-friendly messages for common errors.
                if (err.message.includes("quota")) {
                    errorMessage =
                        "The AI service quota has been exceeded. Please try again later.";
                } else if (err.message.includes("balance")) {
                    errorMessage =
                        "The AI provider is temporarily unavailable due to a balance issue.";
                } else if (
                    err.message.includes("No endpoints") ||
                    err.message.includes("does not exist")
                ) {
                    errorMessage =
                        "The selected AI model is currently unavailable.";
                } else if (
                    err.message.includes("429") ||
                    err.message.toLowerCase().includes("too many requests")
                ) {
                    errorMessage =
                        "Too many requests. Please wait a moment and try again.";
                } else if (
                    err.message.includes("503") ||
                    err.message.toLowerCase().includes("temporarily unavailable")
                ) {
                    errorMessage =
                        "The AI service is temporarily unavailable. Please try again later.";
                }
            }

            setError(errorMessage);

            // Remove the empty/failed assistant message.
            setMessages((prev) =>
                prev.filter(
                    (message) => message.id !== assistantId
                )
            );
        } finally {
            // IMPORTANT:
            // There is NO automatic retry here.
            setIsLoading(false);
            inputRef.current?.focus();
        }
    };

    // -------------------------------------------------------------------------
    // Regenerate last response
    // -------------------------------------------------------------------------

    const handleRegenerate = () => {
        if (isLoading) return;

        const lastUserMessage = [...messages]
            .reverse()
            .find((message) => message.role === "user");

        if (!lastUserMessage) return;

        sendMessage(lastUserMessage.content);
    };

    // -------------------------------------------------------------------------
    // Render
    // -------------------------------------------------------------------------

    return (
        <div className="flex flex-col h-screen w-full bg-slate-50 dark:bg-slate-900">
            <ChatHeader />

            {/* Messages */}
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
                                onCopy={(text) =>
                                    navigator.clipboard
                                        .writeText(text)
                                        .catch(console.error)
                                }
                            />

                            {/* Error */}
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

            {/* Input */}
            <div className="border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 sticky bottom-0 z-50">
                <div className="mx-auto max-w-4xl px-3 sm:px-4 py-3 flex items-center gap-2">
                    {/* Clear chat */}
                    {messages.length > 0 && (
                        <button
                            onClick={clearChat}
                            title="Clear chat"
                            disabled={isLoading}
                            className="p-2 sm:p-3 bg-slate-100 dark:bg-slate-800 text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 rounded-full hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors shrink-0 hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <Trash2
                                size={20}
                                className="sm:size-5"
                            />
                        </button>
                    )}

                    {/* Input */}
                    <div className="grow min-w-0">
                        <ChatInput
                            input={input}
                            setInput={setInput}
                            isLoading={isLoading}
                            onSend={() => sendMessage()}
                            onRegenerate={handleRegenerate}
                            inputRef={inputRef}
                            hasMessages={messages.length > 0}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}