"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, LoaderCircle, Check, Box, ChevronLeft, ChevronRight, Minus, Plus, ShieldCheck, Ruler, Globe2 } from "lucide-react";
import gsap from "gsap";
import { getProductBySlug, getWheelMeta, PRICE_FROM_USD, WHEEL_SIZES, type WheelType } from "@/lib/catalog-data";
import { supabase } from "@/lib/supabase";
import type { DBProduct } from "@/app/catalog/CatalogClient";
import Footer from "@/components/Footer";

/* ═══════════════════════════════════════════ */
/*           CATEGORY HERO BACKGROUNDS         */
/* ═══════════════════════════════════════════ */
const categoryHeroImage: Record<string, string> = {
    vip: "/catalog/luxury phantom.jpg",
    offroad: "/catalog/offroad ford.jpg",
    sport: "/catalog/sport porsche.jpg",
};

/* ═══════════════════════════════════════════ */
/*              SEO ACCORDION DATA             */
/* ═══════════════════════════════════════════ */
interface SeoSection {
    title: string;
    content: React.ReactNode;
    defaultOpen?: boolean;
}

const SEO_SECTIONS: SeoSection[] = [
    {
        title: "DESCRIPTION",
        defaultOpen: true,
        content: (
            <>
                <h4>Exclusive Custom Forged Wheels Tailored to Your Vehicle</h4>
                <p>
                    Any wheel design presented can be custom-made for your car in any size and color
                    configuration. To ensure a 100% perfect fitment before manufacturing begins, we
                    provide precise 3D wheel renderings based on your vehicle&apos;s exact dimensions and
                    specifications.
                </p>
                <p className="seo-sub-label">Available Wheel Configurations:</p>
                <ul>
                    <li>Monoblock wheels</li>
                    <li>2-piece and 3-piece modular wheels</li>
                    <li>Beadlock wheels for drag racing and off-road applications</li>
                </ul>
            </>
        ),
    },
    {
        title: "PREMIUM MATERIALS & ENGINEERING SPECIFICATIONS",
        content: (
            <>
                <p>
                    At DRAXLER, we engineer and manufacture premium custom forged wheels with an
                    uncompromising attention to detail.
                </p>
                <ul>
                    <li>
                        <strong>Aerospace-Grade 6061-T6 Forged Aluminum:</strong> Our forged billet
                        blanks are produced using high-pressure forging (up to 12,000 tons). This
                        refines the grain structure, minimizes porosity, and delivers an exceptional
                        strength-to-weight ratio.
                    </li>
                    <li>
                        <strong>Forged Magnesium Option:</strong> For hardcore motorsport
                        applications, wheels can be manufactured from ultra-lightweight forged
                        magnesium to significantly reduce unsprung mass and improve track
                        performance.
                    </li>
                    <li>
                        <strong>Any Size &amp; Fitment (15&quot; to 30&quot;):</strong> Fully
                        customizable diameters, widths, offsets (ET), center bores (DIA), bolt
                        patterns (PCD), and centerlock setups. We calculate perfect geometry for
                        both staggered and square setups-ranging from OEM-spec to flush, mild, or
                        aggressive fitments.
                    </li>
                    <li>
                        <strong>Maximum Compatibility:</strong> Engineered for seamless integration
                        with OEM brake systems and Big Brake Kits (BBK), with precise caliper
                        clearances calculated for every application. Fully compatible with factory OE
                        TPMS sensors and factory lug hardware.
                    </li>
                    <li>
                        <strong>Strict Quality Control &amp; Global Standards:</strong> Our
                        manufacturing processes and testing align with leading JWL and VIA compliance
                        benchmarks. Every wheel undergoes rigorous checks for radial/lateral runout,
                        roundness, balance, and finish consistency.
                    </li>
                </ul>
            </>
        ),
    },
    {
        title: "CUSTOM DESIGNS & PREMIUM FINISHES (OPTIONS)",
        content: (
            <>
                <p>
                    Every finish undergoes a multi-stage surface preparation process, followed by
                    premium clear-coat or tinted-clear applications for maximum depth and long-term
                    corrosion resistance.
                </p>
                <ol>
                    <li>
                        <strong>Standard Finishes:</strong> Brushed, polished, satin or gloss clear,
                        precision-machined or milled accents, dual-tone, and advanced chrome options
                        (including gold, black, and electroplated chrome).
                    </li>
                    <li>
                        <strong>Exclusive Upgrades (Available at extra cost):</strong>
                        <ul>
                            <li>Wheel widths above 11.5J</li>
                            <li>Carbon fiber barrels and aerodynamic covers (aero-disc)</li>
                            <li>Titanium lug nuts</li>
                            <li>Weight-saving pocket cut-outs and drilled spokes</li>
                            <li>
                                Floating spinning center caps and custom alloy caps with a milled
                                logo
                            </li>
                            <li>Racing-spec knurled bead seats to prevent tire slippage</li>
                        </ul>
                    </li>
                </ol>
            </>
        ),
    },
    {
        title: "WARRANTY & CUSTOMER SERVICE",
        content: (
            <ul>
                <li>LIFETIME Structural Warranty</li>
                <li>Guaranteed perfect fitment for your specific vehicle</li>
                <li>Excellent wheel balance and absolute roundness guaranteed</li>
                <li>Exceptional, personalized after-sales support</li>
            </ul>
        ),
    },
    {
        title: "SECURE PAYMENT & WORLDWIDE SHIPPING",
        content: (
            <>
                <p className="seo-sub-label">Secured Payment Methods:</p>
                <ul>
                    <li>PayPal (+4.4% fee) | Visa / Mastercard / American Express (via PayPal)</li>
                    <li>Bank Wire Transfer (SWIFT)</li>
                    <li>Cryptocurrency (USDT, BTC, ETH)</li>
                    <li>Alipay / WeChat</li>
                </ul>
                <p className="seo-sub-label">Global Shipping Options:</p>
                <ul>
                    <li>Express Delivery: Fast shipping via DHL, UPS, TNT, or FedEx.</li>
                    <li>
                        AIR Shipping (10–15 days): Customs clearance included. Available for the
                        USA, UK, Australia, EU countries, and select Asian destinations.
                    </li>
                    <li>
                        SEA Shipping (25–45 days): Customs clearance included. Contact us to verify
                        availability for your country.
                    </li>
                    <li>Delivery is available directly to your local international airport or seaport.</li>
                </ul>
            </>
        ),
    },
];

function SeoAccordion({ section }: { section: SeoSection }) {
    const [open, setOpen] = useState(!!section.defaultOpen);
    return (
        <div className={`seo-accordion ${open ? "is-open" : ""}`}>
            <button
                className="seo-accordion-trigger"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
            >
                <span className="seo-accordion-title font-bold">{section.title}</span>
                <span className="seo-accordion-icon">{open ? "–" : "+"}</span>
            </button>
            {open && <div className="seo-accordion-body">{section.content}</div>}
        </div>
    );
}

/* ═══════════════════════════════════════════ */
/*         METAL FINISH DEFINITIONS            */
/* ═══════════════════════════════════════════ */
type FinishType = "polished" | "satin" | "brushed";

interface MetalFinish {
    id: string;
    label: string;
    hex: string;
    type: FinishType;
}

const METAL_FINISHES: MetalFinish[] = [
    { id: "gloss-black", label: "Gloss Black", hex: "#151515", type: "polished" },
    { id: "silver", label: "Silver", hex: "#97a0aa", type: "polished" },
    { id: "gunmetal", label: "Gunmetal", hex: "#555d67", type: "satin" },
    { id: "bronze", label: "Bronze", hex: "#CD7F32", type: "polished" },
    { id: "white", label: "White", hex: "#f2f2f2", type: "satin" },
];
const AVAILABLE_SIZES = WHEEL_SIZES;

const WIDTH_OPTIONS = [
    { id: "7-9.5", label: "7.0J–9.5J" },
    { id: "10-11.5", label: "10.0J–11.5J" },
    { id: "12-14", label: "12.0J–14.0J", note: "Upgrade" },
];

type FinishStyle = { id: string; label: string; icon: React.CSSProperties };
const FINISH_STYLES: FinishStyle[] = [
    { id: "gloss", label: "Gloss", icon: { background: "linear-gradient(135deg,#fff 0%,#d9d9d9 45%,#9a9a9a 100%)" } },
    { id: "satin", label: "Satin / Matte", icon: { background: "#8d9096" } },
    { id: "brushed", label: "Brushed", icon: { background: "repeating-linear-gradient(115deg,#d8d8d8 0 2px,#bdbdbd 2px 4px)" } },
    { id: "polished", label: "Polished", icon: { background: "linear-gradient(135deg,#f6f6f6 0%,#bfc3c8 40%,#ffffff 55%,#9aa0a6 100%)" } },
    { id: "two-tone", label: "Two-Tone", icon: { background: "linear-gradient(135deg,#111 0 50%,#d7d9dc 50% 100%)" } },
    { id: "custom", label: "Custom Color", icon: { background: "conic-gradient(#e44,#fb3,#4c6,#39f,#a4f,#e44)" } },
];

const CONSTRUCTIONS: WheelType[] = ["Monoblock", "2-Piece", "3-Piece", "Beadlock"];
const CONTACT_METHODS = ["WhatsApp", "Telegram", "Phone call", "Email"] as const;
const QTY_PRESETS = [1, 2, 4, 5];

const usd = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/* ── Build metallic tile style per finish ── */
function metalTileStyle(finish: MetalFinish): React.CSSProperties {
    const { hex, type } = finish;

    const reflectionOpacity = type === "polished" ? 0.66 : type === "satin" ? 0.44 : 0.3;
    const highlightSize = type === "polished" ? "42% 32%" : type === "satin" ? "54% 40%" : "62% 48%";

    const brushedOverlay =
        type === "brushed"
            ? "repeating-linear-gradient(90deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 3px)"
            : "";

    const darkenedHex = adjustBrightness(hex, -32);
    const deeperHex = adjustBrightness(hex, -60);
    const edgeHighlightHex = adjustBrightness(hex, 18);

    return {
        width: "100%",
        height: "100%",
        background: [
            brushedOverlay,
            "radial-gradient(circle at 22% 18%, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.12) 26%, transparent 46%)",
            "radial-gradient(circle at 78% 82%, rgba(255,255,255,0.16) 0%, transparent 36%)",
            `radial-gradient(ellipse ${highlightSize} at 33% 22%, rgba(255,255,255,${reflectionOpacity}) 0%, transparent 62%)`,
            `linear-gradient(145deg, ${edgeHighlightHex} 0%, ${hex} 42%, ${darkenedHex} 72%, ${deeperHex} 100%)`,
        ]
            .filter(Boolean)
            .join(", "),
        boxShadow: `
            inset -12px -10px 20px rgba(0,0,0,0.42),
            inset 10px 10px 16px rgba(255,255,255,${reflectionOpacity * 0.34}),
            inset 0 0 0 1px rgba(255,255,255,0.1)
        `,
    };
}

function adjustBrightness(hex: string, amount: number): string {
    const num = parseInt(hex.replace("#", ""), 16);
    const r = Math.max(0, Math.min(255, ((num >> 16) & 0xff) + amount));
    const g = Math.max(0, Math.min(255, ((num >> 8) & 0xff) + amount));
    const b = Math.max(0, Math.min(255, (num & 0xff) + amount));
    return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
}

/* ═══════════════════════════════════════════ */
/*             PRODUCT DETAIL PAGE             */
/* ═══════════════════════════════════════════ */
export default function ProductDetailPage() {
    const params = useParams();
    const categorySlug = params.category as string;
    const productSlug  = params.product as string;
    
    const localResult = getProductBySlug(categorySlug, productSlug);

    const [dbProduct, setDbProduct] = useState<DBProduct | null>(null);
    const [isLoadingDb, setIsLoadingDb] = useState(!localResult);
    const [isNotFound, setIsNotFound] = useState(false);

    useEffect(() => {
        if (localResult) {
            setIsLoadingDb(false);
            return;
        }

        const fetchDbProduct = async () => {
            setIsLoadingDb(true);

            // Try to extract the numeric DB id from the slug (e.g. "drx-101-42" → 42)
            const idMatch = productSlug.match(/-(\d+)$/);
            const dbId = idMatch ? parseInt(idMatch[1], 10) : null;

            let query = supabase
                .from("products")
                .select(`*, product_images ( image_url )`);

            if (dbId !== null) {
                // Fetch by exact ID for precision
                query = query.eq("id", dbId);
            }

            const { data, error } = await query;

            if (error) {
                console.error("SUPABASE QUERY ERROR:", error.message, error.details, error.hint);
                setIsNotFound(true);
            } else if (!data || data.length === 0) {
                setIsNotFound(true);
            } else {
                // If fetched by ID, use the first result; otherwise try slug-based match
                let found: DBProduct | undefined;
                if (dbId !== null) {
                    found = data[0] as DBProduct;
                } else {
                    found = data.find((p: DBProduct) => p.title.toLowerCase().replace(/\s+/g, '-') === productSlug.toLowerCase());
                }

                if (found) {
                    setDbProduct(found as DBProduct);
                } else {
                    setIsNotFound(true);
                }
            }
            setIsLoadingDb(false);
        };

        fetchDbProduct();
    }, [localResult, productSlug]);

    const resolvedProduct = localResult?.product || (dbProduct ? (() => {
        let tags: string[] = [];
        try {
            if (dbProduct.parameters) tags = JSON.parse(dbProduct.parameters).tags || [];
        } catch {}
        const rawImages = dbProduct.product_images || [];
        const imageUrls = rawImages.map((img: { image_url: string }) => img.image_url) || [];
        return {
            name: dbProduct.title,
            image: imageUrls[0] || "/placeholder.png",
            hoverImage: (imageUrls && imageUrls.length > 1) ? imageUrls[1] : (imageUrls[0] || "/placeholder.png"),
            description: dbProduct.description,
            sizes: Array.isArray(dbProduct.sizes) ? dbProduct.sizes : tags,
        };
    })() : null);

    const resolvedCategory = localResult?.category || {
        name: categorySlug === "vip" ? "Luxury Series" : categorySlug === "offroad" ? "Off-Road Series" : "Sport Series",
        displayTitle: categorySlug === "vip" ? "L U X U R Y   S E R I E S" : categorySlug === "offroad" ? "O F F - R O A D   S E R I E S" : "S P O R T   S E R I E S",
    };

    const [selectedFinish, setSelectedFinish] = useState<MetalFinish>(METAL_FINISHES[0]);
    const heroRef = useRef<HTMLDivElement>(null);

    /* ── Lead modal state ── */
    const [showLeadModal, setShowLeadModal] = useState(false);
    const [leadIntent, setLeadIntent] = useState<"order" | "advice">("order");
    const [selectedSize, setSelectedSize] = useState<string | null>(null);
    const [leadName, setLeadName] = useState("");
    const [leadEmail, setLeadEmail] = useState("");
    const [leadPhone, setLeadPhone] = useState("");
    const [leadVehicle, setLeadVehicle] = useState("");
    const [leadCompany, setLeadCompany] = useState("");
    const [leadNotes, setLeadNotes] = useState("");
    const [leadContact, setLeadContact] = useState<(typeof CONTACT_METHODS)[number]>("WhatsApp");
    const [quantity, setQuantity] = useState(4);
    const [selectedWidth, setSelectedWidth] = useState<string | null>(null);
    const [finishStyle, setFinishStyle] = useState<FinishStyle>(FINISH_STYLES[0]);
    const wheelMeta = getWheelMeta(productSlug);
    const [construction, setConstruction] = useState<WheelType>(wheelMeta.type);
    const [activeImage, setActiveImage] = useState(0);
    const widthLabel = WIDTH_OPTIONS.find((w) => w.id === selectedWidth)?.label ?? null;
    const estimate = PRICE_FROM_USD * quantity;
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);
    const [submitError, setSubmitError] = useState("");

    const openLeadModal = useCallback((intent: "order" | "advice") => {
        setLeadIntent(intent);
        setSubmitError("");
        setSubmitSuccess(false);
        setShowLeadModal(true);
    }, []);

    const handleCloseLead = useCallback(() => {
        setShowLeadModal(false);
        setIsSubmitting(false);
        if (submitSuccess) {
            setSubmitSuccess(false);
            setLeadName("");
            setLeadEmail("");
            setLeadPhone("");
            setLeadVehicle("");
        }
    }, [submitSuccess]);

    useEffect(() => {
        if (!showLeadModal) return;
        const onKey = (event: KeyboardEvent) => {
            if (event.key === "Escape") handleCloseLead();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [showLeadModal, handleCloseLead]);

    const leadEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(leadEmail.trim());
    const canSubmitLead = Boolean(leadName.trim() && leadEmailValid && leadPhone.replace(/\D/g, "").length >= 6);

    const handleSubmitLead = useCallback(async (event?: React.FormEvent) => {
        event?.preventDefault();
        if (!canSubmitLead || isSubmitting) return;
        setIsSubmitting(true);
        setSubmitError("");
        try {
            const res = await fetch("/api/configurator-lead", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    source: "Catalog product page",
                    intent: leadIntent === "order" ? "Order configuration" : "Fitment advice",
                    pageUrl: window.location.href,
                    selectedCarModel: leadVehicle.trim(),
                    wheel: {
                        model: resolvedProduct?.name ?? "N/A",
                        category: resolvedCategory.name,
                        finish: `${selectedFinish.label} · ${finishStyle.label}`,
                        finishHex: selectedFinish.hex.toUpperCase(),
                        size: selectedSize ?? "Not selected",
                        width: widthLabel ?? "To be advised",
                        construction,
                        quantity,
                        estimate: `from ${usd(estimate)}`,
                    },
                    customer: {
                        name: leadName.trim(),
                        email: leadEmail.trim(),
                        phone: leadPhone.trim(),
                        message: leadNotes.trim(),
                        contactMethod: leadContact,
                    },
                    company: leadCompany,
                }),
            });
            const data = await res.json().catch(() => null);
            if (!res.ok || !data?.ok) {
                throw new Error(data?.message || "We could not send your request. Please try again.");
            }
            setSubmitSuccess(true);
        } catch (error) {
            setSubmitError(error instanceof Error ? error.message : "We could not send your request. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    }, [canSubmitLead, isSubmitting, leadIntent, leadVehicle, resolvedProduct?.name, resolvedCategory.name, selectedFinish, selectedSize, leadName, leadEmail, leadPhone, leadCompany, finishStyle, widthLabel, construction, quantity, estimate, leadNotes, leadContact]);

    /* ── Entrance animations ── */
    useEffect(() => {
        if (isLoadingDb || isNotFound || !resolvedProduct) return;

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ delay: 0.15 });

            tl.from(".pdp-hero-series", {
                opacity: 0, y: 20, duration: 0.6, ease: "power3.out",
            });

            tl.from(".pdp-breadcrumbs", {
                opacity: 0, y: 12, duration: 0.5, ease: "power3.out",
            }, "-=0.3");

            tl.from(".pdx-gallery", {
                opacity: 0, y: 40, duration: 0.8, ease: "power3.out",
            }, "-=0.25");

            tl.from(".pdx-panel > *", {
                opacity: 0, y: 30, duration: 0.6, stagger: 0.1, ease: "power3.out",
            }, "-=0.5");
        });

        return () => ctx.revert();
    }, [isLoadingDb, isNotFound, resolvedProduct]);

    /* ── Hero parallax on scroll ── */
    useEffect(() => {
        if (isLoadingDb || isNotFound || !resolvedProduct) return;
        
        const hero = heroRef.current;
        if (!hero) return;

        const img = hero.querySelector(".pdp-hero-bg") as HTMLElement | null;
        if (!img) return;

        const onScroll = () => {
            const offset = Math.min(window.scrollY * 0.35, 120);
            img.style.transform = `translateY(${offset}px)`;
        };

        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, [isLoadingDb, isNotFound, resolvedProduct]);

    if (isLoadingDb) {
        return <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}><LoaderCircle className="spin" size={32} /></div>;
    }

    /* ── 404 guard ── */
    if (isNotFound || !resolvedProduct) {
        return (
            <div className="catalog-not-found">
                <h1>Product Not Found</h1>
                <Link href="/catalog">Back to Catalog</Link>
            </div>
        );
    }

    const { name, image, hoverImage, sizes } = resolvedProduct;
    const previewFinish: MetalFinish = selectedFinish;

    // Every design is forged to order from 16" to 26".
    void sizes;
    const displaySizes = AVAILABLE_SIZES;
    const galleryImages = Array.from(
        new Set([image, hoverImage, ...((dbProduct?.product_images ?? []).map((img) => img.image_url))].filter(Boolean))
    );

    const dynamicSeoSections: SeoSection[] = SEO_SECTIONS.map((defaultSection, i) => {
        if (!dbProduct) return defaultSection;

        const sectionNum = i + 1;
        const titleKey = `section_${sectionNum}_title` as keyof DBProduct;
        const textKey = `section_${sectionNum}_text` as keyof DBProduct;

        const dbTitle = dbProduct[titleKey] as string | undefined;
        const dbText = dbProduct[textKey] as string | undefined;

        return {
            title: dbTitle || defaultSection.title,
            defaultOpen: defaultSection.defaultOpen,
            content: dbText ? (
                <div className="whitespace-pre-wrap break-words">
                    {dbText}
                </div>
            ) : defaultSection.content,
        };
    });

    return (
        <>
            {/* ===== TASK 1 — Slim Cinematic Header ===== */}
            <section ref={heroRef} className="pdp-hero" aria-label={resolvedCategory.name}>
                <div
                    className="pdp-hero-bg"
                    style={{
                        backgroundImage: `url('${categoryHeroImage[categorySlug] ?? "/catalog/luxury phantom.jpg"}')`,
                    }}
                />
                <div className="pdp-hero-gradient" />
                <span className="pdp-hero-series">{resolvedCategory.displayTitle}</span>
            </section>

            {/* ===== Breadcrumbs ===== */}
            <nav className="pdp-breadcrumbs" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span className="pdp-bc-sep">/</span>
                <Link href="/catalog">Catalog</Link>
                <span className="pdp-bc-sep">/</span>
                <Link href={`/catalog/${categorySlug}`}>{resolvedCategory.name}</Link>
                <span className="pdp-bc-sep">/</span>
                <span className="pdp-bc-active">{name}</span>
            </nav>

            {/* ===== Product: gallery + configuration panel ===== */}
            <div className="pdx">
                <div className="pdx-gallery">
                    <div className="pdx-stage">
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div
                                key={galleryImages[activeImage]}
                                className="pdx-stage-img"
                                initial={{ opacity: 0, scale: 0.985 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 1.01 }}
                                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            >
                                <Image
                                    src={galleryImages[activeImage]}
                                    alt={`DRAXLER ${name} forged wheel — view ${activeImage + 1}`}
                                    width={1400}
                                    height={1400}
                                    sizes="(max-width: 1024px) 100vw, 55vw"
                                    priority={activeImage === 0}
                                    draggable={false}
                                />
                            </motion.div>
                        </AnimatePresence>
                        {galleryImages.length > 1 && (
                            <>
                                <button
                                    type="button"
                                    className="pdx-stage-nav pdx-stage-nav--prev"
                                    aria-label="Previous image"
                                    onClick={() => setActiveImage((i) => (i - 1 + galleryImages.length) % galleryImages.length)}
                                >
                                    <ChevronLeft size={18} />
                                </button>
                                <button
                                    type="button"
                                    className="pdx-stage-nav pdx-stage-nav--next"
                                    aria-label="Next image"
                                    onClick={() => setActiveImage((i) => (i + 1) % galleryImages.length)}
                                >
                                    <ChevronRight size={18} />
                                </button>
                            </>
                        )}
                    </div>
                    {galleryImages.length > 1 && (
                        <div className="pdx-thumbs" role="tablist" aria-label="Product images">
                            {galleryImages.map((src, i) => (
                                <button
                                    key={src}
                                    type="button"
                                    role="tab"
                                    aria-selected={activeImage === i}
                                    className={`pdx-thumb${activeImage === i ? " is-active" : ""}`}
                                    onClick={() => setActiveImage(i)}
                                >
                                    <Image src={src} alt="" width={160} height={160} sizes="90px" draggable={false} />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                <div className="pdx-panel">
                    <div className="pdx-badges">
                        {wheelMeta.isNew && <span className="pdx-badge pdx-badge--new">New</span>}
                        <span className="pdx-badge">{resolvedCategory.name}</span>
                    </div>

                    <div className="pdx-head">
                        <h1 className="pdx-title">{name}</h1>
                        <Link href="/#configurator" className="pdx-3d">
                            <Box size={18} strokeWidth={1.6} />
                            <span>View in 3D</span>
                        </Link>
                    </div>
                    <p className="pdx-type">Custom forged · {construction}</p>

                    <div className="pdx-price">
                        <span className="pdx-price-from">From</span>
                        <strong>{usd(PRICE_FROM_USD)}</strong>
                        <span className="pdx-price-unit">USD per wheel</span>
                    </div>
                    <p className="pdx-price-note">Set of 4 from {usd(PRICE_FROM_USD * 4)} · final quote after fitment check</p>

                    <div className="pdx-opt">
                        <div className="pdx-opt-head">
                            <span>Select diameter</span>
                            <span className="pdx-opt-meta">{AVAILABLE_SIZES.length} options</span>
                        </div>
                        <div className="pdx-tiles pdx-tiles--4">
                            {AVAILABLE_SIZES.map((size) => (
                                <button
                                    key={size}
                                    type="button"
                                    className={`pdx-tile${selectedSize === size ? " is-active" : ""}`}
                                    aria-pressed={selectedSize === size}
                                    onClick={() => setSelectedSize(selectedSize === size ? null : size)}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="pdx-opt">
                        <div className="pdx-opt-head">
                            <span>Select width</span>
                            <span className="pdx-opt-meta">{WIDTH_OPTIONS.length} options</span>
                        </div>
                        <div className="pdx-tiles pdx-tiles--3">
                            {WIDTH_OPTIONS.map((w) => (
                                <button
                                    key={w.id}
                                    type="button"
                                    className={`pdx-tile pdx-tile--left${selectedWidth === w.id ? " is-active" : ""}`}
                                    aria-pressed={selectedWidth === w.id}
                                    onClick={() => setSelectedWidth(selectedWidth === w.id ? null : w.id)}
                                >
                                    <span>{w.label}</span>
                                    {w.note && <small>{w.note}</small>}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="pdx-opt">
                        <div className="pdx-opt-head">
                            <span>Construction</span>
                            <span className="pdx-opt-meta">{construction}</span>
                        </div>
                        <div className="pdx-tiles pdx-tiles--4">
                            {CONSTRUCTIONS.map((c) => (
                                <button
                                    key={c}
                                    type="button"
                                    className={`pdx-tile${construction === c ? " is-active" : ""}`}
                                    aria-pressed={construction === c}
                                    onClick={() => setConstruction(c)}
                                >
                                    {c}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="pdx-opt">
                        <div className="pdx-opt-head">
                            <span>Select finish</span>
                            <span className="pdx-opt-meta">{finishStyle.label}</span>
                        </div>
                        <div className="pdx-tiles pdx-tiles--3">
                            {FINISH_STYLES.map((f) => (
                                <button
                                    key={f.id}
                                    type="button"
                                    className={`pdx-tile pdx-tile--left${finishStyle.id === f.id ? " is-active" : ""}`}
                                    aria-pressed={finishStyle.id === f.id}
                                    onClick={() => setFinishStyle(f)}
                                >
                                    <span className="pdx-finish-icon" style={f.icon} aria-hidden />
                                    <span>{f.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="pdx-opt">
                        <div className="pdx-opt-head">
                            <span>Select color</span>
                            <span className="pdx-opt-meta">{previewFinish.label}</span>
                        </div>
                        <div className="pdx-colors" role="radiogroup" aria-label="Wheel color">
                            {METAL_FINISHES.map((f) => (
                                <button
                                    key={f.id}
                                    type="button"
                                    role="radio"
                                    aria-checked={selectedFinish.id === f.id}
                                    aria-label={f.label}
                                    title={f.label}
                                    className={`pdx-color${selectedFinish.id === f.id ? " is-active" : ""}`}
                                    onClick={() => setSelectedFinish(f)}
                                >
                                    <span style={metalTileStyle(f)} />
                                </button>
                            ))}
                        </div>
                        <p className="pdx-bespoke">
                            Any RAL or reference color, custom <strong>engraving</strong> and personalized <strong>center caps</strong> are available for every made-to-order set.
                        </p>
                    </div>

                    <div className="pdx-summary">
                        <span className="pdx-summary-label">Your selection</span>
                        <span className="pdx-summary-value">
                            {[selectedSize ?? "Diameter —", widthLabel ?? "Width —", construction, `${previewFinish.label} · ${finishStyle.label}`].join(" / ")}
                        </span>
                    </div>

                    <div className="pdx-actions">
                        <button type="button" className="pdx-btn pdx-btn--primary" onClick={() => openLeadModal("order")}>
                            Order configuration
                        </button>
                        <button type="button" className="pdx-btn pdx-btn--ghost" onClick={() => openLeadModal("advice")}>
                            Request fitment advice
                        </button>
                    </div>

                    <ul className="pdx-trust">
                        <li><ShieldCheck size={16} strokeWidth={1.6} /> Lifetime structural warranty</li>
                        <li><Ruler size={16} strokeWidth={1.6} /> Fitment guaranteed for your car</li>
                        <li><Globe2 size={16} strokeWidth={1.6} /> Worldwide shipping, customs included</li>
                    </ul>
                </div>
            </div>

            {/* ===== SEO Content Sections ===== */}
            <div className="seo-section">
                {dynamicSeoSections.map((section, idx) => (
                    <SeoAccordion key={idx} section={section} />
                ))}
            </div>

            {/* ===== Lead Modal ===== */}
            <AnimatePresence>
                {showLeadModal && (
                    <motion.div
                        className="config-lead-modal-backdrop config-lead-modal-backdrop--fixed"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleCloseLead}
                    >
                        <motion.div
                            className="config-lead-modal config-lead-modal--light"
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="lead-modal-title"
                            initial={{ opacity: 0, y: 30, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 18, scale: 0.98 }}
                            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                            onClick={(e) => e.stopPropagation()}
                            data-lenis-prevent
                        >
                            <button className="config-lead-close" onClick={handleCloseLead} aria-label="Close">
                                <X size={15} />
                            </button>

                            <AnimatePresence mode="wait" initial={false}>
                                {submitSuccess ? (
                                    <motion.div
                                        key="success"
                                        className="lead-success"
                                        initial={{ opacity: 0, y: 16 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                                    >
                                        <motion.span
                                            className="lead-success-icon"
                                            initial={{ scale: 0.4, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
                                        >
                                            <Check size={26} />
                                        </motion.span>
                                        <span className="lead-eyebrow">Request received</span>
                                        <h3 id="lead-modal-title">Thank you, {leadName.trim().split(" ")[0]}.</h3>
                                        <p className="lead-success-copy">
                                            We have received your request. A DRAXLER specialist will contact you shortly
                                            by phone or email to confirm fitment, finish and pricing.
                                        </p>
                                        <dl className="lead-summary">
                                            <div><dt>Wheel</dt><dd>{name}</dd></div>
                                            <div><dt>Finish</dt><dd>{previewFinish.label} · {finishStyle.label}</dd></div>
                                            <div><dt>Size</dt><dd>{[selectedSize ?? "To be advised", widthLabel].filter(Boolean).join(" · ")}</dd></div>
                                            <div><dt>Quantity</dt><dd>{quantity} · from {usd(estimate)}</dd></div>
                                        </dl>
                                        <button type="button" className="config-lead-submit lead-submit-dark" onClick={handleCloseLead}>
                                            <span>Close</span>
                                        </button>
                                    </motion.div>
                                ) : (
                                    <motion.form
                                        key="form"
                                        onSubmit={handleSubmitLead}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.3 }}
                                        noValidate
                                        className="lead-form"
                                    >
                                        <span className="lead-eyebrow">{leadIntent === "order" ? "Order configuration" : "Fitment advice"}</span>
                                        <h3 id="lead-modal-title">{leadIntent === "order" ? "Request Quote" : "Request Fitment Advice"}</h3>

                                        <div className="lead-config">
                                            <div className="lead-config-media">
                                                <Image src={image} alt="" width={160} height={160} sizes="80px" />
                                            </div>
                                            <dl className="lead-config-list">
                                                <div><dt>Wheel</dt><dd>{name}</dd></div>
                                                <div><dt>Construction</dt><dd>{construction}</dd></div>
                                                <div>
                                                    <dt>Finish</dt>
                                                    <dd><span className="lead-swatch" style={{ ...metalTileStyle(previewFinish), width: 12, height: 12 }} />{previewFinish.label} · {finishStyle.label}</dd>
                                                </div>
                                                <div><dt>Width</dt><dd>{widthLabel ?? "To be advised"}</dd></div>
                                            </dl>
                                        </div>

                                        <div className="lead-field-head">
                                            <span>Diameter</span>
                                            <span className="lead-field-meta">{selectedSize ?? "Choose one"}</span>
                                        </div>
                                        <div className="lead-size-row" role="group" aria-label="Wheel diameter">
                                            {displaySizes.map((size: string) => (
                                                <button
                                                    key={size}
                                                    type="button"
                                                    className={`lead-size-chip ${selectedSize === size ? "is-active" : ""}`}
                                                    aria-pressed={selectedSize === size}
                                                    onClick={() => setSelectedSize(selectedSize === size ? null : size)}
                                                >
                                                    {size}
                                                </button>
                                            ))}
                                        </div>

                                        <div className="lead-qty-row">
                                            <div>
                                                <div className="lead-field-head"><span>Quantity</span></div>
                                                <div className="lead-qty">
                                                    <button type="button" aria-label="Fewer wheels" onClick={() => setQuantity((q) => Math.max(1, q - 1))}><Minus size={14} /></button>
                                                    <span aria-live="polite">{quantity} {quantity === 1 ? "wheel" : "wheels"}</span>
                                                    <button type="button" aria-label="More wheels" onClick={() => setQuantity((q) => Math.min(12, q + 1))}><Plus size={14} /></button>
                                                </div>
                                                <div className="lead-qty-presets">
                                                    {QTY_PRESETS.map((q) => (
                                                        <button key={q} type="button" className={quantity === q ? "is-active" : ""} onClick={() => setQuantity(q)}>
                                                            {q === 4 ? "Set of 4" : q === 5 ? "4 + spare" : q}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="lead-estimate">
                                                <span>Estimated from</span>
                                                <strong>{usd(estimate)}</strong>
                                                <small>{quantity} × {usd(PRICE_FROM_USD)} · USD</small>
                                            </div>
                                        </div>

                                        <div className="config-lead-step-content lead-grid">
                                            <div className="lead-field">
                                                <label htmlFor="lead-name">Name</label>
                                                <input id="lead-name" className="config-lead-input" value={leadName} onChange={(e) => setLeadName(e.target.value)} placeholder="Your name" autoComplete="name" required />
                                            </div>
                                            <div className="lead-field">
                                                <label htmlFor="lead-phone">Phone</label>
                                                <input id="lead-phone" className="config-lead-input" type="tel" value={leadPhone} onChange={(e) => setLeadPhone(e.target.value)} placeholder="+1 (___) ___-____" autoComplete="tel" required />
                                            </div>
                                            <div className="lead-field">
                                                <label htmlFor="lead-email">Email</label>
                                                <input id="lead-email" className="config-lead-input" type="email" value={leadEmail} onChange={(e) => setLeadEmail(e.target.value)} placeholder="name@email.com" autoComplete="email" required />
                                            </div>
                                            <div className="lead-field">
                                                <label htmlFor="lead-vehicle">Vehicle <small>(optional)</small></label>
                                                <input id="lead-vehicle" className="config-lead-input" value={leadVehicle} onChange={(e) => setLeadVehicle(e.target.value)} placeholder="e.g. 2024 Mercedes-AMG G 63" />
                                            </div>

                                            <div className="lead-field lead-field--full">
                                                <span className="lead-label">Preferred contact</span>
                                                <div className="lead-contact-row" role="radiogroup" aria-label="Preferred contact method">
                                                    {CONTACT_METHODS.map((m) => (
                                                        <button key={m} type="button" role="radio" aria-checked={leadContact === m} className={`lead-contact-chip${leadContact === m ? " is-active" : ""}`} onClick={() => setLeadContact(m)}>
                                                            {m}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="lead-field lead-field--full">
                                                <label htmlFor="lead-notes">Notes <small>(optional)</small></label>
                                                <textarea id="lead-notes" className="config-lead-input lead-textarea" rows={2} value={leadNotes} onChange={(e) => setLeadNotes(e.target.value)} placeholder="Offset / brake kit / staggered setup, delivery country…" />
                                            </div>

                                            <input
                                                className="lead-honeypot"
                                                tabIndex={-1}
                                                autoComplete="off"
                                                aria-hidden="true"
                                                value={leadCompany}
                                                onChange={(e) => setLeadCompany(e.target.value)}
                                                name="company"
                                            />
                                        </div>

                                        <AnimatePresence>
                                            {submitError && (
                                                <motion.p
                                                    className="lead-error"
                                                    role="alert"
                                                    initial={{ opacity: 0, height: 0 }}
                                                    animate={{ opacity: 1, height: "auto" }}
                                                    exit={{ opacity: 0, height: 0 }}
                                                >
                                                    {submitError}
                                                </motion.p>
                                            )}
                                        </AnimatePresence>

                                        <div className="lead-footer">
                                            <p className="lead-note">
                                                No payment is taken now. A specialist confirms fitment, finish and final price within one business day.
                                            </p>
                                            <button
                                                type="submit"
                                                className="config-lead-submit lead-submit-dark"
                                                disabled={!canSubmitLead || isSubmitting}
                                            >
                                                {isSubmitting ? (
                                                    <>
                                                        <LoaderCircle size={16} className="spin" />
                                                        <span>Sending...</span>
                                                    </>
                                                ) : (
                                                    <span>Send Request</span>
                                                )}
                                            </button>
                                        </div>
                                    </motion.form>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="pdp-page-footer">
                <Footer />
            </div>
        </>
    );
}
