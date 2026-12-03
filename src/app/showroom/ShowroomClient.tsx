"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Search, SlidersHorizontal, X } from "lucide-react";
import Footer from "@/components/Footer";
import {
    SHOWROOM,
    SHOWROOM_FINISH_SWATCH,
    sizeLabel,
    type ShowroomConstruction,
    type ShowroomFinish,
    type ShowroomItem,
    type ShowroomStyle,
} from "@/lib/showroom-data";
import styles from "./showroom.module.css";

const EASE = [0.22, 1, 0.36, 1] as const;
const PAGE = 16;

type Filters = { finish: ShowroomFinish[]; size: number[]; construction: ShowroomConstruction[]; style: ShowroomStyle[]; make: string };
const EMPTY: Filters = { finish: [], size: [], construction: [], style: [], make: "all" };
type Sort = "featured" | "size-asc" | "size-desc";

const uniq = <T,>(values: T[]) => [...new Set(values)];
const FINISHES = uniq(SHOWROOM.map((i) => i.finish));
const SIZES = uniq(SHOWROOM.flatMap((i) => i.sizes)).sort((a, b) => a - b);
const CONSTRUCTIONS = uniq(SHOWROOM.map((i) => i.construction));
const STYLES = uniq(SHOWROOM.map((i) => i.style));
const MAKES = uniq(SHOWROOM.map((i) => i.make)).filter((m) => m !== "Custom").sort().concat("Custom");

const toggle = <T,>(list: T[], value: T) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

const whatsappFor = (item: ShowroomItem) =>
    `https://wa.me/77027543948?text=${encodeURIComponent(`Hi DRAXLER, I'm interested in this set from your Showroom: ${item.title} (${sizeLabel(item.sizes)}, ${item.finish}) — ref ${item.id.toUpperCase()}`)}`;

function Chip({ active, onClick, children, swatch }: { active: boolean; onClick: () => void; children: React.ReactNode; swatch?: string }) {
    return (
        <button type="button" className={`${styles.chip} ${active ? styles.chipActive : ""}`} aria-pressed={active} onClick={onClick}>
            {swatch && <i className={styles.swatch} style={{ background: swatch }} aria-hidden="true" />}
            {children}
        </button>
    );
}

export default function ShowroomClient() {
    const [query, setQuery] = useState("");
    const [filters, setFilters] = useState<Filters>(EMPTY);
    const [sort, setSort] = useState<Sort>("featured");
    const [panelOpen, setPanelOpen] = useState(false);
    const [limit, setLimit] = useState(PAGE);
    const [open, setOpen] = useState<number | null>(null);

    const activeCount = filters.finish.length + filters.size.length + filters.construction.length + filters.style.length + (filters.make !== "all" ? 1 : 0);

    const visible = useMemo(() => {
        const needle = query.trim().toLowerCase();
        const list = SHOWROOM.filter((item) => {
            if (filters.finish.length && !filters.finish.includes(item.finish)) return false;
            if (filters.size.length && !item.sizes.some((s) => filters.size.includes(s))) return false;
            if (filters.construction.length && !filters.construction.includes(item.construction)) return false;
            if (filters.style.length && !filters.style.includes(item.style)) return false;
            if (filters.make !== "all" && item.make !== filters.make) return false;
            if (!needle) return true;
            return [item.title, item.finish, item.construction, item.style, item.make, item.vehicle, sizeLabel(item.sizes), `${item.sizes.join(" ")} inch`, item.id]
                .join(" ")
                .toLowerCase()
                .includes(needle);
        });
        if (sort === "size-asc") return [...list].sort((a, b) => a.sizes[0] - b.sizes[0]);
        if (sort === "size-desc") return [...list].sort((a, b) => b.sizes[0] - a.sizes[0]);
        return list;
    }, [filters, query, sort]);

    useEffect(() => setLimit(PAGE), [filters, query, sort]);

    const shown = visible.slice(0, limit);
    const current = open === null ? null : visible[open];

    const step = useCallback((dir: 1 | -1) => {
        setOpen((i) => (i === null ? i : (i + dir + visible.length) % visible.length));
    }, [visible.length]);

    useEffect(() => {
        if (open === null) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(null);
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
        };
        document.addEventListener("keydown", onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = prev;
        };
    }, [open, step]);

    const reset = () => { setFilters(EMPTY); setQuery(""); };

    return (
        <main className={styles.page}>
            <header className={styles.header}>
                <motion.span className={styles.eyebrow} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
                    DRAXLER / Packed &amp; ready to ship
                </motion.span>
                <motion.h1 initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.08 }}>
                    SHOW<br />ROOM
                </motion.h1>
                <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.18 }}>
                    Real sets, photographed in the box at our factory minutes before they ship. Every wheel here was forged to a client&apos;s exact specification — find a look you like and we will build it for your car.
                </motion.p>
                <motion.div className={styles.headerCount} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.3 }}>
                    <strong>{SHOWROOM.length}</strong>
                    <span>Finished sets<br />in the showroom</span>
                </motion.div>
            </header>

            <div className={styles.toolbar}>
                <label className={styles.search}>
                    <span className="sr-only">Search the showroom</span>
                    <Search size={16} aria-hidden="true" />
                    <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by car, size, finish…" autoComplete="off" />
                    {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search"><X size={16} /></button>}
                </label>
                <button type="button" className={styles.filterToggle} aria-expanded={panelOpen} aria-controls="showroom-filters" onClick={() => setPanelOpen((v) => !v)}>
                    <SlidersHorizontal size={16} aria-hidden="true" />
                    Filters{activeCount > 0 && <b>{activeCount}</b>}
                </button>
                <label className={styles.sort}>
                    <span className="sr-only">Sort</span>
                    <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
                        <option value="featured">Newest first</option>
                        <option value="size-asc">Diameter: small → large</option>
                        <option value="size-desc">Diameter: large → small</option>
                    </select>
                </label>
            </div>

            <div id="showroom-filters" className={`${styles.panel} ${panelOpen ? styles.panelOpen : ""}`} inert={!panelOpen}>
                <div className={styles.panelInner}>
                    <fieldset>
                        <legend>Finish</legend>
                        {FINISHES.map((f) => (
                            <Chip key={f} swatch={SHOWROOM_FINISH_SWATCH[f]} active={filters.finish.includes(f)} onClick={() => setFilters((s) => ({ ...s, finish: toggle(s.finish, f) }))}>{f}</Chip>
                        ))}
                    </fieldset>
                    <fieldset>
                        <legend>Diameter</legend>
                        {SIZES.map((n) => (
                            <Chip key={n} active={filters.size.includes(n)} onClick={() => setFilters((s) => ({ ...s, size: toggle(s.size, n) }))}>{n}″</Chip>
                        ))}
                    </fieldset>
                    <fieldset>
                        <legend>Construction</legend>
                        {CONSTRUCTIONS.map((c) => (
                            <Chip key={c} active={filters.construction.includes(c)} onClick={() => setFilters((s) => ({ ...s, construction: toggle(s.construction, c) }))}>{c}</Chip>
                        ))}
                    </fieldset>
                    <fieldset>
                        <legend>Design</legend>
                        {STYLES.map((st) => (
                            <Chip key={st} active={filters.style.includes(st)} onClick={() => setFilters((s) => ({ ...s, style: toggle(s.style, st) }))}>{st}</Chip>
                        ))}
                    </fieldset>
                    <fieldset>
                        <legend>Vehicle</legend>
                        <Chip active={filters.make === "all"} onClick={() => setFilters((s) => ({ ...s, make: "all" }))}>All</Chip>
                        {MAKES.map((m) => (
                            <Chip key={m} active={filters.make === m} onClick={() => setFilters((s) => ({ ...s, make: s.make === m ? "all" : m }))}>{m}</Chip>
                        ))}
                    </fieldset>
                </div>
            </div>

            <div className={styles.resultBar}>
                <span>{String(visible.length).padStart(2, "0")} {visible.length === 1 ? "set" : "sets"}</span>
                {(activeCount > 0 || query) && <button type="button" onClick={reset}>Clear all</button>}
            </div>

            <section className={styles.gallery} aria-label="Finished wheel sets">
                <ul className={styles.grid}>
                    {shown.map((item, index) => (
                        <motion.li
                            key={item.id}
                            className={`${styles.cell} ${item.wide ? styles.cellWide : ""}`}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "0px 0px -40px 0px" }}
                            transition={{ duration: 0.6, ease: EASE, delay: (index % 4) * 0.05 }}
                        >
                            <button type="button" className={styles.card} onClick={() => setOpen(index)} aria-label={`Open ${item.title}, ${sizeLabel(item.sizes)}, ${item.vehicle}`}>
                                <span className={styles.media}>
                                    <Image
                                        src={item.image}
                                        alt={`${item.title} forged wheel, ${sizeLabel(item.sizes)}, built for ${item.vehicle}`}
                                        fill
                                        sizes={item.wide ? "(max-width: 700px) 100vw, 50vw" : "(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 25vw"}
                                        className={styles.img}
                                        loading={index < 8 ? "eager" : "lazy"}
                                    />
                                    <span className={styles.badge}>{sizeLabel(item.sizes)}</span>
                                </span>
                                <span className={styles.meta}>
                                    <small>{item.make === "Custom" ? "Bespoke" : item.make} · {item.construction}</small>
                                    <strong>{item.title}</strong>
                                    <span className={styles.metaRow}>
                                        <i className={styles.swatch} style={{ background: SHOWROOM_FINISH_SWATCH[item.finish] }} aria-hidden="true" />
                                        {item.finish} · {item.vehicle}
                                    </span>
                                </span>
                            </button>
                        </motion.li>
                    ))}
                </ul>

                {visible.length > shown.length && (
                    <div className={styles.moreWrap}>
                        <button type="button" className={styles.more} onClick={() => setLimit((l) => l + PAGE)}>
                            Show more <span>({visible.length - shown.length})</span>
                        </button>
                    </div>
                )}

                {visible.length === 0 && (
                    <div className={styles.empty}>
                        <strong>No sets match</strong>
                        <p>Try another size or finish — or ask us to build exactly what you have in mind.</p>
                        <button type="button" onClick={reset}>Reset filters</button>
                    </div>
                )}

                <aside className={styles.cta}>
                    <div>
                        <span>Bespoke to your car</span>
                        <h2>See something you like?</h2>
                        <p>Every set in the showroom can be re-engineered for your vehicle — any diameter, width, offset and finish.</p>
                    </div>
                    <div className={styles.ctaLinks}>
                        <Link href="/catalog">Browse the catalog <b aria-hidden="true">↗</b></Link>
                        <a href="https://wa.me/77027543948" target="_blank" rel="noopener noreferrer">Message DRAXLER</a>
                    </div>
                </aside>
            </section>

            <AnimatePresence>
                {current && (
                    <motion.div
                        className={styles.lightbox}
                        role="dialog"
                        aria-modal="true"
                        aria-label={current.title}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        onClick={() => setOpen(null)}
                    >
                        <div className={styles.lbInner} onClick={(e) => e.stopPropagation()}>
                            <div className={styles.lbMedia}>
                                <AnimatePresence mode="wait">
                                    <motion.div key={current.id} className={styles.lbImgWrap} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease: EASE }}>
                                        <Image src={current.image} alt={`${current.title} forged wheel`} fill sizes="(max-width: 900px) 100vw, 70vw" className={styles.lbImg} priority />
                                    </motion.div>
                                </AnimatePresence>
                                <button type="button" className={`${styles.lbNav} ${styles.lbPrev}`} onClick={() => step(-1)} aria-label="Previous set"><ChevronLeft size={22} /></button>
                                <button type="button" className={`${styles.lbNav} ${styles.lbNext}`} onClick={() => step(1)} aria-label="Next set"><ChevronRight size={22} /></button>
                            </div>
                            <div className={styles.lbInfo}>
                                <button type="button" className={styles.lbClose} onClick={() => setOpen(null)} aria-label="Close"><X size={20} /></button>
                                <small>{current.id.toUpperCase()} · {String((open ?? 0) + 1).padStart(2, "0")} / {String(visible.length).padStart(2, "0")}</small>
                                <h3>{current.title}</h3>
                                <dl>
                                    <div><dt>Diameter</dt><dd>{sizeLabel(current.sizes)}</dd></div>
                                    <div><dt>Finish</dt><dd>{current.finish}</dd></div>
                                    <div><dt>Construction</dt><dd>Forged {current.construction.toLowerCase()}</dd></div>
                                    <div><dt>Design</dt><dd>{current.style}</dd></div>
                                    <div><dt>Built for</dt><dd>{current.vehicle}</dd></div>
                                </dl>
                                <a className={styles.lbCta} href={whatsappFor(current)} target="_blank" rel="noopener noreferrer">Request this set <b aria-hidden="true">↗</b></a>
                                <Link className={styles.lbLink} href="/catalog">Explore the catalog</Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="pdp-page-footer"><Footer /></div>
        </main>
    );
}
