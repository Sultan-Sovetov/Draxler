"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const HERO_IMAGES = [
    "/hero/h1-ford-raptor-r.jpg",
    "/hero/h2-porsche-911-gt3.png",
    "/hero/h3-range-rover-sv.png",
    "/hero/h4-mercedes-g63.png",
    "/hero/h5-lamborghini-urus.png",
    "/hero/h6-bmw-m5.jpg",
    "/hero/h7-corvette-z06.jpg",
];

const AUTOPLAY_MS = 3000;
const FADE_MS = 1800;
const IMAGE_COUNT = HERO_IMAGES.length;

export default function HeroSlider() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [previousIndex, setPreviousIndex] = useState<number | null>(null);
    const autoplayRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const fadeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const clearFadeTimer = useCallback(() => {
        if (fadeTimeoutRef.current) clearTimeout(fadeTimeoutRef.current);
    }, []);

    const queuePreviousCleanup = useCallback(() => {
        if (fadeTimeoutRef.current) clearTimeout(fadeTimeoutRef.current);
        fadeTimeoutRef.current = setTimeout(() => {
            setPreviousIndex(null);
        }, FADE_MS);
    }, []);

    const changeSlide = useCallback((nextIndex: number) => {
        setActiveIndex((prev) => {
            if (prev === nextIndex) return prev;
            setPreviousIndex(prev);
            return nextIndex;
        });
    }, []);

    const goTo = useCallback((nextIndex: number) => {
        changeSlide(nextIndex);
    }, [changeSlide]);

    const goNext = useCallback(() => {
        setActiveIndex((prev) => {
            const next = (prev + 1) % IMAGE_COUNT;
            setPreviousIndex(prev);
            return next;
        });
    }, []);

    const goPrev = useCallback(() => {
        setActiveIndex((prev) => {
            const next = (prev - 1 + IMAGE_COUNT) % IMAGE_COUNT;
            setPreviousIndex(prev);
            return next;
        });
    }, []);

    useEffect(() => {
        if (autoplayRef.current) clearTimeout(autoplayRef.current);
        autoplayRef.current = setTimeout(() => {
            setActiveIndex((prev) => {
                const next = (prev + 1) % IMAGE_COUNT;
                setPreviousIndex(prev);
                return next;
            });
        }, AUTOPLAY_MS);

        return () => {
            if (autoplayRef.current) clearTimeout(autoplayRef.current);
        };
    }, [activeIndex]);

    useEffect(() => {
        if (previousIndex === null) return;
        queuePreviousCleanup();
    }, [previousIndex, queuePreviousCleanup]);

    useEffect(() => {
        return clearFadeTimer;
    }, [clearFadeTimer]);

    // Only mount previous, active, and next slides
    const mountedIndices = useMemo(() => {
        const set = new Set<number>();
        set.add(activeIndex);
        set.add((activeIndex + 1) % IMAGE_COUNT);
        set.add((activeIndex - 1 + IMAGE_COUNT) % IMAGE_COUNT);
        if (previousIndex !== null) set.add(previousIndex);
        return set;
    }, [activeIndex, previousIndex]);

    return (
        <div className="hero-slider" aria-label="Hero background slider">
            {HERO_IMAGES.map((src, index) => {
                if (!mountedIndices.has(index)) return null;

                const isActive = index === activeIndex;
                const isLeaving = index === previousIndex;
                const slideClass = `hero-slide ${isActive ? "is-active" : ""} ${isLeaving ? "is-leaving" : ""}`;

                return (
                    <div
                        key={src}
                        className={slideClass.trim()}
                        aria-hidden={!isActive}
                    >
                        <Image
                            src={src}
                            alt="DRAXLER Hero"
                            className="hero-slide-image"
                            fill
                            sizes="100vw"
                            quality={100}
                            priority={index === 0}
                            draggable={false}
                        />
                    </div>
                );
            })}

            <div className="hero-slider-bottom-gradient" />

            <div className="hero-slider-arrows" aria-hidden>
                <button
                    type="button"
                    className="hero-slider-arrow hero-slider-arrow--left"
                    onClick={goPrev}
                    aria-label="Previous slide"
                >
                    <ChevronLeft size={22} strokeWidth={1.5} />
                </button>
                <button
                    type="button"
                    className="hero-slider-arrow hero-slider-arrow--right"
                    onClick={goNext}
                    aria-label="Next slide"
                >
                    <ChevronRight size={22} strokeWidth={1.5} />
                </button>
            </div>

            <div className="hero-slider-controls" role="tablist" aria-label="Hero slides">
                {HERO_IMAGES.map((_, index) => (
                    <button
                        key={index}
                        type="button"
                        className={`hero-slider-progress ${activeIndex === index ? "is-active" : ""}`}
                        onClick={() => goTo(index)}
                        aria-label={`Go to slide ${index + 1}`}
                        aria-current={activeIndex === index}
                    />
                ))}
            </div>
        </div>
    );
}
