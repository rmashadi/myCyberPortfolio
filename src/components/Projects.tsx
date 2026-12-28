"use client";

import { useState } from "react";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Bug, Chrome, Globe } from "lucide-react";
import Link from "next/link";
import { SWIPE_CONFIDENCE_THRESHOLD, swipePower } from "@/lib/utils";

const projects = [
    {
        title: "Google AI Studio — Security Flaw",
        category: "Bug Bounty",
        description: "Collaborative discovery of a security vulnerability in Google AI Studio. $1,337 reward.",
        link: "https://medium.com/@hassanrasyid/a-strange-security-flaw-in-google-ai-studio-worth-1-337-292064c3ddd9",
        color: "from-emerald-500/20 to-teal-500/20",
        accent: "bg-emerald-500",
        icon: <Bug className="w-6 h-6" />,
        tags: ["Google", "$1,337"],
    },
    {
        title: "Google Chrome VRP",
        category: "Vulnerability Research",
        description: "Missing authorization check in an internal browser component. Under triage.",
        link: "https://www.google.com/about/appsecurity/chrome-rewards/",
        color: "from-blue-500/20 to-cyan-500/20",
        accent: "bg-blue-500",
        icon: <Chrome className="w-6 h-6" />,
        tags: ["Chromium", "VRP"],
    },
    {
        title: "Multi-Platform Bug Hunting",
        category: "Independent Research",
        description: "Active researcher across HackerOne, Bugcrowd, YesWeHack, and Google VRP.",
        link: "https://medium.com/@darahbiru",
        color: "from-purple-500/20 to-pink-500/20",
        accent: "bg-purple-500",
        icon: <Globe className="w-6 h-6" />,
        tags: ["HackerOne", "Bugcrowd", "YesWeHack"],
    },
];

export default function Projects() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    const paginate = (newDirection: number) => {
        const newIndex = currentIndex + newDirection;
        if (newIndex >= 0 && newIndex < projects.length) {
            setDirection(newDirection);
            setCurrentIndex(newIndex);
        }
    };

    const handleDragEnd = (_e: MouseEvent | TouchEvent | PointerEvent, { offset, velocity }: PanInfo) => {
        const swipe = swipePower(offset.x, velocity.x);
        if (swipe < -SWIPE_CONFIDENCE_THRESHOLD) paginate(1);
        else if (swipe > SWIPE_CONFIDENCE_THRESHOLD) paginate(-1);
    };

    const variants = {
        enter: (dir: number) => ({ x: dir > 0 ? 200 : -200, opacity: 0 }),
        center: { zIndex: 1, x: 0, opacity: 1 },
        exit: (dir: number) => ({ zIndex: 0, x: dir < 0 ? 200 : -200, opacity: 0 }),
    };

    return (
        <section id="projects" className="py-24 px-4 md:px-10 bg-black">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex justify-between items-end mb-16"
                >
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="h-[1px] w-8 bg-primary/60" />
                            <span className="text-sm font-medium text-primary tracking-wider uppercase">Research</span>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold mb-4">Security Research</h2>
                        <p className="text-muted-foreground max-w-md">
                            Some things I found. Some things I reported.
                        </p>
                    </div>
                    <Link
                        href="https://medium.com/@darahbiru"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hidden md:flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                    >
                        All write-ups <ArrowUpRight className="w-4 h-4" />
                    </Link>
                </motion.div>

                {/* Mobile Carousel */}
                <div className="md:hidden relative">
                    <div className="overflow-hidden">
                        <AnimatePresence initial={false} custom={direction} mode="popLayout">
                            <motion.div
                                key={currentIndex}
                                custom={direction}
                                variants={variants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ x: { type: "tween", duration: 0.25, ease: "easeOut" }, opacity: { duration: 0.15 } }}
                                drag="x"
                                dragConstraints={{ left: 0, right: 0 }}
                                dragElastic={1}
                                onDragEnd={handleDragEnd}
                                className="cursor-grab active:cursor-grabbing touch-pan-y"
                            >
                                <ProjectCard project={projects[currentIndex]} index={currentIndex} />
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {projects.length > 1 && (
                        <div className="flex justify-center items-center gap-4 mt-6">
                            <button onClick={() => paginate(-1)} disabled={currentIndex === 0} className="p-3 rounded-full border border-white/10 disabled:opacity-30 hover:bg-white/5 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center touch-manipulation" aria-label="Previous">
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                            <div className="flex gap-2">
                                {projects.map((_, idx) => (
                                    <button key={idx} onClick={() => { setDirection(idx > currentIndex ? 1 : -1); setCurrentIndex(idx); }} className={`w-2 h-2 rounded-full transition-colors touch-manipulation ${idx === currentIndex ? "bg-primary" : "bg-white/20"}`} aria-label={`Project ${idx + 1}`} />
                                ))}
                            </div>
                            <button onClick={() => paginate(1)} disabled={currentIndex === projects.length - 1} className="p-3 rounded-full border border-white/10 disabled:opacity-30 hover:bg-white/5 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center touch-manipulation" aria-label="Next">
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>
                    )}
                </div>

                {/* Desktop Grid */}
                <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} project={project} index={index} />
                    ))}
                </div>

                <div className="flex justify-center mt-8">
                    <Link
                        href="https://medium.com/@darahbiru"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-8 py-3 rounded-full bg-white/[0.03] border border-white/10 hover:bg-white/[0.06] hover:border-primary/30 transition-all text-white font-medium flex items-center gap-2 min-h-[44px] touch-manipulation"
                    >
                        Read more on Medium <ArrowUpRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </section>
    );
}

interface ProjectCardProps {
    project: (typeof projects)[0];
    index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group"
        >
            <Link href={project.link} target="_blank" rel="noopener noreferrer">
                <div className="relative h-[260px] md:h-[280px] w-full rounded-2xl overflow-hidden border border-white/[0.06] group-hover:border-primary/30 transition-all">
                    <div className={`absolute inset-0 bg-gradient-to-br ${project.color}`} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                    <div className="absolute top-5 left-5 flex gap-2 flex-wrap">
                        {project.tags.map((tag, i) => (
                            <span key={i} className="text-xs px-3 py-1 rounded-full bg-black/40 backdrop-blur-sm border border-white/10 text-white/80">
                                {tag}
                            </span>
                        ))}
                    </div>

                    <div className="absolute bottom-6 left-6 right-6 z-10">
                        <div className={`w-10 h-10 rounded-xl ${project.accent} flex items-center justify-center mb-3 text-white`}>
                            {project.icon}
                        </div>
                        <h3 className="text-lg font-bold mb-1.5 group-hover:text-primary transition-colors">{project.title}</h3>
                        <p className="text-sm text-white/60 line-clamp-2">{project.description}</p>
                    </div>

                    <div className="absolute top-5 right-5 p-2.5 rounded-full border border-white/10 opacity-0 group-hover:opacity-100 group-hover:bg-primary group-hover:border-primary transition-all">
                        <ArrowUpRight className="w-4 h-4" />
                    </div>
                </div>

                <div className="mt-3 px-1">
                    <span className="text-sm text-muted-foreground">{project.category}</span>
                </div>
            </Link>
        </motion.div>
    );
}
