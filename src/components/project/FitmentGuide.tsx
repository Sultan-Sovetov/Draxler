"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./fitment.module.css";
import type { StudyFitment } from "@/lib/project-studies";

const EASE = [0.22, 1, 0.36, 1] as const;

/* The configurator below is pinned with ScrollTrigger; its start/end must be
   recalculated whenever the guide changes height. */
const refreshScrollTriggers = () => {
    requestAnimationFrame(() => ScrollTrigger.refresh());
};

function SpecTable({ head, rows }: { head: string[]; rows: string[][] }) {
    return (
        <div className={styles.tableWrap}>
            <table className={styles.table}>
                <thead>
                    <tr>{head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr>
                </thead>
                <tbody>
                    {rows.map((row) => (
                        <tr key={row[0]}>
                            {row.map((cell, index) => index === 0 ? <th key={index} scope="row">{cell}</th> : <td key={index}>{cell}</td>)}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default function FitmentGuide({ data, index = "03" }: { data: StudyFitment; index?: string }) {
    const { atAGlance, recommendations, notes } = data;
    const minLoad = Math.round((data.gvwKg * 1.3) / 4 / 5) * 5;
    const [open, setOpen] = useState(false);

    return (
        <section className={styles.guide} id="fitment" aria-labelledby="fitment-heading">
            <div className={styles.header}>
                <span>{index} / FITMENT GUIDE</span>
                <h2 id="fitment-heading">{data.heading[0]}<br />{data.heading[1]}</h2>
                <p>{data.intro}</p>
            </div>

            <div className={styles.glance}>
                <h3>Fitment at a glance</h3>
                <dl className={styles.glanceGrid}>
                    {atAGlance.map(([label, value], index) => (
                        <motion.div
                            key={label}
                            className={styles.glanceItem}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-60px" }}
                            transition={{ duration: 0.6, ease: EASE, delay: (index % 4) * 0.06 }}
                        >
                            <dt>{label}</dt>
                            <dd>{value}</dd>
                        </motion.div>
                    ))}
                </dl>
            </div>

            <div className={styles.toggleRow}>
                <button
                    type="button"
                    className={styles.toggle}
                    aria-expanded={open}
                    aria-controls="fitment-details"
                    onClick={() => setOpen((value) => !value)}
                >
                    <span>{open ? "Hide full fitment guide" : "Read the full fitment guide"}</span>
                    <b aria-hidden="true" className={open ? styles.toggleIconOpen : undefined}>+</b>
                </button>
                <small>Factory specifications · DRAXLER recommendations · Engineering notes</small>
            </div>

            <AnimatePresence initial={false} onExitComplete={refreshScrollTriggers}>
                {open && (
                    <motion.div
                        id="fitment-details"
                        className={styles.details}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ height: { duration: 0.7, ease: EASE }, opacity: { duration: 0.45 } }}
                        onAnimationComplete={refreshScrollTriggers}
                    >
                        <div className={styles.detailsInner}>
                            <div className={styles.block}>
                                <div className={styles.blockCopy}>
                                    <span>A / Factory</span>
                                    <h3>Factory wheel &amp; tyre specifications</h3>
                                    <p>{data.factoryText}</p>
                                </div>
                                <div className={styles.blockTables}>
                                    {data.factory.map((table) => (
                                        <div key={table.title}>
                                            <h4>{table.title}</h4>
                                            <SpecTable head={["Configuration", "Wheel", "Tyre", "Fitted to"]} rows={table.rows} />
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className={styles.block}>
                                <div className={styles.blockCopy}>
                                    <span>B / Load</span>
                                    <h3>Recommended wheel load rating</h3>
                                    <p>We size every set with a 30% safety margin over the vehicle’s gross weight, split across four wheels.</p>
                                </div>
                                <div className={styles.formula}>
                                    <div><small>Gross vehicle weight</small><strong>{data.gvwKg.toLocaleString("en-US")} kg</strong></div>
                                    <i>× 1.3 ÷ 4</i>
                                    <div><small>Minimum load per wheel</small><strong>≈ {minLoad.toLocaleString("en-US")} kg</strong></div>
                                </div>
                            </div>

                            <div className={styles.block}>
                                <div className={styles.blockCopy}>
                                    <span>C / DRAXLER</span>
                                    <h3>DRAXLER custom fitment recommendation</h3>
                                    <p>{data.recommendationText}</p>
                                </div>
                                <div className={styles.blockTables}>
                                    <div className={styles.tableWrap}>
                                        <table className={styles.table}>
                                            <thead>
                                                <tr>
                                                    <th scope="col">Direction</th>
                                                    <th scope="col">Wheel</th>
                                                    <th scope="col">Offset</th>
                                                    <th scope="col">Tyre</th>
                                                    <th scope="col">Outer lip</th>
                                                    <th scope="col">Inner lip</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {recommendations.map((row) => (
                                                    <tr key={row.style}>
                                                        <th scope="row">{row.style}<small>{row.note}</small></th>
                                                        <td>{row.size}</td>
                                                        <td>{row.offset}</td>
                                                        <td>{row.tyre}</td>
                                                        <td>{row.outer}</td>
                                                        <td>{row.inner}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>

                            <div className={styles.block}>
                                <div className={styles.blockCopy}>
                                    <span>D / Engineering</span>
                                    <h3>What we check before machining</h3>
                                </div>
                                <ul className={styles.notes}>
                                    {notes.map((note, index) => (
                                        <li key={note.title}>
                                            <span>0{index + 1}</span>
                                            <strong>{note.title}</strong>
                                            <p>{note.text}</p>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <p className={styles.notice}>{data.notice}</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
