"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Loading from "./loading";

export default function RootLayoutClient({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    const [booting, setBooting] = useState(true);
    const [fadeOut, setFadeOut] = useState(false);

    // scroll to top on route change
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, [pathname]);

    // 🔥 global boot loading (first load only)
    useEffect(() => {
        const t1 = setTimeout(() => {
            setFadeOut(true);
        }, 1200);

        const t2 = setTimeout(() => {
            setBooting(false);
        }, 1600);

        return () => {
            clearTimeout(t1);
            clearTimeout(t2);
        };
    }, []);

    // 🔥 GLOBAL LOADING SCREEN (FIRST LOAD)
    if (booting) {
        return (
            <div
                className={`transition-opacity duration-500 ${fadeOut ? "opacity-0" : "opacity-100"
                    }`}
            >
                <Loading />
            </div>
        );
    }

    return (
        <motion.div
            key={pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
                duration: 0.35,
                ease: [0.4, 0, 0.2, 1],
            }}
            className="min-h-screen flex flex-col bg-slate-950 text-white"
        >
            <Navbar />

            <main className="grow">{children}</main>

            <Footer />
        </motion.div>
    );
}