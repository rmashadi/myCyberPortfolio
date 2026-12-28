"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
    {
        company: "Peruri",
        role: "Security Engineer",
        period: "May 2026 — Present",
        location: "Jakarta, Indonesia",
    },
    {
        company: "HackerKamp150 — SysBraykr",
        role: "Security Engineer Training",
        period: "Jan 2026 — Apr 2026",
        location: "Yogyakarta, Indonesia",
    },
    {
        company: "Diskominfo Sleman",
        role: "Security Engineer",
        period: "Jul 2024 — Dec 2025",
        location: "Yogyakarta, Indonesia",
    },
    {
        company: "Sysbraykr",
        role: "Security Engineer",
        period: "Jan 2022 — Mar 2024",
        location: "Yogyakarta, Indonesia",
    },
];

export default function Experience() {
    return (
        <section id="experience" className="py-24 px-4 md:px-10 bg-zinc-950/50">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <div className="h-[1px] w-8 bg-primary/60" />
                        <span className="text-sm font-medium text-primary tracking-wider uppercase">Career</span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Experience</h2>
                    <p className="text-muted-foreground max-w-md">
                        Places I&apos;ve broken into — legally.
                    </p>
                </motion.div>

                <div className="relative">
                    <motion.div
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="absolute left-0 md:left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent origin-top"
                    />

                    <div className="space-y-4">
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.15, duration: 0.5 }}
                                className="relative pl-6 md:pl-12 group"
                            >
                                <motion.div
                                    initial={{ scale: 0 }}
                                    whileInView={{ scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.15 + 0.3, type: "spring", stiffness: 200 }}
                                    className="absolute -left-[7px] md:left-[9px] top-6 md:top-7 w-4 h-4 rounded-full bg-primary shadow-lg shadow-primary/50 group-hover:scale-125 transition-transform"
                                >
                                    <div className="absolute inset-0 rounded-full bg-primary opacity-0 group-hover:animate-ping group-hover:opacity-75" />
                                </motion.div>

                                <motion.div
                                    whileHover={{ x: 4 }}
                                    transition={{ duration: 0.2 }}
                                    className="p-5 md:p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-primary/30 hover:bg-white/[0.05] transition-all"
                                >
                                    <div className="flex items-start gap-3 md:gap-4">
                                        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-primary/15 text-primary">
                                            <Briefcase className="w-5 h-5" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-primary transition-colors">
                                                {exp.role}
                                            </h3>
                                            <p className="text-primary/80 font-medium text-sm">{exp.company}</p>
                                            <div className="flex flex-wrap gap-x-3 text-muted-foreground text-xs mt-1.5">
                                                <span>{exp.period}</span>
                                                <span className="text-white/20">&bull;</span>
                                                <span>{exp.location}</span>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
