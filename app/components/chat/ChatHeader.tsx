import { Sparkles } from "lucide-react";

export default function ChatHeader() {
    return (
        <div className="flex items-center justify-between p-5 border-b border-slate-200 dark:border-slate-700 bg-gradient-to-r from-slate-500 to-slate-600 text-white">
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-indigo-500 flex items-center justify-center">
                    <Sparkles className="w-6 h-6" />
                </div>
                <div>
                    <h2 className="font-semibold text-lg">Favour&apos;s AI Assistant</h2>
                    <p className="text-sm opacity-90">
                        Ask about projects, experience, or availability
                    </p>
                </div>
            </div>
            <span className="text-xs opacity-80">Online • Powered by Favourite</span>
        </div>
    );
}
