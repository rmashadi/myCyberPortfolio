"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";

const roles = [
    "Security Engineer",
    "Penetration Tester",
    "Bug Hunter",
    "Reverse Engineer",
];

function TypingEffect() {
    const [roleIndex, setRoleIndex] = useState(0);
    const [text, setText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const current = roles[roleIndex];
        const speed = isDeleting ? 40 : 80;

        if (!isDeleting && text === current) {
            const pause = setTimeout(() => setIsDeleting(true), 2000);
            return () => clearTimeout(pause);
        }

        if (isDeleting && text === "") {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
            return;
        }

        const timer = setTimeout(() => {
            setText(isDeleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1));
        }, speed);

        return () => clearTimeout(timer);
    }, [text, isDeleting, roleIndex]);

    return (
        <span className="text-primary">
            {text}
            <span className="animate-pulse">|</span>
        </span>
    );
}

export default function Hero() {
    return (
        <section className="min-h-screen flex flex-col justify-center px-4 md:px-10 pt-20 pb-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] -z-10" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-900/20 rounded-full blur-[120px] -z-10" />

            <div className="max-w-5xl mx-auto w-full">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="flex items-center gap-3 mb-6">
                        <div className="h-[1px] w-12 bg-primary/60" />
                        <span className="text-sm font-medium text-primary tracking-wider uppercase">
                            Hello, I&apos;m
                        </span>
                    </div>

                    <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[0.9] mb-4">
                        R Handika
                    </h1>

                    <h2 className="text-2xl md:text-4xl font-medium mb-8 h-[1.3em]">
                        <TypingEffect />
                    </h2>

                    <p className="text-lg md:text-xl text-muted-foreground max-w-md mb-10 leading-relaxed">
                        I break things — so you don&apos;t have to worry about someone else doing it first.
                    </p>

                    <div className="flex flex-wrap gap-4 mb-16">
                        <Link
                            href="#projects"
                            className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-black rounded-full font-semibold hover:bg-primary/90 transition-colors"
                        >
                            View My Work
                            <ArrowUpRight className="w-4 h-4" />
                        </Link>
                        <Link
                            href="/cv.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/20 rounded-full font-medium hover:bg-white/5 transition-colors"
                        >
                            Download CV
                            <Download className="w-4 h-4" />
                        </Link>
                    </div>

                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                            Available for projects
                        </div>
                        <span className="text-white/20">|</span>
                        <span>Indonesia</span>
                    </div>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
            >
                <Link href="#about" className="text-muted-foreground hover:text-white transition-colors">
                    <ArrowDown className="w-5 h-5 animate-bounce" />
                </Link>
            </motion.div>
        </section>
    );
}
