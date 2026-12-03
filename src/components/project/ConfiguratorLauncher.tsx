"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import styles from "./study.module.css";

const CarConfigurator = dynamic(() => import("@/components/CarConfigurator"), { ssr: false });

/**
 * Project-page 3D: a baked poster frame of the car (same scene, same camera end pose)
 * and a button. WebGL, Three.js and the GLB are only downloaded after the click,
 * then the live configurator fades in over the poster — locked to this one model.
 */
export default function ConfiguratorLauncher({
    poster,
    alt,
    modelPath,
    color,
    exposure,
    label,
    phone,
}: {
    poster: string;
    alt: string;
    modelPath: string;
    color?: string;
    exposure?: number;
    label: string;
    phone: boolean | null;
}) {
    const [mode, setMode] = useState<"idle" | "loading" | "live">("idle");
    const rootRef = useRef<HTMLDivElement>(null);
    const launch = () => {
        // Centre the poster first so the loading state sits over the car, then boot WebGL.
        rootRef.current?.scrollIntoView({ block: "center", behavior: "instant" as ScrollBehavior });
        setMode((m) => (m === "idle" ? "loading" : m));
    };

    const exit = useCallback(() => {
        setMode("idle");
        document.body.style.overflow = "";
        window.dispatchEvent(new CustomEvent("configurator-active", { detail: { active: false } }));
    }, []);

    useEffect(() => {
        if (mode !== "loading") return;
        document.body.style.overflow = "hidden";
        window.dispatchEvent(new CustomEvent("configurator-active", { detail: { active: true } }));
    }, [mode]);

    useEffect(() => () => { document.body.style.overflow = ""; }, []);

    return (
        <div className={styles.launcher} ref={rootRef}>
            <Image src={poster} alt={alt} fill sizes="100vw" className={styles.launcherPoster} />
            <div className={styles.launcherUi}>
                {phone ? (
                    <a
                        className={styles.launcherBtn}
                        href={`https://wa.me/77027543948?text=${encodeURIComponent(`Hi DRAXLER, I'd like a 3D render of wheels on my ${label}`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Request a 3D render
                    </a>
                ) : (
                    <button type="button" className={styles.launcherBtn} onClick={launch}>
                        Launch 3D configurator
                    </button>
                )}
                <small>{phone ? "The live 3D configurator runs on desktop" : `${label} · every compatible DRAXLER wheel`}</small>
            </div>

            {mode !== "idle" && (
                <div className={`cfg-live-layer${mode === "live" ? " is-live" : ""}`}>
                    <CarConfigurator
                        startActive
                        onlyModelPath={modelPath}
                        initialCarColor={color}
                        toneMappingExposure={exposure}
                        onReady={() => setMode("live")}
                        onExit={exit}
                    />
                </div>
            )}
            <AnimatePresence>
                {mode === "loading" && (
                    <motion.div className="cfg-live-loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                        <span className="cfg-live-spinner" aria-hidden />
                        <span className="cfg-live-loading-text">Preparing 3D configurator</span>
                        <button type="button" className="cfg-live-cancel" onClick={exit}>Cancel</button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
