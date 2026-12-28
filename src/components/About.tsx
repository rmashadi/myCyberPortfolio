"use client";

import { motion } from "framer-motion";
import { Globe, Smartphone, Server, Search } from "lucide-react";

const specializations = [
    {
        icon: <Globe className="w-6 h-6" />,
        title: "Web App Security",
        description: "OWASP-based assessments on critical infrastructure and e-government systems.",
    },
    {
        icon: <Smartphone className="w-6 h-6" />,
        title: "Mobile Security",
        description: "Android & iOS penetration testing, reverse engineering, and runtime manipulation.",
    },
    {
        icon: <Server className="w-6 h-6" />,
        title: "Adversary Simulation",
        description: "Red team operations and attack simulation for enterprise environments.",
    },
    {
        icon: <Search className="w-6 h-6" />,
        title: "Bug Bounty",
        description: "Active researcher on HackerOne, Bugcrowd, YesWeHack, and Google VRP.",
    },
];

export default function About() {
    return (
        <section id="about" className="py-24 px-4 md:px-10 bg-zinc-950/50">
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <div className="h-[1px] w-8 bg-primary/60" />
                            <span className="text-sm font-medium text-primary tracking-wider uppercase">About</span>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">
                            Offensive by <span className="text-primary">nature</span>
                        </h2>
                        <div className="space-y-4 text-muted-foreground leading-relaxed">
                            <p>
                                eMAPT-certified Security Engineer with 4+ years breaking into web apps,
                                mobile apps, and everything in between. Worked across government,
                                finance, healthcare, and retail sectors.
                            </p>
                            <p>
                                When I&apos;m not on an engagement, you&apos;ll find me hunting bugs
                                on global platforms or reversing something that wasn&apos;t meant to be reversed.
                            </p>
                        </div>

                        <div className="flex gap-8 mt-8 pt-8 border-t border-white/10">
                            <div>
                                <p className="text-3xl font-bold text-primary">4+</p>
                                <p className="text-sm text-muted-foreground">Years</p>
                            </div>
                            <div className="w-[1px] bg-white/10" />
                            <div>
                                <p className="text-3xl font-bold text-white">eMAPT</p>
                                <p className="text-sm text-muted-foreground">Certified</p>
                            </div>
                            <div className="w-[1px] bg-white/10" />
                            <div>
                                <p className="text-3xl font-bold text-white">4</p>
                                <p className="text-sm text-muted-foreground">Platforms</p>
                            </div>
                        </div>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {specializations.map((spec, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-primary/30 hover:bg-white/[0.05] transition-all group"
                            >
                                <div className="p-2.5 bg-primary/10 rounded-xl w-fit mb-4 text-primary group-hover:bg-primary group-hover:text-black transition-colors">
                                    {spec.icon}
                                </div>
                                <h3 className="font-semibold mb-2">{spec.title}</h3>
                                <p className="text-sm text-muted-foreground leading-relaxed">{spec.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
