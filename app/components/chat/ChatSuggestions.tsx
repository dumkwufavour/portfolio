"use client";

import { motion } from "framer-motion";
import { User, Award, FolderOpen, Sparkles, ArrowRight } from "lucide-react";

interface Props {
    onSelect: (prompt: string) => void;
}

const SUGGESTIONS = [
    {
        icon: User,
        title: "Who is Favour?",
        prompt: "Tell me about Favour's background, mechatronics journey, and professional experience",
        color: "text-teal-500"
    },
    {
        icon: Award,
        title: "Technical Skills",
        prompt: "What are Favour's strongest skills across software engineering, cloud, data science, DevOps, and mechatronics?",
        color: "text-cyan-500"
    },
    {
        icon: FolderOpen,
        title: "Recent Projects",
        prompt: "Can you show me Favour's most recent or impactful projects in data, backend, and automation?",
        color: "text-violet-500"
    },
    {
        icon: Sparkles,
        title: "Why Work With Favour?",
        prompt: "Why should someone hire or collaborate with Favour? What makes him stand out?",
        color: "text-amber-500"
    },
];

export default function ChatSuggestions({ onSelect }: Props) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-10 sm:py-14 bg-slate-50 dark:bg-slate-900"
        >
            {/* Icon Only Header */}
            <div className="mb-8 sm:mb-12">
                <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-linear-to-br from-teal-500 to-cyan-500 shadow-lg">
                    <Sparkles className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                </div>
            </div>

            <div className="w-full max-w-2xl">
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-5 px-1 text-center sm:text-left">
                    Quick starting points:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    {SUGGESTIONS.map((suggestion, idx) => {
                        const Icon = suggestion.icon;
                        return (
                            <motion.button
                                key={idx}
                                type="button"
                                whileHover={{ scale: 1.02, y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => onSelect(suggestion.prompt)}
                                className="group flex items-start gap-4 p-5 sm:p-6 rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-teal-300 dark:hover:border-teal-600 hover:shadow-xl transition-all duration-300 text-left cursor-pointer active:scale-[0.985]"
                            >
                                {/* Icon */}
                                <div className={`mt-1 p-3 rounded-2xl bg-slate-100 dark:bg-slate-700 group-hover:bg-teal-50 dark:group-hover:bg-teal-950 transition-colors shrink-0`}>
                                    <Icon className={`w-5 h-5 ${suggestion.color}`} />
                                </div>

                                {/* Text Content */}
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-semibold text-base sm:text-lg text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors mb-1.5">
                                        {suggestion.title}
                                    </h3>
                                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                                        {suggestion.prompt}
                                    </p>
                                </div>

                                {/* Arrow */}
                                <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-teal-500 mt-1.5 opacity-0 group-hover:opacity-100 transition-all shrink-0" />
                            </motion.button>
                        );
                    })}
                </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-500 mt-10 text-center px-4">
                Or simply type your own question below. I&apos;m happy to help
            </p>
        </motion.div>
    );
}