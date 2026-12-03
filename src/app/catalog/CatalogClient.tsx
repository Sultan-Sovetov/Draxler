"use client";

import { useEffect, useRef, useState, useCallback, useMemo } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { catalogCategories, CatalogProduct } from "@/lib/catalog-data";
import { supabase } from "@/lib/supabase";
import Footer from "@/components/Footer";
import WheelCard from "@/components/catalog/WheelCard";
import WheelFilters, { EMPTY_FILTERS, applyWheelFilters, isFiltering, type WheelFilterState } from "@/components/catalog/WheelFilters";

export interface DBProduct {
  id: number;
  title: string;
  type: "luxury" | "off-road" | "sport" | "vip" | "offroad";
  product_images?: { image_url: string }[];
  description: string;
  parameters: string;
  created_at: string;
  sizes?: string[];
  section_1_title?: string;
  section_1_text?: string;
  section_2_title?: string;
  section_2_text?: string;
  section_3_title?: string;
  section_3_text?: string;
  section_4_title?: string;
  section_4_text?: string;
  section_5_title?: string;
  section_5_text?: string;
}

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const ITEMS_PER_PAGE = 8; // 2 rows × 4 columns

export default function CatalogPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  
  const [dbProducts, setDbProducts] = useState<Record<string, CatalogProduct[]>>({
    vip: [],
    offroad: [],
    sport: [],
  });

  const mergedCategories = useMemo(() => {
    return catalogCategories.map((cat) => ({
      ...cat,
      products: [...cat.products, ...(dbProducts[cat.slug] || [])],
    }));
  }, [dbProducts]);

  const [filters, setFilters] = useState<WheelFilterState>(EMPTY_FILTERS);
  const filtering = isFiltering(filters);
  const allItems = useMemo(
    () => mergedCategories.flatMap((cat) => cat.products.map((product) => ({ product, series: cat.slug }))),
    [mergedCategories]
  );
  const filtered = useMemo(() => applyWheelFilters(allItems, filters), [allItems, filters]);
  const seriesOptions = useMemo(
    () => catalogCategories.map((c) => ({ slug: c.slug, label: c.name.replace(/ series/i, "") })),
    []
  );

  const [visibleCounts, setVisibleCounts] = useState<Record<string, number>>(
    () => Object.fromEntries(catalogCategories.map((cat) => [cat.slug, ITEMS_PER_PAGE]))
  );

  useEffect(() => {
    const fetchProducts = async () => {
      const { data, error } = await supabase
        .from("products")
        .select(`*, product_images ( image_url )`)
        .order("created_at", { ascending: true });

      if (error) {
        console.error("SUPABASE QUERY ERROR:", error.message, error.details, error.hint);
        return;
      }

      if (data) {
        const newDbProducts: Record<string, CatalogProduct[]> = {
          vip: [],
          offroad: [],
          sport: [],
        };

        data.forEach((p: DBProduct) => {
          let tags: string[] = [];
          try {
            if (p.parameters) {
              tags = JSON.parse(p.parameters).tags || [];
            }
          } catch { /* ignore */ }

          const imageUrls = p.product_images?.map((img) => img.image_url) || [];

          const product: CatalogProduct = {
            slug: `${p.title.toLowerCase().replace(/\s+/g, '-')}-${p.id}`,
            name: p.title,
            image: imageUrls[0] || "/placeholder.png",
            hoverImage: imageUrls.length > 1 ? imageUrls[1] : (imageUrls[0] || "/placeholder.png"),
            description: p.description,
            sizes: Array.isArray(p.sizes) ? p.sizes : tags,
            tags,
          };

          if (p.type === "luxury" || p.type === "vip") newDbProducts.vip.push(product);
          else if (p.type === "off-road" || p.type === "offroad") newDbProducts.offroad.push(product);
          else if (p.type === "sport") newDbProducts.sport.push(product);
        });

        setDbProducts(newDbProducts);

        // Limit initial display to ITEMS_PER_PAGE.
        // We removed the auto-expand logic to allow pagination.
      }
    };

    fetchProducts();
  }, []);

  const handleShowMore = useCallback((slug: string) => {
    setVisibleCounts((prev) => {
      const oldCount = prev[slug] ?? ITEMS_PER_PAGE;
      const newCount = oldCount + ITEMS_PER_PAGE;

      // Animate newly revealed cards after render
      requestAnimationFrame(() => {
        const section = pageRef.current?.querySelector(`#${slug}`);
        if (!section) return;
        const cards = section.querySelectorAll(".wcard");
        const newCards = Array.from(cards).slice(oldCount);
        if (newCards.length > 0) {
          gsap.fromTo(
            newCards,
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out" }
          );
        }
        ScrollTrigger.refresh();
      });

      return { ...prev, [slug]: newCount };
    });
  }, []);

  const categoryBackgroundBySlug: Record<string, string> = {
    vip: "/catalog/luxury phantom.jpg",
    offroad: "/catalog/offroad ford.jpg",
    sport: "/catalog/sport porsche.jpg",
  };

  const categoryHeadingBySlug: Record<string, string> = {
    vip: "Luxury Series Collection",
    offroad: "Off-Road Series Collection",
    sport: "Sport Series Collection",
  };

  useEffect(() => {
    if (!pageRef.current) return;

    const ctx = gsap.context(() => {
      /* Animate each section hero text on scroll */
      pageRef.current!.querySelectorAll(".cat-section-hero-content").forEach((heroContent) => {
        gsap.from(heroContent, {
          opacity: 0,
          y: 34,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: { trigger: heroContent, start: "top 82%", once: true },
        });
      });

      /* Stagger product cards per section */
      pageRef.current!.querySelectorAll(".cat-section .wgrid").forEach((grid) => {
        const cards = grid.querySelectorAll(".wcard");
        gsap.fromTo(
          cards,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: { trigger: grid, start: "top 85%", once: true },
          }
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, [mergedCategories, filtering]);

  return (
    <div ref={pageRef} className="catalog-page">
      <div className="cat-toolbar">
        <div className="cat-toolbar-inner">
          <div className="cat-toolbar-head">
            <span className="cat-toolbar-eyebrow">Forged to order · {allItems.length} designs</span>
            <p className="cat-toolbar-title">Wheel Catalog</p>
          </div>
          <WheelFilters
            value={filters}
            onChange={setFilters}
            items={allItems}
            resultCount={filtered.length}
            seriesOptions={seriesOptions}
          />
        </div>
      </div>

      {filtering ? (
        <section className="cat-results" aria-label="Filtered wheels">
          {filtered.length > 0 ? (
            <div className="wgrid">
              {filtered.map(({ product, series }) => (
                <WheelCard key={`${series}-${product.slug}`} product={product} href={`/catalog/${series}/${product.slug}`} />
              ))}
            </div>
          ) : (
            <div className="cat-results-empty">
              <p>No designs match these filters.</p>
              <button type="button" className="wf-clear" onClick={() => setFilters(EMPTY_FILTERS)}>Clear all filters</button>
            </div>
          )}
        </section>
      ) : mergedCategories.map((cat) => {
        const bgImage = categoryBackgroundBySlug[cat.slug] ?? "/catalog/luxury.jpg";

        return (
          <section key={cat.slug} id={cat.slug} className="cat-section">
            <div
              className={`cat-section-hero cat-section-hero--${cat.slug}`}
              style={{
                backgroundImage: `url('${bgImage}')`,
              }}
            >
              <div className="cat-section-hero-overlay" />
              <div className="cat-hero-content cat-section-hero-content">
                <h2 className="cat-hero-title">{cat.displayTitle}</h2>
                <p className="cat-hero-description">{cat.description}</p>
              </div>
            </div>

            <div className="cat-block-heading-wrap">
              <h3 className="cat-block-heading">{categoryHeadingBySlug[cat.slug] ?? cat.name}</h3>
            </div>

            {/* Product grid */}
            <div className="wgrid cat-product-grid--floating">
              {cat.products.slice(0, visibleCounts[cat.slug] ?? ITEMS_PER_PAGE).map((product) => (
                <WheelCard key={product.slug} product={product} href={`/catalog/${cat.slug}/${product.slug}`} />
              ))}
            </div>

            {(visibleCounts[cat.slug] ?? ITEMS_PER_PAGE) < cat.products.length && (
              <div className="cat-see-more-wrap">
                <button
                  className="cat-see-more-btn"
                  onClick={() => handleShowMore(cat.slug)}
                >
                  See More
                </button>
              </div>
            )}
          </section>
        );
      })}

      <div className="pdp-page-footer">
        <Footer />
      </div>
    </div>
  );
}
