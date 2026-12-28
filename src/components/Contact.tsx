"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { FaLinkedin, FaGithub, FaMedium } from "react-icons/fa";
import { SiX } from "react-icons/si";

const socials = [
    { name: "LinkedIn", href: "https://www.linkedin.com/in/mashan-id/", icon: <FaLinkedin className="w-5 h-5" /> },
    { name: "GitHub", href: "https://github.com/rmashadi", icon: <FaGithub className="w-5 h-5" /> },
    { name: "X", href: "https://x.com/_d4r4hb1rv", icon: <SiX className="w-4 h-4" /> },
    { name: "Medium", href: "https://medium.com/@darahbiru", icon: <FaMedium className="w-5 h-5" /> },
];

export default function Contact() {
    return (
        <section id="contact" className="py-24 px-4 md:px-10 bg-zinc-950/50 min-h-[80vh] flex flex-col justify-between">
            <div className="max-w-7xl mx-auto w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <div className="h-[1px] w-8 bg-primary/60" />
                        <span className="text-sm font-medium text-primary tracking-wider uppercase">Contact</span>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-bold mb-6">
                        Let&apos;s work <span className="text-primary">together</span>
                    </h2>
                    <p className="text-muted-foreground max-w-lg mb-10 text-lg">
                        Interested in security testing, collaboration, or just want to connect?
                        Feel free to reach out.
                    </p>

                    <div className="flex flex-wrap gap-3">
                        <Link
                            href="https://www.linkedin.com/in/mashan-id/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-black rounded-full font-semibold hover:bg-primary/90 transition-colors"
                        >
                            Get in touch
                            <ArrowUpRight className="w-4 h-4" />
                        </Link>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-wrap gap-3 mb-16"
                >
                    {socials.map((social, index) => (
                        <Link
                            key={index}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-primary/30 hover:bg-white/[0.05] transition-all text-muted-foreground hover:text-white min-h-[44px] touch-manipulation"
                        >
                            {social.icon}
                            <span className="text-sm font-medium">{social.name}</span>
                        </Link>
                    ))}
                </motion.div>
            </div>

            <div className="max-w-7xl mx-auto w-full">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="border-t border-white/[0.06] pt-10"
                >
                    <div className="flex flex-col md:flex-row justify-between items-end gap-10">
                        <div>
                            <p className="text-muted-foreground mb-2 text-sm">breaking things to make them stronger</p>
                            <p className="text-[10vw] md:text-[8vw] leading-none font-bold tracking-tighter text-white flex overflow-hidden py-4">
                                {"Handika".split("").map((letter, index) => (
                                    <motion.span
                                        key={index}
                                        initial={{ y: 0 }}
                                        animate={{ y: [0, -15, 0] }}
                                        transition={{
                                            duration: 2.5,
                                            ease: "easeInOut",
                                            repeat: Infinity,
                                            delay: index * 0.12,
                                        }}
                                        className="inline-block hover:text-primary transition-colors"
                                    >
                                        {letter}
                                    </motion.span>
                                ))}
                                <motion.span
                                    initial={{ y: 0 }}
                                    animate={{ y: [0, -15, 0] }}
                                    transition={{
                                        duration: 2.5,
                                        ease: "easeInOut",
                                        repeat: Infinity,
                                        delay: 7 * 0.12,
                                    }}
                                    className="inline-block text-primary"
                                >
                                    .
                                </motion.span>
                            </p>
                        </div>

                        <p className="text-xs text-white/20 mb-4">
                            &copy; {new Date().getFullYear()} R Handika
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
