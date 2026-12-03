"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import styles from "./quality.module.css";

/** Test benches listed on the JWTC Certificate of Accreditation (approval date 2019-02-22, valid to 2029-02-21). */
export const QUALITY_TESTS = [
    {
        code: "VIA A-230",
        name: "Dynamic cornering fatigue",
        text: "A rotating bending moment is applied to the hub for hundreds of thousands of cycles, reproducing the load of hard cornering. The wheel must finish without a single crack.",
    },
    {
        code: "VIA B-217",
        name: "Dynamic radial fatigue",
        text: "The wheel rolls under a multiple of its rated load against a drum, simulating long-distance driving at full vehicle weight, before it is inspected for fatigue cracks and air loss.",
    },
    {
        code: "VIA C-289",
        name: "13° impact",
        text: "A weighted striker drops onto the rim flange at 13°, the kerb-strike test of the JWL standard. The wheel may deform but must not crack through or lose air.",
    },
    {
        code: "VIA C-288",
        name: "30° impact",
        text: "An oblique 30° impact aimed at the spokes and centre, verifying that the design absorbs a severe pothole or kerb hit without structural failure.",
    },
] as const;

const FACTS = [
    { k: "JWL / VIA", v: "Test standard" },
    { k: "JWTC", v: "Accredited laboratory" },
    { k: "6061-T6", v: "Forged aerospace alloy" },
    { k: "100%", v: "Runout & balance checked" },
];

export default function QualityStandards({ tone = "dark" }: { tone?: "dark" | "light" }) {
    const [open, setOpen] = useState(false);
    const close = useCallback(() => setOpen(false), []);

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = prev;
            window.removeEventListener("keydown", onKey);
        };
    }, [open, close]);

    return (
        <section className={`${styles.quality} ${tone === "dark" ? styles.dark : styles.light}`} aria-labelledby="quality-heading" id="quality">
            <div className={styles.head}>
                <span>DRAXLER / Quality & standards</span>
                <h2 id="quality-heading">Tested.<br />Certified.</h2>
                <p>
                    Every DRAXLER design is validated to the Japanese JWL and VIA wheel standards on test benches accredited by the
                    JWTC — the Japan Light Alloy Automotive Wheel Testing Council. The same tests OEM wheels pass before they reach the road.
                </p>
                <dl className={styles.facts}>
                    {FACTS.map((f) => (
                        <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>
                    ))}
                </dl>
            </div>

            <ol className={styles.tests}>
                {QUALITY_TESTS.map((t, i) => (
                    <li key={t.code}>
                        <small>{String(i + 1).padStart(2, "0")} · {t.code}</small>
                        <h3>{t.name}</h3>
                        <p>{t.text}</p>
                    </li>
                ))}
            </ol>

            <figure className={styles.cert}>
                <button type="button" className={styles.certButton} onClick={() => setOpen(true)} aria-label="Open the JWTC Certificate of Accreditation">
                    <Image src="/quality/jwtc-certificate-preview.webp" alt="JWTC Certificate of Accreditation for VIA wheel test equipment" width={900} height={1273} sizes="(max-width: 800px) 70vw, 300px" />
                    <span>View certificate ↗</span>
                </button>
                <figcaption>
                    <strong>Certificate of Accreditation</strong>
                    Japan Light Alloy Automotive Wheel Testing Council · Approval nos. VIA A-230, B-217, C-288, C-289 · Valid to Feb 2029
                </figcaption>
            </figure>

            {open && (
                <div className={styles.lightbox} role="dialog" aria-modal="true" aria-label="JWTC Certificate of Accreditation" onClick={close}>
                    <button type="button" className={styles.close} onClick={close} aria-label="Close">×</button>
                    <div className={styles.lbScroll} onClick={(e) => e.stopPropagation()}>
                        <Image src="/quality/jwtc-certificate.webp" alt="JWTC Certificate of Accreditation for VIA wheel test equipment" width={2000} height={2829} sizes="(max-width: 900px) 100vw, 900px" />
                    </div>
                </div>
            )}
        </section>
    );
}
