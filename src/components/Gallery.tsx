"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LimitlessDockRow from "@/components/LimitlessDockRow";
import { useIsPhone } from "@/lib/device";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

const galleryItems = [
    {
        src: "/gallery/any_style.mp4",
        name: "Any Finish",
        description: "We produce high-performance wheels in any texture-Brushed, Polished, Gloss, Satin, or Matte-with an extensive signature color palette. From dual-tone paint to matching your brake hardware, we ensure a cohesive factory-plus look that serves as your personal signature."
    },
    {
        src: "/gallery/any_design.mp4",
        name: "Any Design",
        description: "Our engineers translate your sketches, references, or ideas into production-ready forged wheel designs without compromise. We manufacture any style-from authentic factory looks and tuning house concepts to bespoke custom projects. Even from a rough hand-drawn sketch, we bring your vision to life with perfect structural integrity."
    },
    {
        src: "/gallery/any_wheels.mp4",
        name: "Any Wheels",
        description: "Monoblock, multi-piece, beadlock, or concave—built for supercars, SUVs, trucks, and classics. Any size from 16\" to 26\" with perfect fitment guaranteed. Offset, bolt pattern, and brake clearance are engineered to your exact application."
    },
];

/** New arrivals: indicative price per single wheel; each card opens the Off-Road catalog. */
const newArrivals = [
    { src: "/limitless/roller0-Photoroom.png", name: "DRX-401", finish: "Satin bronze", price: 690, href: "/catalog/offroad" },
    { src: "/limitless/roller1-Photoroom.png", name: "DRX-402", finish: "Matte silver", price: 640, href: "/catalog/offroad" },
    { src: "/limitless/roller2-Photoroom.png", name: "DRX-403", finish: "Satin gunmetal", price: 660, href: "/catalog/offroad" },
    { src: "/limitless/roller3-Photoroom.png", name: "DRX-404", finish: "Gloss black", price: 620, href: "/catalog/offroad" },
    { src: "/limitless/roller4-Photoroom.png", name: "DRX-405", finish: "Rose bronze", price: 720, href: "/catalog/offroad" },
    { src: "/limitless/roller5-Photoroom.png", name: "DRX-406", finish: "Satin gold", price: 760, href: "/catalog/offroad" },
];

export default function Gallery() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
    const [playingStates, setPlayingStates] = useState<boolean[]>([false, false, false]);
    const [visible, setVisible] = useState(false);
    const [isTouchDevice, setIsTouchDevice] = useState(false);
    const isPhone = useIsPhone();

    // Phones: only the video actually on screen plays (instead of all three at once).
    useEffect(() => {
        if (!isPhone || !visible) return;
        const videos = videoRefs.current.filter((v): v is HTMLVideoElement => Boolean(v));
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const video = entry.target as HTMLVideoElement;
                    const index = videoRefs.current.indexOf(video);
                    if (entry.isIntersecting) {
                        video.play().catch(() => undefined);
                    } else {
                        video.pause();
                    }
                    setPlayingStates((prev) => {
                        const next = [...prev];
                        next[index] = entry.isIntersecting;
                        return next;
                    });
                });
            },
            { threshold: 0.6 }
        );
        videos.forEach((v) => observer.observe(v));
        return () => observer.disconnect();
    }, [isPhone, visible]);

    useEffect(() => {
        const media = window.matchMedia("(hover: none), (pointer: coarse)");
        const update = () => setIsTouchDevice(media.matches);
        update();
        media.addEventListener("change", update);
        return () => media.removeEventListener("change", update);
    }, []);

    // IntersectionObserver — only set video src when gallery enters viewport
    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { rootMargin: "200px" }
        );

        observer.observe(section);
        return () => observer.disconnect();
    }, []);

    const handleVideoEnter = (index: number) => {
        const video = videoRefs.current[index];
        if (!video) return;

        setPlayingStates((prev) => {
            const next = [...prev];
            next[index] = true;
            return next;
        });

        const playPromise = video.play();
        if (playPromise) {
            playPromise
                .then(() => {
                    // playing state is set optimistically on hover enter
                })
                .catch(() => {
                    setPlayingStates((prev) => {
                        const next = [...prev];
                        next[index] = false;
                        return next;
                    });
                    // no-op: browser may block play before user interaction in some edge cases
                });
        }
    };

    const handleVideoLeave = (index: number) => {
        const video = videoRefs.current[index];
        if (!video) return;
        video.pause();
        setPlayingStates((prev) => {
            const next = [...prev];
            next[index] = false;
            return next;
        });
    };

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const isMobile = window.matchMedia("(max-width: 900px)").matches;
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const shouldLighten = isMobile || prefersReducedMotion;
        const profileStart = performance.now();

        const ctx = gsap.context(() => {
            gsap.from(section.querySelector(".gallery-limitless-rims"), {
                y: 30,
                opacity: 0,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: section,
                    start: "top 75%",
                    once: true,
                },
            });

            const pillars = section.querySelectorAll(".gallery-pillar");
            if (!pillars.length) return;

            if (shouldLighten) {
                gsap.fromTo(
                    pillars,
                    { opacity: 0, y: 18 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.65,
                        stagger: 0.08,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: section.querySelector(".gallery-container"),
                            start: "top 86%",
                            once: true,
                            invalidateOnRefresh: true,
                        },
                    }
                );
                return;
            }

            // Single batched trigger is cheaper than one trigger per pillar.
            gsap.fromTo(
                pillars,
                { clipPath: "inset(100% 0 0 0)" },
                {
                    clipPath: "inset(0% 0 0 0)",
                    duration: 1.1,
                    stagger: 0.1,
                    ease: "power3.inOut",
                    force3D: true,
                    scrollTrigger: {
                        trigger: section.querySelector(".gallery-container"),
                        start: "top 80%",
                        once: true,
                        invalidateOnRefresh: true,
                    },
                }
            );
        });

        if (process.env.NODE_ENV !== "production") {
            const setupMs = Math.round(performance.now() - profileStart);
            console.info(`[perf][Gallery] ScrollTrigger setup: ${setupMs}ms`);
        }

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="gallery-section" id="bespoke">
            <div className="gallery-limitless-rims" aria-labelledby="new-arrivals-heading">
                <h2 id="new-arrivals-heading" className="gallery-section-label gallery-section-label--limitless">NEW ARRIVALS</h2>
                <LimitlessDockRow items={newArrivals} />
            </div>

            {/* Stable outer wrapper — fixed height, overflow hidden.
                Hover-driven flex changes happen INSIDE this box,
                so Lenis / ScrollTrigger never see a layout shift. */}
            <div className="gallery-stable-wrapper">
                <div className="gallery-container">
                    {galleryItems.map((item, index) => (
                        <div
                            key={index}
                            className="gallery-pillar"
                            onMouseEnter={() => handleVideoEnter(index)}
                            onMouseLeave={() => handleVideoLeave(index)}
                        >
                            <video
                                ref={(el) => {
                                    videoRefs.current[index] = el;
                                }}
                                src={visible ? item.src : undefined}
                                className="gallery-pillar-media"
                                muted
                                loop
                                playsInline
                                autoPlay={isTouchDevice && visible && isPhone === false}
                                preload="metadata"
                            />
                            <div className={`gallery-pillar-pause-dim${playingStates[index] ? ' is-playing' : ''}`} />
                            <div className="gallery-pillar-overlay">
                                <div className="gallery-pillar-copy">
                                    <div className="gallery-pillar-name">{item.name}</div>
                                    <p className="gallery-pillar-description">{item.description}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
