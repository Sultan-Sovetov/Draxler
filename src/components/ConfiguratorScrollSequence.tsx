"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { PHONE_QUERY, isSafari } from "@/lib/device";

/**
 * Scroll-driven car reveal (homepage: BMW M5 in Nardo Grey; project pages: that project's car), baked from the real 3D scene (see /dev-record +
 * tools/build-configurator-frames.mjs) into a WebP image sequence drawn on a 2D canvas.
 *
 *  - Zero WebGL / Three.js until the user clicks "Enter Configurator".
 *  - Frames load only when the section approaches the viewport, coarse-to-fine
 *    (every 16th frame first, then 8th, 4th…), so scrubbing works almost immediately.
 *  - Playback is eased toward the scroll target every animation frame and
 *    neighbouring frames are cross-blended, so motion stays fluid at 60 fps
 *    instead of stepping like a slideshow.
 *  - The last frame is rendered from the exact camera pose the live configurator
 *    starts at, so the hand-off to real 3D is seamless.
 */

const CarConfigurator = dynamic(() => import("@/components/CarConfigurator"), { ssr: false });

type Variant = { dir: string; count: number; w: number; h: number };

/** A baked sequence: frames live in `${base}/{d1920,d1280,m720}/NNN.webp`. */
export type SequenceSource = { base: string; desktopCount: number; mobileCount: number; hasD1920?: boolean };

const BG = "#e6e6ea";
/** The homepage study: BMW M5 (G90) in Nardo Grey. Frames are baked from the same model + paint. */
export const HOME_CAR_PATH = "/car-models/bmw/bmw_m5_2024.glb";
export const NARDO_GREY = "#7c7f82";
export const HOME_SEQUENCE: SequenceSource = { base: "/configurator-seq", desktopCount: 300, mobileCount: 240, hasD1920: true };
const frameUrl = (v: Variant, i: number) => `${v.dir}/${String(i).padStart(3, "0")}.webp`;

function pickVariant(src: SequenceSource): { variant: Variant; phone: boolean } {
    const phone = window.matchMedia(PHONE_QUERY).matches;
    const portrait = window.innerHeight / window.innerWidth > 1.15;
    const m720: Variant = { dir: `${src.base}/m720`, count: src.mobileCount, w: 720, h: 1280 };
    const d1280: Variant = { dir: `${src.base}/d1280`, count: src.desktopCount, w: 1280, h: 720 };
    const d1920: Variant = { dir: `${src.base}/d1920`, count: src.desktopCount, w: 1920, h: 1080 };
    if (phone || portrait) return { variant: m720, phone };
    // Safari keeps every decoded frame in memory and evicts under pressure (then re-decodes
    // synchronously while scrubbing). 1280 frames are ~2.3× less memory and look the same.
    if (isSafari() || !src.hasD1920) return { variant: d1280, phone: false };
    const px = window.innerWidth * Math.min(window.devicePixelRatio || 1, 2);
    return { variant: px > 1500 ? d1920 : d1280, phone: false };
}

type Frame = HTMLImageElement | ImageBitmap;

/** Load order: 0, last, then progressively finer strides so any scroll position has a nearby frame. */
function loadOrder(count: number) {
    const order: number[] = [0, count - 1];
    const seen = new Set(order);
    for (let stride = 16; stride >= 1; stride /= 2) {
        for (let i = 0; i < count; i += stride) {
            if (!seen.has(i)) { seen.add(i); order.push(i); }
        }
    }
    return order;
}

type Props = {
    source?: SequenceSource;
    modelPath?: string;
    color?: string;
    exposure?: number;
    /** Project pages: the live configurator only offers this one car. */
    lockModel?: boolean;
    /** Small label pinned over the stage. */
    label?: string;
    ariaLabel?: string;
    /** Used in the phone "request a render" message. */
    carName?: string;
    sectionId?: string;
};

export default function ConfiguratorScrollSequence({
    source = HOME_SEQUENCE,
    modelPath = HOME_CAR_PATH,
    color = NARDO_GREY,
    exposure,
    lockModel = false,
    label = "Interactive Experience",
    ariaLabel = "BMW M5 in Nardo Grey on DRAXLER forged wheels, camera sweeping from above to a front three-quarter view",
    carName = "car",
    sectionId = "configurator",
}: Props) {
    const trackRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const framesRef = useRef<(Frame | null)[]>([]);
    /** Safari: load every 3rd frame (cross-blending hides the gap) to bound decoded memory. */
    const strideRef = useRef(1);
    const variantRef = useRef<Variant | null>(null);
    const targetRef = useRef(0);
    const currentRef = useRef(0);
    const drawnRef = useRef(-1);
    const [phone, setPhone] = useState(false);
    const [atEnd, setAtEnd] = useState(false);
    const [firstFrame, setFirstFrame] = useState(false);
    const [mode, setMode] = useState<"idle" | "loading" | "live">("idle");

    /* ── Draw a (fractional) frame index with neighbour blending, object-fit: cover ── */
    const draw = useCallback((pos: number) => {
        const canvas = canvasRef.current;
        const v = variantRef.current;
        if (!canvas || !v) return;
        const ctx = canvas.getContext("2d", { alpha: false });
        if (!ctx) return;
        const frames = framesRef.current;

        const nearestLoaded = (i: number) => {
            if (frames[i]) return i;
            for (let d = 1; d < v.count; d++) {
                if (frames[i - d]) return i - d;
                if (frames[i + d]) return i + d;
            }
            return -1;
        };

        const base = Math.floor(pos);
        // Prefer the loaded frame at or just before `pos`, so blending always moves forward.
        let a = -1;
        for (let k = Math.min(base, v.count - 1); k >= Math.max(0, base - strideRef.current + 1); k--) {
            if (frames[k]) { a = k; break; }
        }
        if (a < 0) a = nearestLoaded(Math.min(base, v.count - 1));
        if (a < 0) return;
        // Next loaded frame after `a` (1 ahead normally, 2 ahead with Safari's stride).
        let bIdx = -1;
        for (let k = base + 1; k <= Math.min(base + strideRef.current, v.count - 1); k++) {
            if (frames[k]) { bIdx = k; break; }
        }
        const b = bIdx > a ? bIdx : -1;

        const cw = canvas.width;
        const ch = canvas.height;
        const scale = Math.max(cw / v.w, ch / v.h);
        const dw = v.w * scale;
        const dh = v.h * scale;
        const dx = (cw - dw) / 2;
        const dy = (ch - dh) / 2;

        ctx.globalAlpha = 1;
        ctx.drawImage(frames[a]!, dx, dy, dw, dh);
        const blend = b >= 0 ? (pos - a) / (b - a) : 0;
        if (b >= 0 && blend > 0.02 && a <= base) {
            ctx.globalAlpha = Math.min(1, blend);
            ctx.drawImage(frames[b]!, dx, dy, dw, dh);
            ctx.globalAlpha = 1;
        }
    }, []);

    /* ── Size canvas to its box (capped DPR keeps fill-rate cheap) ── */
    const resize = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        // Never allocate more canvas pixels than the source frames have (cover-fit):
        // on a Retina Mac this was a 3360×1890 canvas filled from 1920px frames every rAF.
        const v = variantRef.current;
        const coverScale = v ? Math.max(rect.width / v.w, rect.height / v.h) : 1;
        const maxDpr = v ? 1 / Math.max(coverScale, 1e-3) : 1.75;
        const dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 1.75, maxDpr));
        const w = Math.round(rect.width * dpr);
        const h = Math.round(rect.height * dpr);
        if (canvas.width !== w || canvas.height !== h) {
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext("2d", { alpha: false });
            if (ctx) { ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = isSafari() ? "low" : "high"; }
            drawnRef.current = -1;
        }
    }, []);

    /* ── Pick variant, lazy-load frames when the section approaches ── */
    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;
        const { variant, phone: isPhone } = pickVariant(source);
        variantRef.current = variant;
        framesRef.current = new Array(variant.count).fill(null);
        setPhone(isPhone);

        let cancelled = false;
        const safari = isSafari();
        const stride = safari ? 3 : 1;
        strideRef.current = stride;
        // Safari: ImageBitmaps (decoded once, never lazily re-decoded on draw) for a bounded set.
        // Elsewhere all frames stay as decoded <img>; ~300 bitmaps would pin >1 GB of memory.
        const canBitmap = safari && typeof createImageBitmap === "function";
        const startLoading = () => {
            const order = loadOrder(variant.count).filter((i) => i % stride === 0 || i === variant.count - 1);
            let cursor = 0;
            const PARALLEL = 6;
            const next = () => {
                if (cancelled || cursor >= order.length) return;
                const i = order[cursor++];
                const img = new Image();
                img.decoding = "async";
                img.src = frameUrl(variant, i);
                img.decode()
                    // ImageBitmap = decoded once, GPU-ready, never lazily re-decoded on draw.
                    .then(() => (canBitmap ? createImageBitmap(img).catch(() => img) : img))
                    .then((frame) => {
                        if (cancelled) { if ("close" in frame) frame.close(); return; }
                        framesRef.current[i] = frame;
                        drawnRef.current = -1; // allow redraw with better frame
                        if (i === 0) setFirstFrame(true);
                    })
                    .catch(() => { /* skip missing frame */ })
                    .finally(next);
            };
            for (let k = 0; k < PARALLEL; k++) next();
        };

        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    io.disconnect();
                    startLoading();
                }
            },
            { rootMargin: "120% 0px" }
        );
        io.observe(track);
        return () => {
            cancelled = true;
            io.disconnect();
            framesRef.current.forEach((f) => { if (f && "close" in f) f.close(); });
        };
    }, [source]);

    /* ── Scroll → target progress; rAF eases current toward it (≈ GSAP scrub: 1) ── */
    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;
        let raf = 0;
        let running = false;
        let lastEnd = false;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        const measure = () => {
            const rect = track.getBoundingClientRect();
            const total = rect.height - window.innerHeight;
            const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
            targetRef.current = p;
            const end = p > 0.95;
            if (end !== lastEnd) { lastEnd = end; setAtEnd(end); }
            return rect.bottom > 0 && rect.top < window.innerHeight;
        };

        const tick = () => {
            const v = variantRef.current;
            const target = targetRef.current;
            const cur = currentRef.current;
            const next = reduced ? target : cur + (target - cur) * 0.14;
            currentRef.current = Math.abs(target - next) < 0.0004 ? target : next;
            if (v) {
                const pos = currentRef.current * (v.count - 1);
                const key = Math.round(pos * 50); // redraw only when the blended image changes
                if (key !== drawnRef.current) {
                    drawnRef.current = key;
                    draw(pos);
                }
            }
            if (currentRef.current !== target || drawnRef.current === -1) {
                raf = requestAnimationFrame(tick);
            } else {
                running = false;
            }
        };

        const kick = () => {
            const visible = measure();
            if (visible && !running) {
                running = true;
                raf = requestAnimationFrame(tick);
            }
        };

        const onResize = () => { resize(); kick(); };
        resize();
        kick();
        window.addEventListener("scroll", kick, { passive: true });
        window.addEventListener("resize", onResize);
        // Re-kick periodically while frames stream in so better frames replace placeholders.
        const loadKick = window.setInterval(() => { if (drawnRef.current === -1) kick(); }, 120);
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("scroll", kick);
            window.removeEventListener("resize", onResize);
            window.clearInterval(loadKick);
        };
    }, [draw, resize]);

    /* ── Live 3D: mounted only after an explicit click ── */
    const enter = useCallback(() => {
        if (mode !== "idle") return;
        setMode("loading");
    }, [mode]);

    const exit = useCallback(() => {
        setMode("idle");
        document.body.style.overflow = "";
    }, []);

    useEffect(() => {
        if (mode !== "loading") return;
        // Hold the page still while the 3D boots behind the final frame.
        document.body.style.overflow = "hidden";
        window.dispatchEvent(new CustomEvent("configurator-active", { detail: { active: true } }));
    }, [mode]);

    return (
        <section id={sectionId} className="cfg-seq" aria-label="Interactive 3D configurator">
            <div ref={trackRef} className="cfg-seq-track">
                <div className="cfg-seq-stage">
                    <canvas
                        ref={canvasRef}
                        className={`cfg-seq-canvas${firstFrame ? " is-ready" : ""}`}
                        style={{ background: BG }}
                        role="img"
                        aria-label={ariaLabel}
                    />

                    <div className="car-config-title">
                        <span className="car-config-label">{label}</span>
                    </div>

                    <AnimatePresence>
                        {atEnd && mode === "idle" && (
                            <motion.div
                                className="cfg-seq-actions"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 6 }}
                                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            >
                                {phone ? (
                                    <>
                                        <Link href="/catalog" className="car-config-action-btn">Browse Wheels</Link>
                                        <a
                                            href={`https://wa.me/77027543948?text=${encodeURIComponent(`Hi DRAXLER, I'd like a 3D render of wheels on my ${carName}`)}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="cfg-seq-sublink"
                                        >
                                            Request a 3D render of your car
                                        </a>
                                    </>
                                ) : (
                                    <button type="button" className="car-config-action-btn" onClick={enter}>
                                        Enter Configurator
                                    </button>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {mode !== "idle" && (
                <div className={`cfg-live-layer${mode === "live" ? " is-live" : ""}`}>
                    <CarConfigurator
                        startActive
                        initialModelPath={modelPath}
                        onlyModelPath={lockModel ? modelPath : undefined}
                        initialCarColor={color}
                        toneMappingExposure={exposure}
                        onReady={() => setMode("live")}
                        onExit={exit}
                    />
                </div>
            )}

            <AnimatePresence>
                {mode === "loading" && (
                    <motion.div
                        className="cfg-live-loading"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <span className="cfg-live-spinner" aria-hidden />
                        <span className="cfg-live-loading-text">Preparing 3D configurator</span>
                        <button type="button" className="cfg-live-cancel" onClick={exit}>Cancel</button>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
