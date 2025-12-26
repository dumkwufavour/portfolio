import { Sparkles } from "lucide-react";

export default function ChatHeader() {
    return (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 p-4 pt-16 md:pt-20 bg-slate-900 text-white dark:border-b dark:border-slate-700">
            {/* Left Section */}
            <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-indigo-500 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>

                <div className="flex-1 min-w-0 flex flex-col items-center sm:items-start text-center sm:text-left">
                    <h2 className="font-semibold text-base sm:text-lg truncate">
                        Favour&apos;s AI Assistant
                    </h2>
                    <p className="text-sm sm:text-base opacity-90 truncate">
                        Ask about projects, experience, or availability
                    </p>
                </div>
            </div>

            {/* Right Section */}
            <span className="text-xs sm:text-sm opacity-80 whitespace-nowrap mt-2 sm:mt-0">
                Online • Powered by Favourite
            </span>
        </div>
    );
}
