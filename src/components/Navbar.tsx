"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import AnnouncementBar from "@/components/AnnouncementBar";

type NavItem = {
    label: string;
    target: string;
    /** Items with their own page navigate there instead of scrolling. */
    href?: string;
    subItems?: { label: string; target: string }[];
};

const NAV_ITEMS: NavItem[] = [
    {
        label: "Catalog",
        target: "catalog",
        subItems: [
            { label: "Luxury", target: "vip" },
            { label: "Off-Road", target: "offroad" },
            { label: "Sport", target: "sport" },
        ],
    },
    { label: "Showroom", target: "showroom", href: "/showroom" },
    { label: "Our Projects", target: "projects", href: "/projects" },
    { label: "Configurator", target: "configurator" },
    { label: "Blog", target: "blog", href: "/blog" },
    { label: "Contact", target: "contact" },
];

export default function Navbar() {
    const navRef = useRef<HTMLElement>(null);
    const scrollRafRef = useRef<number | null>(null);
    const [scrolled, setScrolled] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [forceHidden, setForceHidden] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState<string>("");
    const lastScrollY = useRef(0);
    const pathname = usePathname();
    const isHome = pathname === "/";
    const [openMobileAccordion, setOpenMobileAccordion] = useState<string | null>(null);

    const isItemActive = (item: NavItem) => {
        if (item.target === "catalog") return pathname.startsWith("/catalog");
        if (item.href) return pathname.startsWith(item.href);
        return isHome && activeSection === item.target;
    };

    /** Real URLs so crawlers (and middle-click / long-press) can follow the menu. */
    const hrefFor = (target: string) => {
        if (target === "catalog") return "/catalog";
        if (["vip", "offroad", "sport"].includes(target)) return `/catalog#${target}`;
        const page = NAV_ITEMS.find((item) => item.target === target && item.href);
        if (page?.href) return page.href;
        return `/#${target}`;
    };

    /** Keeps the existing smooth-scroll behaviour for normal clicks; modified clicks open natively. */
    const onNavClick = (event: React.MouseEvent<HTMLAnchorElement>, target: string) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        scrollToTarget(target);
    };

    // Listen for configurator-active event to force-hide navbar
    useEffect(() => {
        const handler = (e: Event) => {
            setForceHidden((e as CustomEvent).detail?.active === true);
        };
        window.addEventListener("configurator-active", handler);
        return () => window.removeEventListener("configurator-active", handler);
    }, []);

    const smoothScrollTo = useCallback((targetY: number, duration = 1300) => {
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (prefersReducedMotion || duration <= 0) {
            window.scrollTo(0, targetY);
            return;
        }

        if (scrollRafRef.current) {
            cancelAnimationFrame(scrollRafRef.current);
            scrollRafRef.current = null;
        }

        const startY = window.scrollY || window.pageYOffset;
        const distance = targetY - startY;
        const startTime = performance.now();

        const easeInOutCubic = (time: number) =>
            time < 0.5 ? 4 * time * time * time : 1 - Math.pow(-2 * time + 2, 3) / 2;

        const stepFrame = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = easeInOutCubic(progress);
            window.scrollTo(0, startY + distance * eased);

            if (progress < 1) {
                scrollRafRef.current = requestAnimationFrame(stepFrame);
            } else {
                scrollRafRef.current = null;
            }
        };

        scrollRafRef.current = requestAnimationFrame(stepFrame);
    }, []);

    useEffect(() => {
        return () => {
            if (scrollRafRef.current) {
                cancelAnimationFrame(scrollRafRef.current);
            }
        };
    }, []);

    const scrollToTarget = useCallback((targetId: string) => {
        setMobileMenuOpen(false);

        if (["vip", "offroad", "sport"].includes(targetId)) {
            if (pathname === "/catalog") {
                const target = document.getElementById(targetId);
                if (!target) return;
                const offset = target.getBoundingClientRect().top + window.scrollY - 56;
                smoothScrollTo(offset, 1300);
            } else {
                window.location.href = `/catalog#${targetId}`;
            }
            return;
        }

        /* "Catalog" always navigates to /catalog page */
        if (targetId === "catalog") {
            window.location.href = "/catalog";
            return;
        }

        const pageItem = NAV_ITEMS.find((item) => item.target === targetId && item.href);
        if (pageItem?.href) {
            window.location.href = pageItem.href;
            return;
        }

        if (!isHome) {
            window.location.href = `/#${targetId}`;
            return;
        }

        const target = document.getElementById(targetId);
        if (!target) return;

        const offset = target.getBoundingClientRect().top + window.scrollY - 56;
        smoothScrollTo(offset, 1300);
    }, [pathname, isHome, smoothScrollTo]);

    const handleLogoClick = useCallback(() => {
        setMobileMenuOpen(false);

        if (!isHome) {
            window.location.href = "/";
            return;
        }
        smoothScrollTo(0, 1200);
    }, [isHome, smoothScrollTo]);

    useEffect(() => {
        let ticking = false;
        const handleScroll = () => {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(() => {
                const y = window.scrollY;
                const delta = y - lastScrollY.current;

                // Show frosted glass after scrolling 80px
                setScrolled(y > 80);

                // Hide on scroll down (> 10px delta), show on scroll up
                if (delta > 10 && y > 200) {
                    setHidden(true);
                } else if (delta < -5) {
                    setHidden(false);
                }

                lastScrollY.current = y;
                ticking = false;
            });
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (!isHome) return;

        const observedSections = NAV_ITEMS
            .map((item) => document.getElementById(item.target))
            .filter((section): section is HTMLElement => Boolean(section));

        if (!observedSections.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

                if (visible[0]?.target?.id) {
                    setActiveSection(visible[0].target.id);
                }
            },
            {
                threshold: [0.2, 0.35, 0.5, 0.65],
                rootMargin: "-20% 0px -35% 0px",
            }
        );

        observedSections.forEach((section) => observer.observe(section));

        return () => observer.disconnect();
    }, [isHome]);

    useEffect(() => {
        setMobileMenuOpen(false);
    }, [pathname]);

    useEffect(() => {
        const closeOnDesktop = () => {
            if (window.innerWidth > 768) {
                setMobileMenuOpen(false);
            }
        };

        window.addEventListener("resize", closeOnDesktop);
        return () => window.removeEventListener("resize", closeOnDesktop);
    }, []);

    return (
        <nav
            ref={navRef}
            className={`navbar ${(scrolled || !isHome) ? "navbar--glass" : ""} ${(hidden || forceHidden) ? "navbar--hidden" : ""}`}
        >
            <AnnouncementBar />
            <div className="navbar-inner">
                <Link
                    href="/"
                    className="navbar-logo navbar-logo-btn"
                    aria-label="DRAXLER — home"
                    onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                        e.preventDefault();
                        handleLogoClick();
                    }}
                >
                    DRAXLER
                </Link>

                <div className="navbar-links">
                    {NAV_ITEMS.map((item) => (
                        <div key={item.target} className="navbar-item-wrapper dropdown-wrapper">
                            <a
                                href={hrefFor(item.target)}
                                className={`navbar-link navbar-link-btn ${isItemActive(item) ? "navbar-link--section-active" : ""}`}
                                onClick={(e) => onNavClick(e, item.target)}
                            >
                                {item.label}
                            </a>
                            {item.subItems && (
                                <div className="navbar-dropdown">
                                    {item.subItems.map((sub) => (
                                        <a
                                            key={sub.target}
                                            href={hrefFor(sub.target)}
                                            className="navbar-dropdown-link"
                                            onClick={(e) => onNavClick(e, sub.target)}
                                        >
                                            {sub.label}
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <div className="navbar-right-slot">
                    <div className="navbar-theme-toggle-spacer" aria-hidden="true" />
                    <button
                        className={`navbar-menu-toggle ${mobileMenuOpen ? "is-open" : ""}`}
                        aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={mobileMenuOpen}
                        onClick={() => setMobileMenuOpen((prev) => !prev)}
                    >
                        <span />
                        <span />
                        <span />
                    </button>
                </div>
            </div>

            <div className={`navbar-mobile-menu ${mobileMenuOpen ? "is-open" : ""}`}>
                {NAV_ITEMS.map((item) => (
                    <div key={`mobile-${item.target}`} className="navbar-mobile-item-wrapper">
                        <div className="navbar-mobile-link-header">
                            <a
                                href={hrefFor(item.target)}
                                className={`navbar-mobile-link ${isItemActive(item) ? "navbar-link--section-active" : ""}`}
                                onClick={(e) => onNavClick(e, item.target)}
                            >
                                {item.label}
                            </a>
                            {item.subItems && (
                                <button
                                    type="button"
                                    aria-label={`Show ${item.label} categories`}
                                    aria-expanded={openMobileAccordion === item.target}
                                    className="navbar-mobile-accordion-toggle"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setOpenMobileAccordion(openMobileAccordion === item.target ? null : item.target);
                                    }}
                                >
                                    <svg 
                                        viewBox="0 0 24 24" 
                                        width="24" 
                                        height="24" 
                                        className={`accordion-icon ${openMobileAccordion === item.target ? 'is-open' : ''}`}
                                    >
                                        <path fill="currentColor" d="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z" />
                                    </svg>
                                </button>
                            )}
                        </div>
                        {item.subItems && (
                            <div className={`navbar-mobile-subitems ${openMobileAccordion === item.target ? "is-open" : ""}`}>
                                {item.subItems.map((sub) => (
                                    <a
                                        key={`mobile-sub-${sub.target}`}
                                        href={hrefFor(sub.target)}
                                        className="navbar-mobile-sublink"
                                        onClick={(e) => onNavClick(e, sub.target)}
                                    >
                                        {sub.label}
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </nav>
    );
}
