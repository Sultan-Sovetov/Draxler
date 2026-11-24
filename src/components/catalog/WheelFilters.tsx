"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import {
    CatalogProduct,
    WHEEL_COLORS,
    WHEEL_STYLES,
    WHEEL_TYPES,
    getWheelMeta,
    type WheelColor,
    type WheelStyle,
    type WheelType,
} from "@/lib/catalog-data";

export type SeriesOption = { slug: string; label: string };
export type SortKey = "featured" | "new" | "name-asc" | "name-desc";

export interface WheelFilterState {
    query: string;
    series: string[];
    types: WheelType[];
    styles: WheelStyle[];
    colors: WheelColor[];
    sort: SortKey;
}

export const EMPTY_FILTERS: WheelFilterState = { query: "", series: [], types: [], styles: [], colors: [], sort: "featured" };

export const isFiltering = (f: WheelFilterState) =>
    Boolean(f.query.trim() || f.series.length || f.types.length || f.styles.length || f.colors.length || f.sort !== "featured");

type Item = { product: CatalogProduct; series: string };

export function applyWheelFilters<T extends Item>(items: T[], f: WheelFilterState): T[] {
    const q = f.query.trim().toLowerCase();
    const out = items.filter(({ product, series }) => {
        const meta = getWheelMeta(product.slug);
        if (f.series.length && !f.series.includes(series)) return false;
        if (f.types.length && !f.types.includes(meta.type)) return false;
        if (f.styles.length && (!meta.style || !f.styles.includes(meta.style))) return false;
        if (f.colors.length && (!meta.color || !f.colors.includes(meta.color))) return false;
        if (q) {
            const hay = `${product.name} ${product.description ?? ""} ${meta.type} ${meta.style ?? ""} ${meta.color ?? ""} ${(product.tags ?? []).join(" ")}`.toLowerCase();
            if (!q.split(/\s+/).every((word) => hay.includes(word))) return false;
        }
        return true;
    });
    if (f.sort === "name-asc") out.sort((a, b) => a.product.name.localeCompare(b.product.name, undefined, { numeric: true }));
    if (f.sort === "name-desc") out.sort((a, b) => b.product.name.localeCompare(a.product.name, undefined, { numeric: true }));
    if (f.sort === "new") out.sort((a, b) => Number(!!getWheelMeta(b.product.slug).isNew) - Number(!!getWheelMeta(a.product.slug).isNew));
    return out;
}

const SORT_LABELS: Record<SortKey, string> = {
    featured: "Featured",
    new: "New first",
    "name-asc": "Name A–Z",
    "name-desc": "Name Z–A",
};

function toggle<T>(list: T[], value: T): T[] {
    return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

/** One dropdown "pill" with a popover of checkable options. */
function FilterMenu({
    label,
    count,
    children,
    align = "left",
}: {
    label: string;
    count?: number;
    children: React.ReactNode;
    align?: "left" | "right";
}) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) return;
        const onDown = (e: PointerEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
        };
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
        document.addEventListener("pointerdown", onDown);
        document.addEventListener("keydown", onKey);
        return () => {
            document.removeEventListener("pointerdown", onDown);
            document.removeEventListener("keydown", onKey);
        };
    }, [open]);

    return (
        <div className="wf-menu" ref={ref}>
            <button
                type="button"
                className={`wf-pill${count ? " is-active" : ""}${open ? " is-open" : ""}`}
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
            >
                <span>{label}</span>
                {count ? <span className="wf-pill-count">{count}</span> : null}
                <ChevronDown size={14} aria-hidden />
            </button>
            {open && (
                <div className={`wf-pop wf-pop--${align}`} role="menu" data-lenis-prevent>
                    {children}
                </div>
            )}
        </div>
    );
}

function CheckOption({
    checked,
    onChange,
    children,
    count,
}: {
    checked: boolean;
    onChange: () => void;
    children: React.ReactNode;
    count?: number;
}) {
    return (
        <label className={`wf-opt${checked ? " is-checked" : ""}${count === 0 && !checked ? " is-empty" : ""}`}>
            <input type="checkbox" checked={checked} onChange={onChange} />
            <span className="wf-check" aria-hidden />
            <span className="wf-opt-label">{children}</span>
            {count !== undefined && <span className="wf-opt-count">{count}</span>}
        </label>
    );
}

export default function WheelFilters<T extends Item>({
    value,
    onChange,
    items,
    resultCount,
    seriesOptions,
}: {
    value: WheelFilterState;
    onChange: (next: WheelFilterState) => void;
    items: T[];
    resultCount: number;
    seriesOptions?: SeriesOption[];
}) {
    const set = (patch: Partial<WheelFilterState>) => onChange({ ...value, ...patch });

    // Facet counts against the full list (independent of the current facet).
    const counts = useMemo(() => {
        const c = { series: {} as Record<string, number>, types: {} as Record<string, number>, styles: {} as Record<string, number>, colors: {} as Record<string, number> };
        for (const { product, series } of items) {
            const m = getWheelMeta(product.slug);
            c.series[series] = (c.series[series] ?? 0) + 1;
            c.types[m.type] = (c.types[m.type] ?? 0) + 1;
            if (m.style) c.styles[m.style] = (c.styles[m.style] ?? 0) + 1;
            if (m.color) c.colors[m.color] = (c.colors[m.color] ?? 0) + 1;
        }
        return c;
    }, [items]);

    const chips: { key: string; label: string; remove: () => void }[] = [
        ...value.series.map((s) => ({ key: `s-${s}`, label: seriesOptions?.find((o) => o.slug === s)?.label ?? s, remove: () => set({ series: toggle(value.series, s) }) })),
        ...value.types.map((t) => ({ key: `t-${t}`, label: t, remove: () => set({ types: toggle(value.types, t) }) })),
        ...value.styles.map((t) => ({ key: `st-${t}`, label: t, remove: () => set({ styles: toggle(value.styles, t) }) })),
        ...value.colors.map((t) => ({ key: `c-${t}`, label: WHEEL_COLORS.find((c) => c.id === t)?.label ?? t, remove: () => set({ colors: toggle(value.colors, t) }) })),
    ];

    return (
        <div className="wf" role="search" aria-label="Filter wheels">
            <div className="wf-row">
                <label className="wf-search">
                    <Search size={15} aria-hidden />
                    <input
                        type="search"
                        value={value.query}
                        onChange={(e) => set({ query: e.target.value })}
                        placeholder="Model or keyword"
                        aria-label="Search wheels"
                    />
                    {value.query && (
                        <button type="button" className="wf-search-clear" onClick={() => set({ query: "" })} aria-label="Clear search">
                            <X size={14} />
                        </button>
                    )}
                </label>

                <div className="wf-pills">
                    {seriesOptions && seriesOptions.length > 1 && (
                        <FilterMenu label="Series" count={value.series.length}>
                            {seriesOptions.map((o) => (
                                <CheckOption key={o.slug} checked={value.series.includes(o.slug)} onChange={() => set({ series: toggle(value.series, o.slug) })} count={counts.series[o.slug] ?? 0}>
                                    {o.label}
                                </CheckOption>
                            ))}
                        </FilterMenu>
                    )}
                    <FilterMenu label="Wheel type" count={value.types.length}>
                        {WHEEL_TYPES.map((t) => (
                            <CheckOption key={t} checked={value.types.includes(t)} onChange={() => set({ types: toggle(value.types, t) })} count={counts.types[t] ?? 0}>
                                {t}
                            </CheckOption>
                        ))}
                    </FilterMenu>
                    <FilterMenu label="Design" count={value.styles.length}>
                        {WHEEL_STYLES.map((t) => (
                            <CheckOption key={t} checked={value.styles.includes(t)} onChange={() => set({ styles: toggle(value.styles, t) })} count={counts.styles[t] ?? 0}>
                                {t}
                            </CheckOption>
                        ))}
                    </FilterMenu>
                    <FilterMenu label="Color" count={value.colors.length}>
                        {WHEEL_COLORS.map((c) => (
                            <CheckOption key={c.id} checked={value.colors.includes(c.id)} onChange={() => set({ colors: toggle(value.colors, c.id) })} count={counts.colors[c.id] ?? 0}>
                                <span className="wf-swatch" style={{ background: c.swatch }} aria-hidden />
                                {c.label}
                            </CheckOption>
                        ))}
                    </FilterMenu>
                </div>

                <div className="wf-sort">
                    <span className="wf-sort-label">Sort by</span>
                    <FilterMenu label={SORT_LABELS[value.sort]} align="right">
                        {(Object.keys(SORT_LABELS) as SortKey[]).map((k) => (
                            <button
                                key={k}
                                type="button"
                                className={`wf-sort-opt${value.sort === k ? " is-checked" : ""}`}
                                onClick={() => set({ sort: k })}
                            >
                                {SORT_LABELS[k]}
                            </button>
                        ))}
                    </FilterMenu>
                </div>
            </div>

            <div className="wf-status">
                <span className="wf-count" aria-live="polite">
                    {resultCount} {resultCount === 1 ? "design" : "designs"}
                </span>
                {chips.map((chip) => (
                    <button key={chip.key} type="button" className="wf-chip" onClick={chip.remove}>
                        {chip.label}
                        <X size={12} aria-hidden />
                    </button>
                ))}
                {isFiltering(value) && (
                    <button type="button" className="wf-clear" onClick={() => onChange(EMPTY_FILTERS)}>
                        Clear all
                    </button>
                )}
            </div>
        </div>
    );
}
