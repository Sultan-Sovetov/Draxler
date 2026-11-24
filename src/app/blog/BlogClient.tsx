"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import Footer from "@/components/Footer";
import { BLOG_CATEGORIES, BLOG_POSTS, BlogCategory, BlogPost, formatPostDate } from "@/lib/blog-data";
import styles from "./blog.module.css";

const EASE = [0.22, 1, 0.36, 1] as const;
const MARQUES = ["Mercedes-Benz", "Rolls-Royce", "Bentley", "Porsche", "Ferrari", "Lamborghini", "BMW", "Ford"];

function PostMeta({ post }: { post: BlogPost }) {
    return (
        <span className={styles.meta}>
            DRAXLER / {post.category} / {formatPostDate(post.date)}
        </span>
    );
}

function PostCard({ post, index }: { post: BlogPost; index: number }) {
    return (
        <motion.article
            layout
            className={styles.card}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.25 } }}
            transition={{ duration: 0.75, ease: EASE, delay: (index % 3) * 0.08 }}
        >
            <Link href={`/blog/${post.slug}`} className={styles.cardLink}>
                <span className={styles.cardImage}>
                    <Image
                        src={post.cover}
                        alt={post.title}
                        fill
                        sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                        style={{ objectPosition: post.coverPosition ?? "center" }}
                    />
                    <span className={styles.cardRead}>Read article <b aria-hidden="true">↗</b></span>
                </span>
                <PostMeta post={post} />
                <h2 className={styles.cardTitle}><span>{post.title}</span></h2>
                <span className={styles.byline}>By {post.author} · {post.readTime}</span>
                <p className={styles.excerpt}>{post.excerpt} <em>more</em></p>
            </Link>
        </motion.article>
    );
}

export default function BlogPage() {
    const [category, setCategory] = useState<"all" | BlogCategory>("all");
    const [query, setQuery] = useState("");
    const [topics, setTopics] = useState<string[]>([]);
    const [sort, setSort] = useState<"new" | "old" | "quick">("new");

    // Marque chips: brand tags present on at least one post (other tags stay searchable).
    const allTopics = useMemo(() => {
        const present = new Set(BLOG_POSTS.flatMap((post) => post.tags));
        return MARQUES.filter((m) => present.has(m));
    }, []);

    const refining = Boolean(query.trim() || topics.length || sort !== "new");
    const [featured] = BLOG_POSTS;
    const showFeatured = category === "all" && !refining;

    const visible = useMemo(() => {
        const q = query.trim().toLowerCase();
        const minutes = (post: BlogPost) => parseInt(post.readTime, 10) || 0;
        const list = BLOG_POSTS.filter((post) => {
            if (showFeatured && post.slug === featured.slug) return false;
            if (category !== "all" && post.category !== category) return false;
            if (topics.length && !topics.some((t) => post.tags.includes(t))) return false;
            if (q) {
                const hay = `${post.title} ${post.excerpt} ${post.category} ${post.tags.join(" ")}`.toLowerCase();
                if (!q.split(/\s+/).every((word) => hay.includes(word))) return false;
            }
            return true;
        });
        list.sort((a, b) =>
            sort === "old" ? a.date.localeCompare(b.date) : sort === "quick" ? minutes(a) - minutes(b) : b.date.localeCompare(a.date)
        );
        return list;
    }, [category, query, topics, sort, showFeatured, featured.slug]);

    const toggleTopic = (tag: string) => setTopics((list) => (list.includes(tag) ? list.filter((t) => t !== tag) : [...list, tag]));
    const resetAll = () => { setCategory("all"); setQuery(""); setTopics([]); setSort("new"); };

    return (
        <main className={styles.page}>
            <header className={styles.header}>
                <motion.span className={styles.rule} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.1, ease: EASE }} />
                <motion.h1 initial={{ opacity: 0, letterSpacing: "0.6em" }} animate={{ opacity: 1, letterSpacing: "0.32em" }} transition={{ duration: 1.1, ease: EASE }}>
                    BLOG
                </motion.h1>
                <motion.span className={`${styles.rule} ${styles.ruleRight}`} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.1, ease: EASE }} />
                <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.25 }}>
                    Project stories, new arrivals from the world’s great marques and the engineering behind forged wheels.
                </motion.p>
            </header>

            <motion.nav
                className={styles.filters}
                aria-label="Blog categories"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.35 }}
            >
                {(["all", ...BLOG_CATEGORIES] as const).map((option) => (
                    <button
                        key={option}
                        type="button"
                        className={category === option ? styles.filterActive : undefined}
                        aria-pressed={category === option}
                        onClick={() => setCategory(option)}
                    >
                        {option === "all" ? "All stories" : option}
                        {category === option && <motion.span layoutId="blog-filter" className={styles.filterLine} transition={{ duration: 0.45, ease: EASE }} />}
                    </button>
                ))}
            </motion.nav>

            <motion.div
                className={styles.refine}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.45 }}
            >
                <div className={styles.refineRow}>
                    <label className={styles.search}>
                        <Search size={15} aria-hidden />
                        <input
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search stories, marques, models"
                            aria-label="Search articles"
                        />
                        {query && (
                            <button type="button" onClick={() => setQuery("")} aria-label="Clear search"><X size={14} /></button>
                        )}
                    </label>
                    <label className={styles.sort}>
                        <span>Sort</span>
                        <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} aria-label="Sort articles">
                            <option value="new">Newest first</option>
                            <option value="old">Oldest first</option>
                            <option value="quick">Quickest read</option>
                        </select>
                    </label>
                </div>
                <div className={styles.topics} role="group" aria-label="Filter by marque">
                    <span className={styles.topicsLabel}>Marque</span>
                    {allTopics.map((tag) => (
                        <button
                            key={tag}
                            type="button"
                            className={topics.includes(tag) ? styles.topicActive : undefined}
                            aria-pressed={topics.includes(tag)}
                            onClick={() => toggleTopic(tag)}
                        >
                            {tag}
                        </button>
                    ))}
                </div>
                {(refining || category !== "all") && (
                    <div className={styles.refineStatus}>
                        <span>{visible.length} {visible.length === 1 ? "story" : "stories"}</span>
                        <button type="button" onClick={resetAll}>Clear filters</button>
                    </div>
                )}
            </motion.div>

            <AnimatePresence initial={false}>
                {showFeatured && (
                    <motion.section
                        className={styles.featured}
                        aria-label="Featured story"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                        transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
                    >
                        <Link href={`/blog/${featured.slug}`} className={styles.featuredLink}>
                            <span className={styles.featuredImage}>
                                <Image src={featured.cover} alt={featured.title} fill priority sizes="(max-width: 900px) 100vw, 60vw" />
                            </span>
                            <span className={styles.featuredCopy}>
                                <span className={styles.featuredTag}>Featured</span>
                                <PostMeta post={featured} />
                                <strong className={styles.featuredTitle}>{featured.title}</strong>
                                <span className={styles.byline}>By {featured.author} · {featured.readTime}</span>
                                <span className={styles.excerpt}>{featured.excerpt}</span>
                                <span className={styles.featuredCta}>Read the story <b aria-hidden="true">↗</b></span>
                            </span>
                        </Link>
                    </motion.section>
                )}
            </AnimatePresence>

            {visible.length === 0 && (
                <p className={styles.empty}>
                    No stories match these filters. <button type="button" onClick={resetAll}>Clear filters</button>
                </p>
            )}

            <section className={styles.grid} aria-label="Articles">
                <AnimatePresence mode="popLayout">
                    {visible.map((post, index) => (
                        <PostCard key={post.slug} post={post} index={index} />
                    ))}
                </AnimatePresence>
            </section>

            <div className="pdp-page-footer"><Footer /></div>
        </main>
    );
}
