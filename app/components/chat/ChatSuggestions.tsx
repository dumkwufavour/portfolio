"use client";

import { motion } from "framer-motion";
import { Sparkles, Code, Briefcase, MessageCircle } from "lucide-react";

interface Props {
    onSelect: (prompt: string) => void;
}

const SUGGESTIONS = [
    {
        title: "Who is Favour?",
        prompt: "Tell me about Favour's background and experience",
    },
    {
        title: "Favour's skills",
        prompt: "What are Favour's strongest technical skills?",
    },
    {
        title: "Favour's projects",
        prompt: "What projects have Favour worked on recently?",
    },
    {
        title: "Hire Favour",
        prompt: "Why should someone hire Favour?",
    },
];


export default function ChatSuggestions({ onSelect }: Props) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex-1 flex flex-col items-center justify-center px-6 bg-slate-50 dark:bg-slate-900"
        >
            <h2 className="text-2xl font-semibold mb-2">
                How can I help today?
            </h2>
            <p className="text-slate-500 mb-8 text-center max-w-md">
                Choose a suggestion below or ask your own question.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl">
                {SUGGESTIONS.map((s, idx) => (
                    <motion.button
                        key={idx}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => onSelect(s.prompt)}
                        className="flex items-start gap-4 p-5 rounded-2xl border border-blue-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:shadow-lg transition-all text-left hover:cursor-pointer"
                    >

                        <div>
                            <h3 className="font-medium">{s.title}</h3>
                            <p className="text-sm text-slate-500 mt-1">
                                {s.prompt}
                            </p>
                        </div>
                    </motion.button>
                ))}
            </div>
        </motion.div>
    );
}
