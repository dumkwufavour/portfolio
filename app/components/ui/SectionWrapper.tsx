import React from "react";

type SectionWrapperProps = {
    children: React.ReactNode;
    className?: string;
    withGrid?: boolean;
    withGlow?: boolean;
};

export default function SectionWrapper({
    children,
    className = "",
    withGrid = true,
    withGlow = true,
}: SectionWrapperProps) {
    return (
        <section
            className={`relative overflow-hidden bg-slate-950 text-white py-20 px-6 ${className}`}
        >
            {/* Glow blobs */}
            {withGlow && (
                <>
                    <div className="pointer-events-none absolute left-0 top-0 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
                    <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
                </>
            )}

            {/* Grid */}
            {withGrid && (
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-size-[60px_60px]" />
            )}

            {/* Content */}
            <div className="relative z-10">{children}</div>
        </section>
    );
}