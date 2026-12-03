import Link from "next/link";
import { FAQ_GROUPS, TOP_FAQ, type FaqItem } from "@/lib/faq-data";
import styles from "./faq.module.css";

type Props = {
    /** "top" = short list with a link to /faq; "all" = every group with headings. */
    variant?: "top" | "all";
    tone?: "dark" | "light";
    eyebrow?: string;
    /** Extra vehicle-specific questions shown first (project pages). */
    extra?: FaqItem[];
};

function Item({ q, a }: FaqItem) {
    return (
        <details className={styles.item}>
            <summary>{q}<span aria-hidden="true">+</span></summary>
            <p>{a}</p>
        </details>
    );
}

export default function SiteFaq({ variant = "top", tone = "dark", eyebrow = "Questions", extra = [] }: Props) {
    return (
        <section className={`${styles.faq} ${tone === "light" ? styles.light : styles.dark}`} aria-labelledby="faq-heading" id="faq">
            <div className={styles.head}>
                <span>{eyebrow}</span>
                <h2 id="faq-heading">Q&amp;A</h2>
                <p>Fitment, forging, finishes, pricing and delivery — the questions we hear most about custom forged wheels.</p>
                {variant === "top" && <Link href="/faq" className={styles.more}>All questions <b aria-hidden="true">↗</b></Link>}
            </div>
            <div className={styles.list}>
                {variant === "top" ? (
                    [...extra, ...TOP_FAQ].map((item) => <Item key={item.q} {...item} />)
                ) : (
                    FAQ_GROUPS.map((group) => (
                        <div key={group.id} className={styles.group} id={`faq-${group.id}`}>
                            <h3>{group.title}</h3>
                            {group.items.map((item) => <Item key={item.q} {...item} />)}
                        </div>
                    ))
                )}
            </div>
        </section>
    );
}
