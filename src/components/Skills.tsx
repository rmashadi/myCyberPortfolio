"use client";

import { motion } from "framer-motion";
import { FaPython, FaDocker, FaLinux } from "react-icons/fa";
import { SiGnubash, SiKalilinux, SiWireshark, SiBurpsuite, SiMetasploit, SiOwasp, SiJavascript } from "react-icons/si";
import { Shield, Users, MessageSquare, Brain, Zap, Smartphone, Globe, Server, Network } from "lucide-react";

const skills = [
    {
        category: "Web Application Pentesting",
        icon: <Globe className="w-6 h-6" />,
        items: [
            { name: "Burp Suite", icon: <SiBurpsuite /> },
            { name: "OWASP Top 10", icon: <SiOwasp /> },
            { name: "SQL Injection", icon: <Shield /> },
            { name: "XSS", icon: <Shield /> },
            { name: "API Testing", icon: <Server /> },
        ],
        className: "md:col-span-2 bg-emerald-950/30 border-emerald-500/15",
    },
    {
        category: "Mobile Pentesting",
        icon: <Smartphone className="w-6 h-6" />,
        items: [
            { name: "Android", icon: <Smartphone /> },
            { name: "iOS", icon: <Smartphone /> },
            { name: "Frida", icon: <Shield /> },
            { name: "Objection", icon: <Shield /> },
        ],
        className: "md:col-span-1 bg-teal-950/30 border-teal-500/15",
    },
    {
        category: "Network & Infrastructure",
        icon: <Network className="w-6 h-6" />,
        items: [
            { name: "Nmap", icon: <SiKalilinux /> },
            { name: "Metasploit", icon: <SiMetasploit /> },
            { name: "Wireshark", icon: <SiWireshark /> },
            { name: "Active Directory", icon: <Server /> },
            { name: "Privilege Escalation", icon: <Shield /> },
        ],
        className: "md:col-span-2 bg-red-950/20 border-red-500/10",
    },
    {
        category: "Languages & Scripting",
        icon: <FaPython className="w-6 h-6" />,
        items: [
            { name: "Python", icon: <FaPython /> },
            { name: "Bash", icon: <SiGnubash /> },
            { name: "JavaScript", icon: <SiJavascript /> },
        ],
        className: "md:col-span-1 bg-white/[0.02] border-white/[0.06]",
    },
    {
        category: "Environment & OS",
        icon: <FaLinux className="w-6 h-6" />,
        items: [
            { name: "Kali Linux", icon: <SiKalilinux /> },
            { name: "Docker", icon: <FaDocker /> },
            { name: "Linux", icon: <FaLinux /> },
        ],
        className: "md:col-span-1 bg-white/[0.02] border-white/[0.06]",
    },
    {
        category: "Soft Skills",
        icon: <Users className="w-6 h-6" />,
        items: [
            { name: "Report Writing", icon: <MessageSquare /> },
            { name: "Problem Solving", icon: <Brain /> },
            { name: "Communication", icon: <Users /> },
            { name: "Adaptability", icon: <Zap /> },
        ],
        className: "md:col-span-1 bg-emerald-950/20 border-emerald-500/10",
    },
];

export default function Skills() {
    return (
        <section id="skills" className="py-24 px-4 md:px-10 bg-black">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <div className="h-[1px] w-8 bg-primary/60" />
                        <span className="text-sm font-medium text-primary tracking-wider uppercase">Arsenal</span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Skills & Tools</h2>
                    <p className="text-muted-foreground max-w-lg">
                        From web and mobile penetration testing to network exploitation, scripting, and security tooling.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[minmax(180px,auto)]">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.08 }}
                            className={`p-6 rounded-2xl border flex flex-col justify-between group hover:border-primary/40 hover:scale-[1.02] transition-all duration-300 ${skill.className}`}
                        >
                            <div className="flex justify-between items-start">
                                <div className="p-2 bg-white/5 rounded-xl text-primary group-hover:bg-primary group-hover:text-black transition-colors">
                                    {skill.icon}
                                </div>
                            </div>

                            <div>
                                <h3 className="text-lg font-semibold mb-3">{skill.category}</h3>
                                <div className="flex flex-wrap gap-2">
                                    {skill.items.map((item, idx) => (
                                        <span
                                            key={idx}
                                            className="text-sm text-muted-foreground bg-white/5 px-3 py-1.5 rounded-lg flex items-center gap-2 hover:bg-white/10 transition-colors"
                                        >
                                            <span className="text-base">{item.icon}</span>
                                            {item.name}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
