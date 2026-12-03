"use client";

import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/Footer";
import SiteFaq from "@/components/faq/SiteFaq";
import { useMemo } from "react";
import { wheelHref, wheelImage, type ProjectStudy } from "@/lib/project-studies";
import FitmentGuide from "./FitmentGuide";
import ConfiguratorScrollSequence, { type SequenceSource } from "@/components/ConfiguratorScrollSequence";
import styles from "./study.module.css";

export default function StudyClient({ study }: { study: ProjectStudy }) {
    const name = `${study.make} ${study.model}`;
    const cfg = study.configurator;
    const sequence = useMemo<SequenceSource | null>(
        () => (cfg ? { base: cfg.sequence.base, hasD1920: cfg.sequence.hasD1920, desktopCount: 300, mobileCount: 240 } : null),
        [cfg],
    );
    let n = 3;
    const idx = () => String(++n).padStart(2, "0");
    const credits = [study.hero, ...study.gallery, study.editorial.image].filter((img) => img.credit);
    const uniqueCredits = [...new Map(credits.map((c) => [c.src, c])).values()];

    return (
        <main className={styles.page}>
            <section className={styles.hero}>
                <Image src={study.hero.src} alt={study.hero.label} className={styles.heroImage} width={2560} height={1440} sizes="100vw" priority />
                <div className={styles.heroShade} />
                <div className={styles.heroType}>
                    <span>DRAXLER / OUR PROJECTS / {study.number}</span>
                    <h1 style={{ ["--hero-word" as string]: Math.max(...study.heroLines.join(" ").split(/[\s\-‑/]+/).map((w) => w.length)) }}>{study.heroLines[0]}{" "}<br /><i>{study.heroLines[1]}</i></h1>
                </div>
                <div className={styles.heroFoot}><span>{study.years}</span><span>Scroll to explore ↓</span></div>
            </section>

            <section className={styles.intro}>
                <div className={styles.introIndex}>01 / THE STUDY</div>
                <h2>{study.intro.headline[0]}{" "}<br />{study.intro.headline[1]}</h2>
                <div className={styles.introCopy}>
                    <p>{study.intro.lead}</p>
                    <p>{study.intro.body}</p>
                </div>
                <div className={styles.rimFeature}>
                    <div className={styles.rimCopy}>
                        <span>{study.wheelsKicker}</span>
                        <strong>Choose your <br />architecture.</strong>
                        <p>Four DRAXLER designs selected for the {study.model}. Open any wheel to see its finishes, sizes and details.</p>
                    </div>
                    <div className={styles.rimVisuals}>
                        {study.wheels.map((wheel, index) => (
                            <Link className={styles.rimCard} href={wheelHref(wheel)} key={wheel.model}>
                                <span className={styles.rimNumber}>0{index + 1}</span>
                                <Image src={wheelImage(wheel)} alt={`${wheel.model} forged wheel for the ${name}`} width={600} height={600} sizes="(max-width: 800px) 50vw, 18vw" />
                                <span className={styles.rimCardInfo}><strong>{wheel.model}</strong><small>{wheel.description}</small><i>View wheel <b aria-hidden="true">↗</b></i></span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <section className={styles.gallerySection} aria-labelledby="gallery-heading">
                <div className={styles.sectionHeader}><span>02 / ON THE ROAD</span><h2 id="gallery-heading">{study.galleryHeading}</h2></div>
                <div className={styles.gallery}>
                    {study.gallery.map((item, index) => (
                        <figure className={`${styles.galleryItem} ${styles[`item${index}`]}`} key={item.src + index}>
                            <Image src={item.src} alt={item.label} width={1600} height={1000} sizes="(max-width: 800px) 100vw, 60vw" />
                            <figcaption><span>{item.label}</span><b>+</b></figcaption>
                        </figure>
                    ))}
                </div>
            </section>

            <FitmentGuide data={study.fitment} />

            {cfg && sequence && (
                <section className={styles.configuratorSection} aria-labelledby="configurator-heading">
                    <div className={styles.sectionHeader}>
                        <span>{idx()} / INTERACTIVE FITMENT</span>
                        <h2 id="configurator-heading">{cfg.headline[0]}{" "}<br />{cfg.headline[1]}</h2>
                        <p>{cfg.text}</p>
                    </div>
                    <ConfiguratorScrollSequence
                        source={sequence}
                        modelPath={cfg.modelPath}
                        color={cfg.color}
                        exposure={cfg.exposure}
                        lockModel
                        label="Interactive fitment"
                        ariaLabel={`${name} 3D model on DRAXLER forged wheels, camera sweeping from above to a front three-quarter view`}
                        carName={name}
                    />
                </section>
            )}

            <section className={styles.editorial}>
                <div className={styles.editorialImage}><Image src={study.editorial.image.src} alt={study.editorial.image.label} width={1600} height={1200} sizes="(max-width: 800px) 100vw, 58vw" /></div>
                <div className={styles.editorialCopy}>
                    <span>{idx()} / ENGINEERED INDIVIDUALITY</span>
                    <h2>{study.editorial.headline[0]}{" "}<br />{study.editorial.headline[1]}</h2>
                    <p>{study.editorial.paragraphs[0]}</p>
                    <p>{study.editorial.paragraphs[1]}</p>
                </div>
            </section>

            <SiteFaq tone="light" eyebrow={`${idx()} / QUESTIONS`} extra={study.faq.map(([q, a]) => ({ q, a }))} />

            {uniqueCredits.length > 0 && (
                <details className={styles.credits}>
                    <summary>Photography credits</summary>
                    <p>Photography via Wikimedia Commons: {uniqueCredits.map((c) => c.credit).filter((v, i, a) => a.indexOf(v) === i).join("; ")}.</p>
                </details>
            )}

            <div className="pdp-page-footer"><Footer /></div>
        </main>
    );
}
