"use client";

import { RotateCw, Send } from "lucide-react";
import { RefObject } from "react";

interface Props {
    input: string;
    setInput: (v: string) => void;
    isLoading: boolean;
    onSend: () => void;
    onRegenerate: () => void;
    inputRef: RefObject<HTMLInputElement | null>;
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
    return (
        <div className="border-t p-4 bg-white dark:bg-slate-900">
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    onSend();
                }}
                className="flex gap-3"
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

                <input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about Favour's experience..."
                    className="flex-1 px-5 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-500 text-sm shadow-inner"
                    disabled={isLoading}
                />

                <button
                    type="submit"
                    disabled={isLoading || !input.trim()}
                    className="px-6 py-3 rounded-xl font-medium bg-gradient-to-r from-blue-200 to-blue-700 text-white shadow-md hover:from-blue-700 hover:to-blue-200 disabled:opacity-50 transition-all flex items-center gap-2 hover:cursor-pointer"
                >
                    <Send className="w-4 h-4" />
                    Send
                </button>
            </form>
        </div>
    );
}
