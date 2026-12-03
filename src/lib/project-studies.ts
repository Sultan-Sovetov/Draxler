/**
 * Vehicle studies ("Our Projects" pages). One data object per car drives the shared
 * StudyClient template: hero → study + four featured wheels → gallery → fitment guide
 * → 3D configurator (when we have the car in 3D) or editorial → Q&A.
 *
 * Fitment figures are reference values for the factory configuration; every order is
 * confirmed against the customer's own vehicle in the 3D fitment review.
 */
export type CatalogSeries = "vip" | "sport" | "offroad";

export interface StudyWheel { model: string; series: CatalogSeries; description: string }
export interface StudyImage { src: string; label: string; credit?: string }
export interface FactoryTable { title: string; rows: [string, string, string, string][] }
export interface Recommendation { style: string; size: string; offset: string; tyre: string; outer: string; inner: string; note: string }

export interface StudyFitment {
    heading: [string, string];
    intro: string;
    atAGlance: [string, string][];
    factoryText: string;
    factory: FactoryTable[];
    gvwKg: number;
    recommendationText: string;
    recommendations: Recommendation[];
    notes: { title: string; text: string }[];
    notice: string;
}

export interface ProjectStudy {
    slug: string;
    number: string;
    make: string;
    model: string;
    /** Hero h1, two lines; second line renders muted. */
    heroLines: [string, string];
    years: string;
    hero: StudyImage;
    intro: { headline: [string, string]; lead: string; body: string };
    wheelsKicker: string;
    wheels: StudyWheel[];
    galleryHeading: string;
    gallery: StudyImage[];
    fitment: StudyFitment;
    /** When the car exists as a 3D model, the configurator is shown locked to it. */
    configurator?: {
        modelPath: string;
        color?: string;
        exposure?: number;
        /** Baked scroll sequence (see tools/build-configurator-frames.mjs). */
        sequence: { base: string; hasD1920?: boolean };
        headline: [string, string];
        text: string;
    };
    editorial: { headline: [string, string]; paragraphs: [string, string]; image: StudyImage };
    faq: [string, string][];
    seo: { title: string; description: string; keywords: string[] };
}

export const wheelImage = (w: StudyWheel) => {
    const folder = w.series === "vip" ? "luxury" : w.series;
    return `/catalog/${folder}/${w.model.replace("-", "_")}_angle.png`;
};
export const wheelHref = (w: StudyWheel) => `/catalog/${w.series}/${w.model.toLowerCase()}`;

const COMMON_NOTICE = (brand: string) =>
    `Fitment notice: figures are reference values compiled from ${brand} factory fitments and DRAXLER project data. Suspension height, tyre brand and model year affect clearance. Measurements from your own vehicle are always more valuable — every DRAXLER order includes a 3D fitment review before production.`;

const CAR = (file: string) => `/projects/cars/${file}.webp`;

/* ───────────────────────── Mercedes-Benz G-Wagon ───────────────────────── */
const gWagon: ProjectStudy = {
    slug: "g-wagon",
    number: "01",
    make: "Mercedes-Benz",
    model: "G-Wagon",
    heroLines: ["MERCEDES-BENZ", "G‑WAGON"],
    years: "2020–2026 G‑Class",
    hero: { src: "/projects/g-wagon-graphite.jpg", label: "Mercedes-AMG G 63 in the DRAXLER G-Wagon project" },
    intro: {
        headline: ["MONUMENTAL", "BY DESIGN."],
        lead: "The G‑Wagon is an exercise in presence. We approached this platform with restraint: forged geometry that gives the upright architecture a lower, wider and more deliberate stance.",
        body: "Every DRAXLER wheel is engineered around exact fitment. No visual compromise. No generic offsets.",
    },
    wheelsKicker: "Forged for the G‑Class",
    wheels: [
        { model: "DRX-101", series: "vip", description: "Forged mesh" },
        { model: "DRX-102", series: "vip", description: "Directional multi-spoke" },
        { model: "DRX-103", series: "vip", description: "Sculpted five-spoke" },
        { model: "DRX-104", series: "vip", description: "Precision twelve-spoke" },
    ],
    galleryHeading: "G‑WAGON / DRAXLER",
    gallery: [
        { src: "/projects/g-wagon-green.jpg", label: "Mercedes-Benz on DRX-213" },
        { src: "/projects/g-wagon-graphite.jpg", label: "Mercedes-Benz on DRX-101" },
        { src: "/projects/g-wagon%20blue.png", label: "Mercedes-Benz on DRX-305" },
    ],
    fitment: {
        heading: ["G‑WAGON", "WHEEL FITMENT"],
        intro: "The reference data our engineers start from when building forged wheels for the Mercedes-Benz G-Class. Use it as a baseline — final specification is always confirmed against your own vehicle.",
        atAGlance: [
            ["Platform", "W463A (2018–2024) / W465 (2024–)"],
            ["Bolt pattern (PCD)", "5×130"],
            ["Centre bore", "84.1 mm"],
            ["Wheel fasteners", "M14×1.5 wheel bolts, radius (ball) seat"],
            ["Factory AMG G 63 wheel", "20″ / 21″ / 22″ — 22×10J ET36"],
            ["Factory AMG G 63 tyre", "295/40 R22 (22″ package)"],
            ["Gross vehicle weight (AMG G 63)", "≈ 3,200 kg"],
            ["Minimum recommended wheel load rating", "≈ 1,040 kg per wheel"],
        ],
        factoryText: "Mercedes-Benz fits square setups — the same wheel and tyre front and rear — across the current G-Class range. The offset varies with diameter, which is why a generic “G-Wagon offset” does not exist.",
        factory: [
            { title: "Mercedes-AMG G 63", rows: [
                ["20-inch package", "9.5J × 20 ET35", "275/50 R20", "Standard"],
                ["21-inch package", "10J × 21 ET33", "275/45 R21", "Optional"],
                ["22-inch package", "10J × 22 ET36", "295/40 R22", "Optional (AMG packages)"],
            ] },
            { title: "G 350 d / G 400 d / G 500 / G 550", rows: [
                ["18-inch package", "7.5J × 18 ET43", "265/60 R18", "Standard (market-dependent)"],
                ["19-inch package", "8.5J × 19 ET52", "275/55 R19", "Optional"],
                ["20-inch package", "8.5J × 20 ET32", "275/50 R20", "AMG Line option"],
            ] },
        ],
        gvwKg: 3200,
        recommendationText: "Four proven directions for the G-Class. Change is measured against the factory 22×10J ET36 wheel: a positive outer value moves the lip towards the fender, a positive inner value moves the barrel towards the suspension.",
        recommendations: [
            { style: "Luxury / OEM+", size: "22 × 10J", offset: "ET35 – ET40", tyre: "295/40 R22", outer: "−4 to +1 mm", inner: "−1 to +4 mm", note: "Bolt-on. Factory stance, sharper design." },
            { style: "Sport / Flush", size: "23 × 10.5J", offset: "ET30 – ET35", tyre: "295/35 R23", outer: "+7 to +12 mm", inner: "0 to +5 mm", note: "Fills the arch. Most requested DRAXLER fitment." },
            { style: "Off-Road / Trail", size: "20 × 9.5J", offset: "ET35 – ET45", tyre: "275/55 R20 A/T", outer: "−15 to −5 mm", inner: "−7 to +3 mm", note: "Taller sidewall. Clears G 63 brakes at 20″." },
            { style: "Wide-body", size: "24 × 11J", offset: "ET20 – ET30", tyre: "305/30 R24", outer: "+19 to +29 mm", inner: "−3 to +7 mm", note: "Requires arch extensions. Engineered per car." },
        ],
        notes: [
            { title: "Brake clearance", text: "AMG G 63 front calipers set the floor at 20 inches. Spoke profile and barrel shape are checked against a caliper template before machining." },
            { title: "Hub-centric fit", text: "Every DRAXLER G-Class wheel is machined to 84.1 mm, so no hub rings are needed and the load is carried by the hub, not the bolts." },
            { title: "Fasteners", text: "Use radius-seat M14×1.5 bolts of the correct shank length for the new wheel face. Torque to the Mercedes-Benz specification and re-check after 50–100 km." },
            { title: "Rolling diameter", text: "Stay within ±3% of the factory 22-inch diameter (≈ 795 mm) to keep the speedometer, ABS and ESP calibration accurate." },
            { title: "TPMS", text: "Factory TPMS sensors transfer to every DRAXLER design. Valve position is set during the 3D fitment review." },
        ],
        notice: COMMON_NOTICE("Mercedes-Benz"),
    },
    configurator: {
        modelPath: "/car-models/mercedes/2025_mercedes-benz_g-class_amg_g_63.glb",
        sequence: { base: "/configurator-seq/g-wagon" },
        exposure: 1.26,
        headline: ["BUILD YOUR", "G‑WAGON"],
        text: "Only G‑Wagon. Every compatible DRAXLER wheel. Explore the stance before the first billet is cut.",
    },
    editorial: {
        headline: ["THE DETAIL", "IS THE DESIGN."],
        paragraphs: [
            "Wheel width, offset, centre bore and finish are not options added at the end. They are the starting point of a DRAXLER build.",
            "For the G‑Class, the result is a composed silhouette that reads as factory-intentional — from the first glance to the final millimetre.",
        ],
        image: { src: "/projects/g-wagon-graphite.jpg", label: "Mercedes G-Class with forged wheels" },
    },
    faq: [
        ["Which G-Wagon model is represented?", "The interactive study is built around the 2025 Mercedes-Benz G-Class AMG G 63. The fitment approach applies across the current W463 generation, subject to final measurements."],
        ["Can I configure every DRAXLER design?", "Use the configurator to explore the compatible DRAXLER wheel library on the G-Wagon model. Final availability is confirmed against brake clearance, diameter, width and offset."],
        ["Are the finishes shown final?", "They are a visual reference. Every forged set is made to order, so colour, metal finish, hardware and graphic detail can be tailored to the final brief."],
        ["How do I start a bespoke order?", "Choose a wheel in the configurator, select Finalize, and share your contact details. The DRAXLER team will return with a tailored fitment proposal."],
    ],
    seo: {
        title: "G-Wagon Forged Wheels — Fitment Guide & 3D Configurator",
        description: "Forged wheels for the Mercedes-Benz G-Class (W463, 2020–2026): 5×130 fitment guide, recommended sizes and offsets, and a 3D configurator with every DRAXLER design.",
        keywords: ["g wagon wheels", "g63 forged wheels", "g-class 23 inch wheels", "w463 wheels 5x130", "диски на гелендваген"],
    },
};

/* ───────────────────────── BMW M5 (G90) ───────────────────────── */
const m5: ProjectStudy = {
    slug: "bmw-m5",
    number: "02",
    make: "BMW",
    model: "M5",
    heroLines: ["BMW M5", "G90"],
    years: "2025– M5 Saloon / Touring",
    hero: { src: CAR("bmw-m5-1-v2"), label: "BMW M5 G90 in Frozen Deep Grey", credit: "Chanokchon / CC BY-SA 4.0" },
    intro: {
        headline: ["727 HP.", "ZERO EXCESS."],
        lead: "The G90 M5 is the heaviest, most powerful M car yet. Our brief was to take mass out where it matters most — at the corners — while giving the wide-body arches the wheel they were drawn around.",
        body: "Staggered forged monoblocks, engineered to the M Compound brakes and the factory staggered tyre sizes. Lighter, stiffer, unmistakably deliberate.",
    },
    wheelsKicker: "Forged for the M5",
    wheels: [
        { model: "DRX-202", series: "sport", description: "Concave multi-spoke" },
        { model: "DRX-204", series: "sport", description: "Twin five-spoke" },
        { model: "DRX-207", series: "sport", description: "Split-spoke motorsport" },
        { model: "DRX-213", series: "sport", description: "Directional Y-spoke" },
    ],
    galleryHeading: "M5 / DRAXLER",
    gallery: [
        { src: CAR("bmw-m5-1-v2"), label: "BMW M5 G90 in Frozen Deep Grey", credit: "Chanokchon / CC BY-SA 4.0" },
        { src: CAR("bmw-m5-2-v2"), label: "BMW M5 G90 / on aftermarket forged wheels", credit: "Matti Blume / CC BY-SA 4.0" },
        { src: CAR("bmw-m5-3-v2"), label: "BMW M5 G90 / rear three-quarter", credit: "Damian B Oh / CC BY-SA 4.0" },
    ],
    fitment: {
        heading: ["M5 G90", "WHEEL FITMENT"],
        intro: "Where every DRAXLER M5 specification begins. The G90 runs a staggered setup from the factory, so front and rear are engineered as two different wheels.",
        atAGlance: [
            ["Platform", "G90 Saloon / G99 Touring (2025–)"],
            ["Bolt pattern (PCD)", "5×112"],
            ["Centre bore", "66.6 mm"],
            ["Wheel fasteners", "M14×1.25 wheel bolts, cone seat"],
            ["Factory wheels", "20″ front / 21″ rear"],
            ["Factory tyres", "285/40 R20 · 295/35 R21"],
            ["Gross vehicle weight", "≈ 3,050 kg"],
            ["Minimum recommended wheel load rating", "≈ 990 kg per wheel"],
        ],
        factoryText: "BMW M fits a mixed-diameter staggered setup to the M5: a 20-inch front and a 21-inch rear. Keeping that split preserves the factory handling balance and stability-control calibration.",
        factory: [
            { title: "BMW M5 G90 / G99", rows: [
                ["Front axle", "9.5J × 20", "285/40 R20", "Standard"],
                ["Rear axle", "10.5J × 21", "295/35 R21", "Standard"],
            ] },
        ],
        gvwKg: 3050,
        recommendationText: "Three proven directions for the M5. Change is measured against the factory wheels: a positive outer value moves the lip towards the fender, a positive inner value moves the barrel towards the suspension.",
        recommendations: [
            { style: "OEM+ staggered", size: "20 × 9.5J / 21 × 10.5J", offset: "Factory ±3 mm", tyre: "285/40 R20 · 295/35 R21", outer: "0 to +3 mm", inner: "−3 to 0 mm", note: "Bolt-on. Factory tyres, ~20% less mass." },
            { style: "Flush", size: "21 × 10J / 21 × 11J", offset: "Tuned per axle", tyre: "285/35 R21 · 305/30 R21", outer: "+6 to +10 mm", inner: "0 to +3 mm", note: "Square diameter, fills the wide arches." },
            { style: "Track", size: "20 × 10J / 20 × 11J", offset: "Tuned per axle", tyre: "285/35 R20 · 305/30 R20", outer: "+4 to +8 mm", inner: "+2 to +5 mm", note: "Taller sidewall, more grip. Clears M Compound brakes." },
        ],
        notes: [
            { title: "Brake clearance", text: "The M Compound and optional M Carbon-ceramic calipers are large; spoke back-profiles are checked against both before machining." },
            { title: "Hub-centric fit", text: "Machined to 66.6 mm for a perfect hub fit — no rings, no vibration at autobahn speed." },
            { title: "Fasteners", text: "Cone-seat M14×1.25 bolts of the correct thread engagement for the new wheel face, torqued to BMW specification." },
            { title: "Staggered rotation", text: "Front and rear wheels are axle-specific. We laser-mark each wheel so it is always refitted to the correct corner." },
            { title: "TPMS", text: "Factory RDC sensors transfer directly; valve position is set in the 3D fitment review." },
        ],
        notice: COMMON_NOTICE("BMW M"),
    },
    configurator: {
        modelPath: "/car-models/bmw/bmw_m5_2024.glb",
        sequence: { base: "/configurator-seq", hasD1920: true }, // same bake as the homepage
        color: "#7c7f82",
        exposure: 1.2,
        headline: ["BUILD YOUR", "M5"],
        text: "The G90 M5 in Nardo Grey. Every compatible DRAXLER wheel, in real time, before production starts.",
    },
    editorial: {
        headline: ["MASS IS THE", "ENEMY."],
        paragraphs: [
            "Unsprung weight is felt in every input: turn-in, braking, ride. A forged M5 wheel removes kilograms from each corner without giving up stiffness.",
            "The result keeps the G90's brutal pace and adds a lighter, more connected feel — and a stance that finally matches the bodywork.",
        ],
        image: { src: CAR("bmw-m5-2-v2"), label: "BMW M5 G90 / on aftermarket forged wheels", credit: "Matti Blume / CC BY-SA 4.0" },
    },
    faq: [
        ["Do DRAXLER wheels clear the M5 carbon-ceramic brakes?", "Yes. Every M5 design is checked against both the M Compound and M Carbon-ceramic caliper templates before machining."],
        ["Can I run a square setup on the G90 M5?", "Yes — a square 21-inch setup is possible with axle-specific widths and offsets. We keep the rolling diameters within factory tolerance so stability control is unaffected."],
        ["Will my factory tyres fit?", "With our OEM+ staggered specification you keep the factory 285/40 R20 and 295/35 R21 tyres."],
        ["Is this fitment valid for the M5 Touring?", "Yes. The G99 Touring shares bolt pattern, centre bore and brakes with the saloon."],
    ],
    seo: {
        title: "BMW M5 G90 Forged Wheels — Staggered Fitment & 3D Configurator",
        description: "Forged wheels for the BMW M5 G90 / G99 Touring: 5×112 staggered fitment guide, recommended sizes and offsets, carbon-ceramic brake clearance and a 3D configurator.",
        keywords: ["bmw m5 g90 wheels", "m5 forged wheels", "g90 m5 21 inch wheels", "m5 staggered wheels 5x112", "диски на bmw m5 g90"],
    },
};

/* ───────────────────────── BMW M3 (G80 / G81) ───────────────────────── */
const m3: ProjectStudy = {
    slug: "bmw-m3",
    number: "03",
    make: "BMW",
    model: "M3",
    heroLines: ["BMW M3", "G80 / G81"],
    years: "2021– M3 Saloon / Touring",
    hero: { src: CAR("bmw-m3-1-v2"), label: "BMW M3 G80 Competition", credit: "Vauxford / CC BY-SA 4.0" },
    intro: {
        headline: ["PRECISION,", "FORGED."],
        lead: "The G80 M3 is a driver's car first. Our study keeps the factory staggered geometry and removes rotating mass, so the steering, brakes and damping work with less to control.",
        body: "Lightweight forged designs for the Saloon and the G81 Touring, sized for track days as much as for the street.",
    },
    wheelsKicker: "Forged for the M3",
    wheels: [
        { model: "DRX-201", series: "sport", description: "Lightweight split-spoke" },
        { model: "DRX-203", series: "sport", description: "Motorsport Y-spoke" },
        { model: "DRX-205", series: "sport", description: "Concave six-spoke" },
        { model: "DRX-208", series: "sport", description: "Forged mesh" },
    ],
    galleryHeading: "M3 / DRAXLER",
    gallery: [
        { src: CAR("bmw-m3-1-v2"), label: "BMW M3 G80 Competition", credit: "Vauxford / CC BY-SA 4.0" },
        { src: CAR("bmw-m3-2-v2"), label: "BMW M3 G80 / on track", credit: "Neil / CC BY 2.0" },
        { src: CAR("bmw-m3-3-v2"), label: "BMW M3 G80 / rear three-quarter", credit: "Calreyn88 / CC BY 4.0" },
    ],
    fitment: {
        heading: ["M3 G80", "WHEEL FITMENT"],
        intro: "The reference data behind every DRAXLER M3 build. Saloon (G80) and Touring (G81) share the same hub and brake geometry.",
        atAGlance: [
            ["Platform", "G80 Saloon / G81 Touring (2021–)"],
            ["Bolt pattern (PCD)", "5×112"],
            ["Centre bore", "66.6 mm"],
            ["Wheel fasteners", "M14×1.25 wheel bolts, cone seat"],
            ["Factory wheels (Competition)", "19″ front / 20″ rear"],
            ["Factory tyres", "275/35 R19 · 285/30 R20"],
            ["Gross vehicle weight", "≈ 2,300 kg"],
            ["Minimum recommended wheel load rating", "≈ 750 kg per wheel"],
        ],
        factoryText: "The M3 Competition uses a mixed 19/20-inch staggered setup. Track-focused owners often move to square 19-inch wheels; we engineer both.",
        factory: [
            { title: "BMW M3 Competition (G80 / G81)", rows: [
                ["Front axle", "9.5J × 19", "275/35 R19", "Standard"],
                ["Rear axle", "10.5J × 20", "285/30 R20", "Standard"],
            ] },
        ],
        gvwKg: 2300,
        recommendationText: "Three directions for the M3, measured against the factory Competition wheels.",
        recommendations: [
            { style: "OEM+ staggered", size: "19 × 9.5J / 20 × 10.5J", offset: "Factory ±3 mm", tyre: "275/35 R19 · 285/30 R20", outer: "0 to +3 mm", inner: "−3 to 0 mm", note: "Bolt-on. Factory tyres, lighter wheels." },
            { style: "Street flush", size: "20 × 10J / 20 × 11J", offset: "Tuned per axle", tyre: "275/30 R20 · 295/30 R20", outer: "+5 to +9 mm", inner: "0 to +3 mm", note: "Square 20″, fills the arches." },
            { style: "Track square", size: "19 × 10.5J (×4)", offset: "Tuned per axle", tyre: "285/35 R19 (×4)", outer: "+3 to +8 mm", inner: "+2 to +6 mm", note: "Tyre rotation possible. Most popular for track days." },
        ],
        notes: [
            { title: "Brake clearance", text: "Checked against both the M Compound and M Carbon-ceramic calipers before machining." },
            { title: "Hub-centric fit", text: "66.6 mm centre bore — the load is carried by the hub, not the bolts." },
            { title: "Fasteners", text: "Cone-seat M14×1.25 bolts, correct length for the new wheel face, torqued to BMW specification." },
            { title: "Rolling diameter", text: "We keep each axle within ±2% of factory so DSC and xDrive torque split remain correctly calibrated." },
            { title: "TPMS", text: "Factory sensors transfer to every DRAXLER M3 design." },
        ],
        notice: COMMON_NOTICE("BMW M"),
    },
    editorial: {
        headline: ["LESS MASS.", "MORE M."],
        paragraphs: [
            "On a car this sharp, the wheel is part of the chassis. Forged construction lets us cut weight and raise stiffness at the same time.",
            "From a quiet OEM+ set to a square track spec, every M3 study starts from the same rule: the car must feel better, not just look it.",
        ],
        image: { src: CAR("bmw-m3-3-v2"), label: "BMW M3 G80 / rear three-quarter", credit: "Calreyn88 / CC BY 4.0" },
    },
    faq: [
        ["Do the wheels fit both the M3 Saloon and Touring?", "Yes. The G80 Saloon and G81 Touring share the 5×112 bolt pattern, 66.6 mm centre bore and brake packages."],
        ["Can I run a square setup for track days?", "Yes — a square 19×10.5J setup with 285/35 R19 tyres is our most requested track specification for the M3."],
        ["Is the fitment also valid for the M4 (G82)?", "Mostly yes: the M4 shares hubs and brakes with the M3. We confirm offsets for your exact car in the fitment review."],
        ["Will the wheels clear the carbon-ceramic brakes?", "Yes. Every design is checked against the M Carbon-ceramic caliper template before production."],
    ],
    seo: {
        title: "BMW M3 G80 / G81 Forged Wheels — Fitment Guide",
        description: "Forged wheels for the BMW M3 G80 Saloon and G81 Touring: 5×112 staggered and square fitment guide, recommended sizes, offsets and track specification.",
        keywords: ["bmw m3 g80 wheels", "m3 forged wheels", "g80 m3 19 inch wheels", "m3 touring wheels", "диски на bmw m3 g80"],
    },
};

/* ───────────────────────── Zeekr 8X ───────────────────────── */
const zeekr: ProjectStudy = {
    slug: "zeekr-8x",
    number: "04",
    make: "Zeekr",
    model: "8X",
    heroLines: ["ZEEKR", "8X"],
    years: "2025– flagship SUV",
    hero: { src: CAR("zeekr-8x-1"), label: "Zeekr 8X flagship SUV", credit: "JustAnotherCarDesigner / CC0" },
    intro: {
        headline: ["QUIET", "AUTHORITY."],
        lead: "The Zeekr 8X is a statement of calm, electric power. We answered it with forged wheels that are as aerodynamic as they are architectural — closed faces, clean lines, no visual noise.",
        body: "Lighter wheels also mean more range and less load on the air suspension. Elegance with a measurable return.",
    },
    wheelsKicker: "Forged for the Zeekr 8X",
    wheels: [
        { model: "DRX-106", series: "vip", description: "Turbine disc" },
        { model: "DRX-110", series: "vip", description: "Aero disc" },
        { model: "DRX-113", series: "vip", description: "Fine multi-spoke" },
        { model: "DRX-114", series: "vip", description: "Two-piece aero" },
    ],
    galleryHeading: "ZEEKR 8X / DRAXLER",
    gallery: [
        { src: CAR("zeekr-8x-1"), label: "Zeekr 8X / front three-quarter", credit: "JustAnotherCarDesigner / CC0" },
        { src: CAR("zeekr-8x-2"), label: "Zeekr 8X / profile", credit: "JustAnotherCarDesigner / CC0" },
        { src: CAR("zeekr-8x-3"), label: "Zeekr 8X / stance", credit: "Poprace / CC0" },
    ],
    fitment: {
        heading: ["ZEEKR 8X", "WHEEL FITMENT"],
        intro: "The starting point for a DRAXLER Zeekr 8X specification. As a new platform, hub and brake data are confirmed on every customer car before machining.",
        atAGlance: [
            ["Platform", "Zeekr 8X (2025–), SEA architecture"],
            ["Bolt pattern (PCD)", "Confirmed per vehicle"],
            ["Centre bore", "Machined to measured hub"],
            ["Wheel fasteners", "Factory bolts, matched seat"],
            ["Factory wheels", "21″ / 22″"],
            ["Recommended DRAXLER size", "22″ – 23″"],
            ["Gross vehicle weight", "≈ 3,200 kg"],
            ["Minimum recommended wheel load rating", "≈ 1,040 kg per wheel"],
        ],
        factoryText: "The 8X is a heavy, high-torque electric SUV. Load rating and stiffness come first; aerodynamic faces then help recover range lost to larger diameters.",
        factory: [
            { title: "Zeekr 8X", rows: [
                ["21-inch package", "21″ square", "Factory fitment", "Standard"],
                ["22-inch package", "22″ square", "Factory fitment", "Optional"],
            ] },
        ],
        gvwKg: 3200,
        recommendationText: "Three directions for the Zeekr 8X. Final width and offset are set after measuring your car's hub and arch clearance.",
        recommendations: [
            { style: "Aero / OEM+", size: "22 × 9.5J", offset: "Per vehicle", tyre: "275/40 R22", outer: "0 to +3 mm", inner: "−2 to +2 mm", note: "Closed-face design. Range-friendly." },
            { style: "Flush", size: "22 × 10J", offset: "Per vehicle", tyre: "285/40 R22", outer: "+6 to +10 mm", inner: "0 to +3 mm", note: "Fills the arch, keeps ride comfort." },
            { style: "Statement", size: "23 × 10J", offset: "Per vehicle", tyre: "285/35 R23", outer: "+6 to +10 mm", inner: "0 to +4 mm", note: "Maximum presence on air suspension." },
        ],
        notes: [
            { title: "Load rating", text: "Electric SUVs carry heavy batteries. Every 8X wheel is load-simulated well above the vehicle's gross weight." },
            { title: "Aerodynamics", text: "Flat, closed faces reduce turbulence around the wheel — useful on an EV where drag costs range." },
            { title: "Hub-centric fit", text: "The centre bore is machined to your car's measured hub for a vibration-free fit." },
            { title: "Rolling diameter", text: "Kept within ±2% of factory to protect the range estimate, ADAS calibration and speedometer." },
            { title: "TPMS", text: "Factory sensors transfer; valve position is set in the 3D fitment review." },
        ],
        notice: COMMON_NOTICE("Zeekr"),
    },
    editorial: {
        headline: ["ELECTRIC.", "ELEMENTAL."],
        paragraphs: [
            "Forged aluminium is the natural partner for an EV: lighter wheels extend range and sharpen the ride on air springs.",
            "For the 8X we drew faces that look carved rather than cast — calm, technical and completely bespoke.",
        ],
        image: { src: CAR("zeekr-8x-3"), label: "Zeekr 8X", credit: "Poprace / CC0" },
    },
    faq: [
        ["Do forged wheels improve the Zeekr 8X range?", "Lighter wheels and closed aerodynamic faces reduce rotating mass and drag. The gain depends on size and design; staying at factory diameter preserves range best."],
        ["Which sizes fit the Zeekr 8X?", "We recommend 22 to 23 inches. Exact width and offset are confirmed against your car before production."],
        ["Can you match the wheels to the 8X paint?", "Yes. We colour-match to the factory paint code or to interior accents, in gloss, satin or two-tone finishes."],
        ["Do the wheels work with the air suspension?", "Yes. Offsets are set around the lowest ride height so the wheels clear the arches at every suspension level."],
    ],
    seo: {
        title: "Zeekr 8X Forged Wheels — Custom 22″–23″ Fitment",
        description: "Custom forged wheels for the Zeekr 8X: aerodynamic designs, 22″–23″ fitment directions, load rating for electric SUVs and colour-matched finishes.",
        keywords: ["zeekr 8x wheels", "zeekr forged wheels", "zeekr 8x 22 inch wheels", "диски на zeekr 8x", "кованые диски zeekr"],
    },
};

/* ───────────────────────── Li Auto L9 ───────────────────────── */
const l9: ProjectStudy = {
    slug: "li-auto-l9",
    number: "05",
    make: "Li Auto",
    model: "L9",
    heroLines: ["LI AUTO", "L9"],
    years: "2022– L9 Max / Ultra",
    hero: { src: CAR("li-auto-l9-1"), label: "Li Auto L9 full-size SUV", credit: "JustAnotherCarDesigner / CC0" },
    intro: {
        headline: ["SIX SEATS.", "ONE STANCE."],
        lead: "The Li Auto L9 is a full-size family flagship with serious mass and serious comfort. Our study keeps that comfort intact while giving the L9 a more planted, more tailored look.",
        body: "Forged wheels rated for a fully loaded six-seater, with designs that suit the L9's clean, horizontal lines.",
    },
    wheelsKicker: "Forged for the L9",
    wheels: [
        { model: "DRX-104", series: "vip", description: "Precision twelve-spoke" },
        { model: "DRX-111", series: "vip", description: "Aero disc, dark" },
        { model: "DRX-102", series: "vip", description: "Directional multi-spoke" },
        { model: "DRX-115", series: "vip", description: "Two-tone aero" },
    ],
    galleryHeading: "L9 / DRAXLER",
    gallery: [
        { src: CAR("li-auto-l9-1"), label: "Li Auto L9 / front three-quarter", credit: "JustAnotherCarDesigner / CC0" },
        { src: CAR("li-auto-l9-2"), label: "Li Auto L9 / rear three-quarter", credit: "Matti Blume / CC BY-SA 4.0" },
        { src: CAR("li-auto-l9-3"), label: "Li Auto L9 / stance", credit: "Tim Wu / CC BY-SA 4.0" },
    ],
    fitment: {
        heading: ["LI AUTO L9", "WHEEL FITMENT"],
        intro: "Reference data for a DRAXLER L9 specification. Hub dimensions are confirmed on every customer car before machining.",
        atAGlance: [
            ["Platform", "Li Auto L9 (2022–)"],
            ["Bolt pattern (PCD)", "Confirmed per vehicle"],
            ["Centre bore", "Machined to measured hub"],
            ["Wheel fasteners", "Factory bolts, matched seat"],
            ["Factory wheels", "21″"],
            ["Factory tyres", "265/45 R21"],
            ["Gross vehicle weight", "≈ 3,200 kg"],
            ["Minimum recommended wheel load rating", "≈ 1,040 kg per wheel"],
        ],
        factoryText: "The L9 ships on 21-inch wheels with comfort-oriented tyres. We keep the overall diameter close to factory so the air suspension and driver-assistance systems stay calibrated.",
        factory: [
            { title: "Li Auto L9 Max / Ultra", rows: [
                ["21-inch package", "21″ square", "265/45 R21", "Standard"],
            ] },
        ],
        gvwKg: 3200,
        recommendationText: "Three directions for the L9, measured against the factory 21-inch wheel.",
        recommendations: [
            { style: "Comfort / OEM+", size: "21 × 9J", offset: "Per vehicle", tyre: "265/45 R21", outer: "0 to +4 mm", inner: "−2 to +2 mm", note: "Factory tyres, quieter ride, lighter wheel." },
            { style: "Flush", size: "22 × 9.5J", offset: "Per vehicle", tyre: "275/40 R22", outer: "+5 to +9 mm", inner: "0 to +3 mm", note: "Most requested L9 upgrade." },
            { style: "Statement", size: "23 × 10J", offset: "Per vehicle", tyre: "285/35 R23", outer: "+8 to +12 mm", inner: "0 to +4 mm", note: "Maximum presence. Ride stays composed on air springs." },
        ],
        notes: [
            { title: "Load rating", text: "Rated for six adults and luggage, with a 30% margin over gross vehicle weight." },
            { title: "Hub-centric fit", text: "Centre bore machined to the measured hub — no rings, no vibration." },
            { title: "Ride comfort", text: "We keep sidewall height reasonable; at 23 inches we recommend comfort-oriented tyres." },
            { title: "Rolling diameter", text: "Within ±2% of factory to keep ADAS, range estimate and speedometer accurate." },
            { title: "TPMS", text: "Factory sensors transfer to every DRAXLER L9 design." },
        ],
        notice: COMMON_NOTICE("Li Auto"),
    },
    editorial: {
        headline: ["FAMILY,", "TAILORED."],
        paragraphs: [
            "A flagship family SUV deserves the same level of detail as a supercar. Forged wheels cut unsprung mass, so the L9 rides quieter and steers more precisely.",
            "The finish can follow the cabin — from dark chrome to two-tone — so the outside finally tells the same story as the inside.",
        ],
        image: { src: CAR("li-auto-l9-3"), label: "Li Auto L9", credit: "Tim Wu / CC BY-SA 4.0" },
    },
    faq: [
        ["Which wheel size is best for the Li Auto L9?", "22 inches is the most popular upgrade: it fills the arches while keeping the ride comfortable. 21-inch OEM+ sets keep the factory tyres."],
        ["Are the wheels strong enough for a fully loaded L9?", "Yes. Every L9 wheel is load-simulated for a fully loaded six-seater with a 30% safety margin."],
        ["Will the ride get harsher?", "Forged wheels reduce unsprung mass, which usually improves ride. At 23 inches we recommend comfort-oriented tyres."],
        ["Does the fitment also suit the L7 and L8?", "Designs can be adapted; we confirm bolt pattern, centre bore and offsets for your exact model."],
    ],
    seo: {
        title: "Li Auto L9 Forged Wheels — Custom 21″–23″ Fitment",
        description: "Custom forged wheels for the Li Auto L9: 21″–23″ fitment directions, load rating for a six-seat SUV, comfort-focused specifications and bespoke finishes.",
        keywords: ["li auto l9 wheels", "lixiang l9 wheels", "li l9 forged wheels", "диски на lixiang l9", "кованые диски li auto"],
    },
};

/* ───────────────────────── Ford F-150 Raptor R ───────────────────────── */
const raptor: ProjectStudy = {
    slug: "ford-raptor-r",
    number: "06",
    make: "Ford",
    model: "F-150 Raptor R",
    heroLines: ["FORD", "RAPTOR R"],
    years: "2023– F-150 Raptor / Raptor R",
    hero: { src: CAR("ford-raptor-r-1"), label: "Ford F-150 Raptor", credit: "HJUdall / CC0" },
    intro: {
        headline: ["BUILT FOR", "THE DESERT."],
        lead: "The Raptor R pairs a supercharged V8 with long-travel suspension and 37-inch tyres. Its wheels have to survive landings, rocks and heat — and still look the part in town.",
        body: "Forged off-road monoblocks and true beadlocks, engineered for 37-inch tyres and the Raptor's 6-lug hub.",
    },
    wheelsKicker: "Forged for the Raptor R",
    wheels: [
        { model: "DRX-306", series: "offroad", description: "Beadlock split-spoke" },
        { model: "DRX-307", series: "offroad", description: "Beadlock window" },
        { model: "DRX-309", series: "offroad", description: "Race beadlock" },
        { model: "DRX-301", series: "offroad", description: "Forged six-spoke" },
    ],
    galleryHeading: "RAPTOR R / DRAXLER",
    gallery: [
        { src: CAR("ford-raptor-r-1"), label: "Ford F-150 Raptor / front three-quarter", credit: "HJUdall / CC0" },
        { src: CAR("ford-raptor-r-2"), label: "Ford F-150 Raptor / stance", credit: "Dinkun Chen / CC BY-SA 4.0" },
        { src: CAR("ford-raptor-r-3"), label: "Ford F-150 Raptor / trail spec", credit: "RL GNZLZ / CC BY-SA 2.0" },
    ],
    fitment: {
        heading: ["RAPTOR R", "WHEEL FITMENT"],
        intro: "Reference data for DRAXLER off-road builds on the third-generation F-150 Raptor and Raptor R.",
        atAGlance: [
            ["Platform", "F-150 Raptor / Raptor R (2021–)"],
            ["Bolt pattern (PCD)", "6×135"],
            ["Centre bore", "87.1 mm"],
            ["Wheel fasteners", "M14×1.5 lug nuts, cone seat"],
            ["Factory wheels", "17″ (beadlock-capable) / 18″"],
            ["Factory tyres", "37×12.50 R17"],
            ["Gross vehicle weight", "≈ 3,250 kg"],
            ["Minimum recommended wheel load rating", "≈ 1,060 kg per wheel"],
        ],
        factoryText: "Ford equips the Raptor R with 37-inch tyres on 17-inch wheels — the ideal pairing for sidewall, air-down performance and impact resistance.",
        factory: [
            { title: "Ford F-150 Raptor R", rows: [
                ["17-inch package", "8.5J × 17", "37×12.50 R17", "Standard (beadlock-capable)"],
            ] },
            { title: "Ford F-150 Raptor", rows: [
                ["17-inch package", "8.5J × 17", "35×12.50 R17 / 37×12.50 R17", "Standard / 37 package"],
                ["18-inch package", "8.5J × 18", "35×12.50 R18", "Optional"],
            ] },
        ],
        gvwKg: 3250,
        recommendationText: "Three proven directions for the Raptor R, measured against the factory 17-inch wheel.",
        recommendations: [
            { style: "Desert / Beadlock", size: "17 × 8.5J", offset: "ET+18 – ET+25", tyre: "37×12.50 R17", outer: "0 to +5 mm", inner: "−5 to 0 mm", note: "True beadlock. Air down without unseating." },
            { style: "Overland", size: "18 × 9J", offset: "ET+12 – ET+18", tyre: "35×12.50 R18 A/T", outer: "+6 to +12 mm", inner: "−3 to +2 mm", note: "Everyday strength with a slightly wider stance." },
            { style: "Street", size: "20 × 9J", offset: "ET+10 – ET+18", tyre: "35×12.50 R20", outer: "+8 to +14 mm", inner: "−2 to +3 mm", note: "Sharper on-road look. Less sidewall off-road." },
        ],
        notes: [
            { title: "Impact strength", text: "Off-road designs are load-tested for landings and rock strikes, not just static weight." },
            { title: "Beadlock vs simulated", text: "True beadlocks are for off-road use; simulated-beadlock rings give the look with road-legal construction." },
            { title: "Hub-centric fit", text: "87.1 mm centre bore — the 6×135 hub carries the load." },
            { title: "Brake clearance", text: "Checked against the Raptor R's front calipers at 17 inches." },
            { title: "TPMS", text: "Factory TPMS sensors transfer; valve position suits beadlock rings." },
        ],
        notice: COMMON_NOTICE("Ford"),
    },
    configurator: {
        modelPath: "/car-models/ford/2024_ford_f-150_raptor_r.glb",
        sequence: { base: "/configurator-seq/ford-raptor-r" },
        exposure: 1.2,
        headline: ["BUILD YOUR", "RAPTOR R"],
        text: "The F-150 Raptor R in 3D. Try every DRAXLER off-road design on the truck before production.",
    },
    editorial: {
        headline: ["AIR DOWN.", "SEND IT."],
        paragraphs: [
            "Off-road, the wheel is a safety part. Forged construction gives the strength to survive what cast wheels crack on — at less weight.",
            "In beadlock form, a DRAXLER Raptor wheel lets you run very low pressures in sand and rock without losing the tyre.",
        ],
        image: { src: CAR("ford-raptor-r-2"), label: "Ford F-150 Raptor", credit: "Dinkun Chen / CC BY-SA 4.0" },
    },
    faq: [
        ["What bolt pattern does the Raptor R use?", "The third-generation F-150 Raptor and Raptor R use 6×135 with an 87.1 mm centre bore."],
        ["Can I keep the 37-inch tyres?", "Yes. Our Desert specification is designed around 37×12.50 R17 tyres."],
        ["Are DRAXLER beadlocks road legal?", "True beadlocks are intended for off-road use. For road use we offer simulated-beadlock designs with the same look."],
        ["Do the wheels also fit the standard F-150?", "The bolt pattern is shared, but offset and tyre size differ. We confirm fitment for your exact truck."],
    ],
    seo: {
        title: "Ford F-150 Raptor R Forged Wheels — Beadlock & 37″ Fitment",
        description: "Forged and beadlock wheels for the Ford F-150 Raptor and Raptor R: 6×135 fitment guide, 37-inch tyre specifications, offsets and a 3D configurator.",
        keywords: ["raptor r wheels", "f-150 raptor beadlock wheels", "raptor 37 inch tyre wheels", "6x135 forged wheels", "диски на ford raptor"],
    },
};

/* ───────────────────────── Tesla Model 3 Performance ───────────────────────── */
const tesla: ProjectStudy = {
    slug: "tesla-model-3",
    number: "07",
    make: "Tesla",
    model: "Model 3 Performance",
    heroLines: ["TESLA MODEL 3", "PERFORMANCE"],
    years: "2024– Model 3 Performance (Highland)",
    hero: { src: CAR("tesla-model-3-1-v2"), label: "Tesla Model 3 Performance (Highland)", credit: "iMoD Official / CC BY 3.0" },
    intro: {
        headline: ["INSTANT.", "AND LIGHTER."],
        lead: "The new Model 3 Performance launches harder than most supercars. Lighter forged wheels give that torque less mass to spin up — and give the car the presence its numbers deserve.",
        body: "Staggered or square, flow-optimised or open — every design engineered around range, grip and the Performance brakes.",
    },
    wheelsKicker: "Forged for the Model 3",
    wheels: [
        { model: "DRX-209", series: "sport", description: "Aero split-spoke" },
        { model: "DRX-210", series: "sport", description: "Concave five-spoke" },
        { model: "DRX-211", series: "sport", description: "Twisted multi-spoke" },
        { model: "DRX-212", series: "sport", description: "Lightweight Y-spoke" },
    ],
    galleryHeading: "MODEL 3 / DRAXLER",
    gallery: [
        { src: CAR("tesla-model-3-1-v2"), label: "Tesla Model 3 Performance (Highland)", credit: "iMoD Official / CC BY 3.0" },
        { src: CAR("tesla-model-3-2-v2"), label: "Tesla Model 3 Performance / front three-quarter", credit: "M 93 / CC BY-SA 3.0 DE" },
        { src: CAR("tesla-model-3-3-v2"), label: "Tesla Model 3 Performance / rear three-quarter", credit: "M 93 / CC BY-SA 3.0 DE" },
    ],
    fitment: {
        heading: ["MODEL 3", "WHEEL FITMENT"],
        intro: "Where every DRAXLER Model 3 Performance specification begins.",
        atAGlance: [
            ["Platform", "Model 3 Highland (2024–)"],
            ["Bolt pattern (PCD)", "5×114.3"],
            ["Centre bore", "64.1 mm"],
            ["Wheel fasteners", "M14×1.5 lug nuts, cone seat"],
            ["Factory wheels (Performance)", "20″ staggered"],
            ["Factory tyres", "Staggered 20″ performance tyres"],
            ["Gross vehicle weight", "≈ 2,300 kg"],
            ["Minimum recommended wheel load rating", "≈ 750 kg per wheel"],
        ],
        factoryText: "The Performance trim runs 20-inch wheels with wider rear tyres. Every millimetre of extra diameter costs range, so we balance look, grip and efficiency per customer.",
        factory: [
            { title: "Tesla Model 3 Performance", rows: [
                ["Front axle", "9J × 20", "Factory performance tyre", "Standard"],
                ["Rear axle", "10J × 20", "Factory performance tyre", "Standard"],
            ] },
        ],
        gvwKg: 2300,
        recommendationText: "Three directions for the Model 3 Performance, measured against the factory 20-inch staggered set.",
        recommendations: [
            { style: "Efficiency", size: "19 × 8.5J (×4)", offset: "ET+35 – ET+40", tyre: "245/40 R19", outer: "0 to +3 mm", inner: "−2 to +2 mm", note: "Square, closed face. Best range." },
            { style: "OEM+ staggered", size: "20 × 9J / 20 × 10J", offset: "ET+34 – ET+40", tyre: "Factory sizes", outer: "+2 to +5 mm", inner: "−2 to +2 mm", note: "Factory tyres, lighter forged set." },
            { style: "Flush", size: "20 × 9.5J / 20 × 10.5J", offset: "ET+30 – ET+35", tyre: "255/35 R20 · 285/30 R20", outer: "+8 to +12 mm", inner: "0 to +3 mm", note: "Fills the arch. Most requested." },
        ],
        notes: [
            { title: "Range", text: "Lighter wheels and smoother faces offset the efficiency loss of wider tyres." },
            { title: "Hub-centric fit", text: "64.1 mm centre bore — no hub rings needed." },
            { title: "Brake clearance", text: "Checked against the Performance brake calipers before machining." },
            { title: "Jack points", text: "Lowered Model 3s need care when lifting; we include notes with every set." },
            { title: "TPMS", text: "Factory Bluetooth TPMS sensors transfer and re-learn automatically." },
        ],
        notice: COMMON_NOTICE("Tesla"),
    },
    editorial: {
        headline: ["TORQUE NEEDS", "LESS MASS."],
        paragraphs: [
            "Electric motors deliver everything at once. The less rotating weight they have to move, the harder the car launches and the better it stops.",
            "A forged set makes the Model 3 Performance feel lighter on its feet — and finally look as quick as it is.",
        ],
        image: { src: CAR("tesla-model-3-3-v2"), label: "Tesla Model 3 Performance / rear three-quarter", credit: "M 93 / CC BY-SA 3.0 DE" },
    },
    faq: [
        ["Will forged wheels reduce my Model 3's range?", "Lighter forged wheels help efficiency. Range is mainly affected by tyre width and diameter, so we suggest the best balance for how you drive."],
        ["What is the Model 3 bolt pattern?", "The Model 3 uses 5×114.3 with a 64.1 mm centre bore and M14×1.5 lug nuts."],
        ["Can I run a square setup?", "Yes — a square setup allows tyre rotation and lower running costs. We confirm sizes against the Performance brakes."],
        ["Do my TPMS sensors transfer?", "Yes. The factory Bluetooth sensors move to the new wheels and re-learn automatically."],
    ],
    seo: {
        title: "Tesla Model 3 Performance Forged Wheels — Fitment Guide",
        description: "Forged wheels for the Tesla Model 3 Performance (Highland): 5×114.3 fitment guide, staggered and square sizes, range-friendly designs and offsets.",
        keywords: ["tesla model 3 performance wheels", "model 3 forged wheels", "model 3 highland wheels 20 inch", "5x114.3 forged wheels", "диски на tesla model 3"],
    },
};

/* ───────────────────────── Range Rover Sport (L461) ───────────────────────── */
const rrSport: ProjectStudy = {
    slug: "range-rover-sport",
    number: "08",
    make: "Land Rover",
    model: "Range Rover Sport",
    heroLines: ["RANGE ROVER", "SPORT"],
    years: "2022– Range Rover Sport (L461)",
    hero: { src: CAR("range-rover-sport-1-v2"), label: "Range Rover Sport SV (L461)", credit: "Matti Blume / CC BY-SA 4.0" },
    intro: {
        headline: ["REDUCTIVE", "LUXURY."],
        lead: "The new Range Rover Sport removed every unnecessary line. We followed the same philosophy: forged wheels that add presence without adding noise.",
        body: "Large-diameter monoblocks and two-piece designs, rated for a full-size luxury SUV and engineered around the Sport's air suspension.",
    },
    wheelsKicker: "Forged for the Range Rover Sport",
    wheels: [
        { model: "DRX-103", series: "vip", description: "Sculpted five-spoke" },
        { model: "DRX-105", series: "vip", description: "Dark multi-spoke" },
        { model: "DRX-109", series: "vip", description: "Forged mesh" },
        { model: "DRX-116", series: "vip", description: "Three-piece multi-spoke" },
    ],
    galleryHeading: "RANGE ROVER / DRAXLER",
    gallery: [
        { src: CAR("range-rover-sport-1-v2"), label: "Range Rover Sport SV (L461)", credit: "Matti Blume / CC BY-SA 4.0" },
        { src: CAR("range-rover-sport-2-v2"), label: "Range Rover Sport / rear three-quarter", credit: "Mr.choppers / CC BY-SA 3.0" },
        { src: CAR("range-rover-sport-3-v2"), label: "Range Rover Sport / front three-quarter", credit: "HJUdall / CC0" },
    ],
    fitment: {
        heading: ["RANGE ROVER SPORT", "WHEEL FITMENT"],
        intro: "The reference data our engineers use for every DRAXLER Range Rover Sport build.",
        atAGlance: [
            ["Platform", "L461 (2022–)"],
            ["Bolt pattern (PCD)", "5×120"],
            ["Centre bore", "72.6 mm"],
            ["Wheel fasteners", "M14×1.5 wheel bolts, cone seat"],
            ["Factory wheels", "20″ – 23″"],
            ["Factory tyres (23″)", "285/40 R23"],
            ["Gross vehicle weight", "≈ 3,150 kg"],
            ["Minimum recommended wheel load rating", "≈ 1,025 kg per wheel"],
        ],
        factoryText: "Land Rover offers the Sport on a wide range of square setups up to 23 inches. Brake size on the P530 and SV sets the minimum diameter.",
        factory: [
            { title: "Range Rover Sport (L461)", rows: [
                ["21-inch package", "9.5J × 21", "275/45 R21", "Standard (market-dependent)"],
                ["22-inch package", "9.5J × 22", "285/40 R22", "Optional / Dynamic"],
                ["23-inch package", "10J × 23", "285/40 R23", "Optional / SV"],
            ] },
        ],
        gvwKg: 3150,
        recommendationText: "Three proven directions for the Range Rover Sport, measured against the factory 22-inch wheel.",
        recommendations: [
            { style: "Luxury / OEM+", size: "22 × 9.5J", offset: "ET40 – ET45", tyre: "285/40 R22", outer: "−2 to +3 mm", inner: "−2 to +2 mm", note: "Bolt-on. Factory tyres, sharper design." },
            { style: "Flush", size: "23 × 10J", offset: "ET35 – ET40", tyre: "285/40 R23", outer: "+6 to +10 mm", inner: "0 to +3 mm", note: "Most requested Range Rover fitment." },
            { style: "Statement", size: "24 × 10J", offset: "ET35 – ET40", tyre: "295/35 R24", outer: "+6 to +10 mm", inner: "0 to +3 mm", note: "Maximum diameter. Comfort tyre recommended." },
        ],
        notes: [
            { title: "Brake clearance", text: "P530 and SV brake packages are checked against a caliper template; most require 22 inches and up." },
            { title: "Hub-centric fit", text: "72.6 mm centre bore — the hub carries the load, not the bolts." },
            { title: "Air suspension", text: "Offsets are set for access height and the lowest dynamic mode, so the tyre never contacts the arch liner." },
            { title: "Rolling diameter", text: "Within ±2% of factory to keep Terrain Response and ADAS accurate." },
            { title: "TPMS", text: "Factory sensors transfer to every DRAXLER Range Rover design." },
        ],
        notice: COMMON_NOTICE("Land Rover"),
    },
    configurator: {
        modelPath: "/car-models/landrover/land_rover_range_rover_sport_-_2023.glb",
        sequence: { base: "/configurator-seq/range-rover-sport" },
        exposure: 1.2,
        headline: ["BUILD YOUR", "RANGE ROVER"],
        text: "The Range Rover Sport (L461) in 3D. Every compatible DRAXLER design, before the first billet is cut.",
    },
    editorial: {
        headline: ["LESS LINE.", "MORE PRESENCE."],
        paragraphs: [
            "On a design this clean, the wheel carries a lot of the character. A forged face can be sharper, deeper and more precise than any cast wheel.",
            "The result reads as factory-intentional — just more confident, from every angle.",
        ],
        image: { src: CAR("range-rover-sport-3-v2"), label: "Range Rover Sport / front three-quarter", credit: "HJUdall / CC0" },
    },
    faq: [
        ["What bolt pattern does the new Range Rover Sport use?", "The L461 Range Rover Sport uses 5×120 with a 72.6 mm centre bore and M14×1.5 wheel bolts."],
        ["What is the largest wheel I can fit?", "We regularly build 23-inch and 24-inch sets for the Sport. Above 23 inches we recommend comfort-oriented tyres."],
        ["Do the wheels also fit the full-size Range Rover (L460)?", "The L460 shares the bolt pattern and centre bore; offsets differ slightly and are confirmed for your car."],
        ["Will the wheels clear the SV brakes?", "Yes, at 22 inches and above. We check every design against the SV caliper template."],
    ],
    seo: {
        title: "Range Rover Sport L461 Forged Wheels — 22″–24″ Fitment & 3D",
        description: "Forged wheels for the Range Rover Sport L461: 5×120 fitment guide, 22″–24″ sizes and offsets, SV brake clearance and a 3D configurator.",
        keywords: ["range rover sport wheels", "range rover sport l461 23 inch wheels", "range rover forged wheels 5x120", "диски на range rover sport"],
    },
};

export const PROJECT_STUDIES: ProjectStudy[] = [gWagon, m5, m3, zeekr, l9, raptor, tesla, rrSport];
export const getStudy = (slug: string) => PROJECT_STUDIES.find((s) => s.slug === slug);
