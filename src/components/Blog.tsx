"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import { ArrowUpRight, BookOpen, AlertCircle, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import SkeletonCard from "./SkeletonCard";
import { SWIPE_CONFIDENCE_THRESHOLD, swipePower } from "@/lib/utils";

const ALLOWED_THUMBNAIL_HOSTS = ["cdn-images-1.medium.com", "miro.medium.com"];

function isSafeThumbnail(url: string): boolean {
    try {
        const { protocol, hostname } = new URL(url);
        return protocol === "https:" && ALLOWED_THUMBNAIL_HOSTS.includes(hostname);
    } catch {
        return false;
    }
}

interface BlogPost {
    title: string;
    pubDate: string;
    link: string;
    thumbnail?: string;
    categories: string[];
}

const CACHE_KEY = "medium_blog_posts";
const CACHE_DURATION = 1000 * 60 * 30;


export default function Blog() {
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    const paginate = (newDirection: number) => {
        const newIndex = currentIndex + newDirection;
        if (newIndex >= 0 && newIndex < posts.length) {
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

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                try {
                    const cached = localStorage.getItem(CACHE_KEY);
                    if (cached) {
                        const { data, timestamp } = JSON.parse(cached);
                        if (Date.now() - timestamp < CACHE_DURATION) {
                            setPosts(data);
                            setLoading(false);
                            return;
                        }
                    }
                } catch { /* localStorage unavailable */ }

                const rssUrl = process.env.NEXT_PUBLIC_MEDIUM_RSS_URL || "https://medium.com/feed/@darahbiru";
                const apiUrl = process.env.NEXT_PUBLIC_RSS_API_URL || "https://api.rss2json.com/v1/api.json";

                const res = await fetch(`${apiUrl}?rss_url=${encodeURIComponent(rssUrl)}`);

                if (!res.ok) {
                    throw new Error(res.status === 429 ? "Too many requests. Please try again later." : "Failed to fetch blog posts");
                }

                const data = await res.json();
                if (data.status === "error") throw new Error(data.message || "Failed to fetch blog posts");

                if (data.items) {
                    const postsWithThumbnails = data.items.map((item: any) => {
                        let thumbnail: string | undefined =
                            item.thumbnail && isSafeThumbnail(item.thumbnail) ? item.thumbnail : undefined;

                        if (!thumbnail) {
                            for (const field of [item.content, item.description]) {
                                if (!field) continue;
                                const imgMatch = field.match(/<img[^>]+src="([^">]+)"/);
                                if (imgMatch && isSafeThumbnail(imgMatch[1])) {
                                    thumbnail = imgMatch[1];
                                    break;
                                }
                            }
                        }
                        return { ...item, thumbnail };
                    });

                    const latestPosts = postsWithThumbnails.slice(0, 4);
                    setPosts(latestPosts);

                    try { localStorage.setItem(CACHE_KEY, JSON.stringify({ data: latestPosts, timestamp: Date.now() })); } catch { /* ignore */ }
                }
            } catch (err) {
                console.error("Error fetching blog posts:", err);
                setError(err instanceof Error ? err.message : "Failed to load blog posts");

                try {
                    const cached = localStorage.getItem(CACHE_KEY);
                    if (cached) {
                        const { data } = JSON.parse(cached);
                        setPosts(data);
                        setError(null);
                    }
                } catch { /* ignore */ }
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    return (
        <section id="blog" className="py-24 px-4 md:px-10 bg-zinc-950/50">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex justify-between items-end mb-12"
                >
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="h-[1px] w-8 bg-primary/60" />
                            <span className="text-sm font-medium text-primary tracking-wider uppercase">Blog</span>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold mb-4">Latest Thoughts</h2>
                        <p className="text-muted-foreground max-w-md">
                            Write-ups on penetration testing, vulnerability research, and offensive security.
                        </p>
                    </div>
                    <Link
                        href={process.env.NEXT_PUBLIC_MEDIUM_URL || "https://medium.com/@darahbiru"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hidden md:flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                    >
                        All articles <ArrowUpRight className="w-4 h-4" />
                    </Link>
                </motion.div>

                {loading && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[...Array(4)].map((_, i) => <SkeletonCard key={i} />)}
                    </div>
                )}

                {!loading && error && posts.length === 0 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
                        <div className="inline-flex items-center gap-2 text-muted-foreground mb-4">
                            <AlertCircle className="w-5 h-5" />
                            <p>{error}</p>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            Visit my{" "}
                            <Link href={process.env.NEXT_PUBLIC_MEDIUM_URL || "https://medium.com/@darahbiru"} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                                Medium profile
                            </Link>{" "}
                            to read my latest articles.
                        </p>
                    </motion.div>
                )}

                {!loading && posts.length > 0 && (
                    <>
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
                                        <BlogCard post={posts[currentIndex]} index={currentIndex} />
                                    </motion.div>
                                </AnimatePresence>
                            </div>

                            <div className="flex justify-center items-center gap-4 mt-6">
                                <button onClick={() => paginate(-1)} disabled={currentIndex === 0} className="p-3 rounded-full border border-white/10 disabled:opacity-30 hover:bg-white/5 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center touch-manipulation" aria-label="Previous">
                                    <ChevronLeft className="w-5 h-5" />
                                </button>
                                <div className="flex gap-2">
                                    {posts.map((_, idx) => (
                                        <button key={idx} onClick={() => { setDirection(idx > currentIndex ? 1 : -1); setCurrentIndex(idx); }} className={`w-2 h-2 rounded-full transition-colors touch-manipulation ${idx === currentIndex ? "bg-primary" : "bg-white/20"}`} aria-label={`Post ${idx + 1}`} />
                                    ))}
                                </div>
                                <button onClick={() => paginate(1)} disabled={currentIndex === posts.length - 1} className="p-3 rounded-full border border-white/10 disabled:opacity-30 hover:bg-white/5 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center touch-manipulation" aria-label="Next">
                                    <ChevronRight className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {posts.map((post, index) => <BlogCard key={index} post={post} index={index} />)}
                        </div>

                        <div className="mt-8 md:hidden flex justify-center">
                            <Link href={process.env.NEXT_PUBLIC_MEDIUM_URL || "https://medium.com/@darahbiru"} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors min-h-[44px] touch-manipulation">
                                Read more on Medium <ArrowUpRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </>
                )}
            </div>
        </section>
    );
}

function BlogCard({ post, index }: { post: BlogPost; index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group flex flex-col h-full"
        >
            <Link href={post.link} target="_blank" rel="noopener noreferrer" className="flex-1 flex flex-col">
                <div className="relative h-48 w-full rounded-2xl overflow-hidden mb-4 border border-white/[0.06] group-hover:border-primary/30 transition-colors">
                    {post.thumbnail ? (
                        <Image src={post.thumbnail} alt={post.title} fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                        <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/60 via-zinc-900 to-zinc-950 flex items-center justify-center">
                            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                                <BookOpen className="w-8 h-8 text-primary/40" />
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex-1 flex flex-col">
                    <div className="flex gap-2 mb-3 flex-wrap">
                        {(post.categories.length > 0 ? post.categories.slice(0, 2) : ["Article"]).map((cat, i) => (
                            <span key={i} className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-muted-foreground border border-white/5">
                                {cat}
                            </span>
                        ))}
                    </div>
                    <h3 className="text-lg font-bold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                        {post.title}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-auto">
                        {new Date(post.pubDate.replace(' ', 'T')).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </p>
                </div>
            </Link>
        </motion.div>
    );
}
