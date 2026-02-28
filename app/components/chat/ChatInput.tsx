"use client";

import { RotateCw, Send } from "lucide-react";
import { RefObject, KeyboardEvent } from "react";

interface Props {
    input: string;
    setInput: (v: string) => void;
    isLoading: boolean;
    onSend: () => void;
    onRegenerate: () => void;
    inputRef: RefObject<HTMLTextAreaElement | null>;
    hasMessages: boolean;
}

export default function ChatInput({
    input,
    setInput,
    isLoading,
    onSend,
    onRegenerate,
    inputRef,
    hasMessages,
}: Props) {
    const isMobile =
        typeof window !== "undefined" &&
        /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
        if (isLoading) return;

        // On mobile: Enter always creates new line
        if (isMobile) return;

        // Desktop behavior
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            if (input.trim()) {
                onSend();
            }
        }
    };

    return (
        <div className="border-t p-4 bg-white dark:bg-slate-900">
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    if (input.trim()) {
                        onSend();
                    }
                }}
                className="flex gap-3 items-end"
            >
                {hasMessages && (
                    <button
                        type="button"
                        onClick={onRegenerate}
                        disabled={isLoading}
                        className="p-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:cursor-pointer"
                    >
                        <RotateCw className="w-5 h-5" />
                    </button>
                )}

                <textarea
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    rows={1}
                    placeholder="Ask about Favour's experience..."
                    disabled={isLoading}
                    className="flex-1 resize-none px-5 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-500 text-sm shadow-inner"
                />

                <button
                    type="submit"
                    disabled={isLoading || !input.trim()}
                    className="px-6 py-3 rounded-xl font-medium bg-linear-to-r from-blue-500 to-blue-700 text-white shadow-md hover:opacity-90 disabled:opacity-50 transition-all flex items-center gap-2 hover:cursor-pointer"
                >
                    <Send className="w-4 h-4" />
                    Send
                </button>
            </form>
        </div>
    );
}