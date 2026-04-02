import { Sparkles, User, Clock } from "lucide-react";

export default function ChatHeader() {
    return (
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 pt-16 md:pt-20 bg-linear-to-r from-slate-900 to-slate-950 border-b border-slate-700">

            {/* Left Section - Profile */}
            <div className="flex items-center gap-4 w-full sm:w-auto">
                <div className="relative shrink-0">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-linear-to-br from-teal-400 to-cyan-500 flex items-center justify-center shadow-lg shadow-teal-500/20">
                        <Sparkles className="w-6 h-6 sm:w-7 sm:h-7 text-slate-950" />
                    </div>
                    {/* Online Status Indicator */}
                    <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-emerald-500 rounded-full border-[3px] border-slate-900"></div>
                </div>

                <div className="flex flex-col min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                        <h2 className="font-semibold text-lg sm:text-xl tracking-tight text-white">
                            Favour Dumkwu
                        </h2>
                        <span className="text-xs px-2.5 py-1 bg-teal-500/10 text-teal-400 rounded-md font-medium whitespace-nowrap">
                            AI Assistant
                        </span>
                    </div>

                    <p className="text-sm text-slate-400 flex items-center gap-1.5 mt-0.5 leading-tight">
                        <User className="w-4 h-4 shrink-0 mt-0.5" />
                        <span className="line-clamp-2">
                            Ask me anything about my journey, projects, skills, or availability
                        </span>
                    </p>
                </div>
            </div>

            {/* Right Section - Status */}
            <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-400 w-full sm:w-auto justify-end sm:justify-start mt-2 sm:mt-0">
                <div className="flex items-center gap-1.5 bg-slate-800 px-4 py-1.5 rounded-full border border-slate-700 whitespace-nowrap">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                    <span>Always Online</span>
                </div>

                <div className="flex sm:flex items-center gap-1.5 bg-slate-800/70 px-4 py-1.5 rounded-full whitespace-nowrap">
                    <Clock className="w-4 h-4" />
                    <span>Powered by real experience</span>
                </div>
            </div>
        </div>
    );
}