"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
    {
        company: "PERURI",
        role: "Penetration Tester",
        period: "Present",
        location: "Jakarta, Indonesia",
        logo: "",
        responsibilities: [
            "Conduct penetration testing on web applications, mobile apps, and network infrastructure",
            "Perform vulnerability assessments and produce detailed remediation reports",
            "Collaborate with development teams to ensure secure coding practices",
        ],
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
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 flex items-center gap-4">
                        Experience
                    </h2>
                    <p className="text-muted-foreground max-w-md">
                        My professional journey in the cybersecurity landscape.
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

                    <div className="space-y-6 md:space-y-8">
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2, duration: 0.5 }}
                                className="relative pl-6 md:pl-12 group"
                            >
                                <motion.div
                                    initial={{ scale: 0 }}
                                    whileInView={{ scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.2 + 0.3, type: "spring", stiffness: 200 }}
                                    className="absolute -left-[7px] md:left-[9px] top-6 md:top-8 w-4 h-4 rounded-full bg-primary shadow-lg shadow-primary/50 group-hover:scale-125 transition-transform"
                                >
                                    <div className="absolute inset-0 rounded-full bg-primary opacity-0 group-hover:animate-ping group-hover:opacity-75" />
                                </motion.div>

                                <motion.div
                                    whileHover={{ x: 4 }}
                                    transition={{ duration: 0.2 }}
                                    className="p-5 md:p-7 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-primary/30 hover:bg-white/[0.05] transition-all"
                                >
                                    <div className="flex flex-col gap-4">
                                        <div className="flex items-start gap-3 md:gap-4">
                                            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center overflow-hidden shrink-0 bg-primary/15 text-primary">
                                                <Briefcase className="w-5 h-5 md:w-6 md:h-6" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h3 className="text-lg md:text-2xl font-bold text-white group-hover:text-primary transition-colors leading-tight">
                                                    {exp.role}
                                                </h3>
                                                <p className="text-primary font-medium text-sm md:text-base">{exp.company}</p>
                                            </div>
                                        </div>

                                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-muted-foreground text-xs md:text-sm pl-0 md:pl-14">
                                            <p className="font-medium">{exp.period}</p>
                                            <p className="text-white/20">&bull;</p>
                                            <p>{exp.location}</p>
                                        </div>

                                        {exp.responsibilities && (
                                            <ul className="pl-0 md:pl-14 space-y-2 mt-1">
                                                {exp.responsibilities.map((resp, i) => (
                                                    <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                                                        <span className="text-primary mt-1.5 shrink-0">&#8250;</span>
                                                        {resp}
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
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
