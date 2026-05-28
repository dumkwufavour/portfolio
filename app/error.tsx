"use client";

import Link from "next/link";
import { RefreshCw } from "lucide-react";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    console.error(error);

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-black px-6 text-white">
            <div className="max-w-lg text-center">
                <h1 className="text-5xl font-bold">
                    Server Error
                </h1>

                <p className="mt-4 text-gray-400">
                    Something unexpected happened while loading this page.
                </p>

                <div className="mt-8 flex justify-center gap-4">
                    <button
                        onClick={() => reset()}
                        className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-black"
                    >
                        <RefreshCw className="h-4 w-4" />
                        Retry
                    </button>

                    <Link
                        href="/"
                        className="rounded-xl border border-white/20 px-5 py-3"
                    >
                        Home
                    </Link>
                </div>
            </div>
        </div>
    );
}