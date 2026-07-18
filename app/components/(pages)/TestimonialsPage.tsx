"use client";

import { testimonials } from "@/utils/testimonial";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

export default function TestimonialsPage() {
    return (
        <main className="min-h-screen bg-slate-950 text-white px-6 py-20 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.06)_1px,transparent_2px)] bg-size-[32px_32px] pointer-events-none">
            <div className="max-w-7xl mx-auto">

                {/* HEADER */}
                <motion.div
                    id="testimonials"
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-5xl md:text-6xl font-bold bg-linear-to-r from-cyan-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">
                        What People Say
                    </h1>

                    <p className="text-slate-400 mt-4 max-w-2xl mx-auto text-lg">
                        Feedback from collaborators across engineering, data, and product teams
                        who have worked with me on real-world systems and platforms.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
                    {testimonials.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className={`rounded-3xl border border-white/10 p-6 ${item.customBg}`}
                            >

                                {/* Header */}
                                <div className="flex justify-between items-center mb-2">
                                    <Icon size={28} />

                                    {item.featured && (
                                        <span className="text-xs px-2 py-1 rounded-full bg-cyan-500/20 text-cyan-300">
                                            Featured
                                        </span>
                                    )}
                                </div>

                                <div className="flex items-center gap-6 mb-6">

                                    {/* Image */}
                                    {item.image && (
                                        <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-cyan-400/30 shadow-lg shrink-0">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    )}

                                    {/* Info */}
                                    <div>
                                        <h3 className="font-semibold py-2">{item.name}</h3>
                                        <p className="text-sm text-slate-400">{item.role}</p>
                                        <p className="text-sm text-cyan-300">{item.company}</p>
                                    </div>
                                </div>

                                {/* Quote */}
                                <div className="text-slate-300 leading-relaxed text-[15px] max-w-md space-y-4 mb-4">
                                    {item.paragraphs.map((p, i) => (
                                        <p key={i}>{p}</p>
                                    ))}
                                </div>

                                {/* Rating */}
                                <div className="flex gap-1 mb-4">
                                    {Array.from({ length: 5 }).map((_, i) => {
                                        const rating = item.rating;

                                        const fullStar = i + 1 <= Math.floor(rating);
                                        const halfStar = rating % 1 !== 0 && i + 1 === Math.ceil(rating);

                                        return (
                                            <div key={i} className="relative">
                                                {/* empty star */}
                                                <Star size={14} className="text-slate-600" />

                                                {/* full star */}
                                                {fullStar && (
                                                    <Star
                                                        size={14}
                                                        className="absolute top-0 left-0 text-yellow-400 fill-yellow-400"
                                                    />
                                                )}

                                                {/* half star */}
                                                {halfStar && (
                                                    <div className="absolute top-0 left-0 overflow-hidden w-1/2">
                                                        <Star
                                                            size={14}
                                                            className="text-yellow-400 fill-yellow-400"
                                                        />
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-2 mt-4">
                                    {item.tags.map((tag, i) => (
                                        <span
                                            key={i}
                                            className="text-xs px-2 py-1 bg-white/10 rounded-full"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                            </motion.div>
                        );
                    })}
                </div>

            </div>
        </main>
    );
}