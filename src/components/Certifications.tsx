"use client";

import { motion } from "framer-motion";
import { Shield } from "lucide-react";

interface Certification {
    name: string;
    issuer: string;
    description: string;
    logo: string;
    transparentBg?: boolean;
}

const certifications: Certification[] = [
    {
        name: "eMAPT",
        issuer: "INE Security (eLearnSecurity)",
        description: "Mobile Application Penetration Tester — validates expertise in Android and iOS application security testing.",
        logo: "",
    },
];

export default function Certifications() {
    return (
        <section id="certifications" className="py-24 px-4 md:px-10 bg-black">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <div className="h-[1px] w-8 bg-primary/60" />
                        <span className="text-sm font-medium text-primary tracking-wider uppercase">Credentials</span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Certifications</h2>
                    <p className="text-muted-foreground max-w-md">
                        Professional credentials that validate my expertise in offensive security.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 gap-4">
                    {certifications.map((cert, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="p-6 md:p-8 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-primary/30 transition-all group"
                        >
                            <div className="flex items-start gap-5">
                                <div className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0 bg-primary/15 text-primary group-hover:bg-primary group-hover:text-black transition-colors">
                                    <Shield className="w-7 h-7" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-xl md:text-2xl font-bold mb-1 group-hover:text-primary transition-colors">{cert.name}</h3>
                                    <p className="text-primary/80 font-medium text-sm mb-3">{cert.issuer}</p>
                                    <p className="text-muted-foreground text-sm leading-relaxed">{cert.description}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
