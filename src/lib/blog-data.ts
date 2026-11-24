export type BlogCategory = "DRAXLER Projects" | "New Cars" | "Trends" | "Wheel Tech";

export type BlogBlock =
    | { type: "p"; text: string }
    | { type: "h"; text: string }
    | { type: "quote"; text: string; cite?: string }
    | { type: "specs"; title: string; rows: [string, string][] }
    | { type: "list"; items: string[] };

export interface BlogPost {
    slug: string;
    title: string;
    excerpt: string;
    category: BlogCategory;
    tags: string[];
    date: string;
    author: string;
    readTime: string;
    cover: string;
    coverPosition?: string;
    credit?: string;
    body: BlogBlock[];
}

export const BLOG_CATEGORIES: BlogCategory[] = ["DRAXLER Projects", "New Cars", "Trends", "Wheel Tech"];

export const BLOG_POSTS: BlogPost[] = [
    {
        slug: "bentley-continental-gt-speed-hybrid",
        title: "Bentley Continental GT Speed: The Grand Tourer Goes Hybrid",
        excerpt: "The fourth-generation GT Speed swaps the W12 for a plug-in hybrid V8 with 782 PS — and becomes the most powerful Continental ever built.",
        category: "New Cars",
        tags: ["Bentley", "Grand Tourer", "Hybrid"],
        date: "2026-11-20",
        author: "DRAXLER Editorial",
        readTime: "5 min read",
        cover: "/catalog/bentley1.jpg",
        coverPosition: "center 60%",
        body: [
            { type: "p", text: "For two decades the Continental GT was defined by its W12. The fourth-generation GT Speed retires it — and, against every expectation, gets faster, more efficient and noticeably more agile in the process." },
            { type: "h", text: "Ultra Performance Hybrid" },
            { type: "p", text: "Bentley pairs a 4.0-litre twin-turbo V8 with an electric motor integrated into the eight-speed dual-clutch gearbox. Together they deliver 782 PS and 1,000 Nm, while a 25.9 kWh battery allows around 80 km of silent, electric-only driving on the WLTP cycle." },
            { type: "specs", title: "Continental GT Speed — key figures", rows: [["Powertrain", "4.0 V8 twin-turbo + e-motor"], ["System output", "782 PS"], ["System torque", "1,000 Nm"], ["0–100 km/h", "3.2 s"], ["Top speed", "335 km/h"], ["Electric range", "≈ 80 km (WLTP)"]] },
            { type: "h", text: "Why the chassis matters more than the engine" },
            { type: "p", text: "The headline number hides the real story: active all-wheel steering, an electronic limited-slip differential and twin-valve dampers turn a 2.4-tonne coupé into something that rotates willingly into corners. The car now feels shorter than it is." },
            { type: "h", text: "The wheel brief" },
            { type: "p", text: "The battery pack adds mass over the rear axle, which makes unsprung weight even more important. Forged 22-inch wheels with a lightweight, open spoke design keep the ride supple and give the larger brake package room to breathe — a configuration any DRAXLER design can be engineered to for the Continental platform." },
            { type: "list", items: ["Bolt pattern 5×112, hub-centric fitment", "Staggered setups recommended for the rear-biased torque split", "Satin finishes suit the new, cleaner body surfacing"] },
        ],
    },
    {
        slug: "forged-wheel-trends-2027",
        title: "Forged Wheel Trends for 2027: Aero Discs, Mesh and Warm Metals",
        excerpt: "From closed aero faces on electric flagships to the return of classic mesh and satin bronze — the design directions our clients are asking for right now.",
        category: "Trends",
        tags: ["Design", "Forged", "Finishes"],
        date: "2026-11-12",
        author: "DRAXLER Studio",
        readTime: "6 min read",
        cover: "/catalog/sport.jpg",
        body: [
            { type: "p", text: "Every year our order book tells a clear story before the motor shows do. Looking at the configurations requested across 2026, four directions stand out — and each one is driven by changes in the cars themselves." },
            { type: "h", text: "1. Aero discs go luxury" },
            { type: "p", text: "Electric flagships made closed-face wheels a range-extending necessity. Now the look has crossed over to V8 and V12 saloons as a pure design statement. The modern version is not a flat cover: it is a sculpted, forged face with machined windows that still feed air to the brakes. DRX-104, DRX-110 and DRX-115 are our most-requested interpretations." },
            { type: "h", text: "2. The mesh revival" },
            { type: "p", text: "Cross-spoke mesh designs — once the signature of 1980s motorsport — are back, but finer and deeper. Forging lets us cut thinner spokes without losing stiffness, so a 23-inch mesh wheel no longer has to look heavy. Expect them on everything from the G-Class to the Cullinan." },
            { type: "h", text: "3. Warm metals replace gloss black" },
            { type: "p", text: "Gloss black dominated for a decade. In its place, clients are choosing satin bronze, champagne and brushed gold — finishes that read as premium against the deep blues, greens and greys now fashionable in factory paint." },
            { type: "specs", title: "Most requested finishes — 2026 orders", rows: [["Satin bronze", "Off-road and sport builds"], ["Brushed / polished silver", "Luxury saloons and SUVs"], ["Two-tone machined", "Executive SUVs"], ["Gloss black", "Still strong, but declining"]] },
            { type: "h", text: "4. Bigger, but smarter" },
            { type: "p", text: "Diameters keep growing — 23 and 24 inches are now routine on large SUVs — but clients increasingly ask about weight before size. A forged 23-inch monoblock can weigh less than the factory 22-inch cast wheel it replaces, which is exactly the kind of upgrade you feel on the first drive." },
            { type: "quote", text: "The best trend is a wheel that still looks right in ten years. We design for that first.", cite: "DRAXLER design team" },
        ],
    },
    {
        slug: "rolls-royce-cullinan-series-ii",
        title: "Rolls-Royce Cullinan Series II: The Largest Wheels Yet",
        excerpt: "Rolls-Royce’s SUV gains a new face, an illuminated grille and — for the first time — 23-inch wheels. Here is what changes and why it matters for fitment.",
        category: "New Cars",
        tags: ["Rolls-Royce", "SUV", "V12"],
        date: "2026-11-03",
        author: "DRAXLER Editorial",
        readTime: "4 min read",
        cover: "/hero/hero4.jpg",
        coverPosition: "center 70%",
        body: [
            { type: "p", text: "The Cullinan created the ultra-luxury SUV segment. Series II keeps its proportions and its 6.75-litre V12, but sharpens the design and makes the car feel more contemporary — inside and out." },
            { type: "h", text: "What is new" },
            { type: "list", items: ["Redesigned front with new daytime running lights and an illuminated Pantheon grille", "A glass-covered fascia running the full width of the dashboard", "New 23-inch wheel designs — the largest ever offered on Cullinan", "Black Badge version with more power and a darker, more assertive specification"] },
            { type: "specs", title: "Cullinan Series II — key figures", rows: [["Engine", "6.75 V12 twin-turbo"], ["Output", "571 PS (Black Badge: 600 PS)"], ["Torque", "850 Nm (Black Badge: 900 Nm)"], ["Drive", "All-wheel drive, all-wheel steering"], ["Wheels", "Up to 23-inch from the factory"]] },
            { type: "h", text: "Fitment notes" },
            { type: "p", text: "With 23-inch wheels now factory-approved, a 23 or 24-inch forged set on the Cullinan is a natural step rather than a stretch. The car rides on air suspension and is heavy, so load rating is the first thing we check: every DRAXLER set for the Cullinan is engineered with a generous margin above the axle load." },
            { type: "p", text: "Design-wise, Series II rewards restraint. Polished multi-spoke and aero-disc faces — like DRX-101, DRX-110 and DRX-114 — echo Rolls-Royce’s own vocabulary while adding the depth that only a forged, deep-concave wheel can provide." },
        ],
    },
    {
        slug: "off-road-luxury-boom",
        title: "The Off-Road Luxury Boom: Beadlocks, 37s and Forged 17s",
        excerpt: "High-performance pickups and luxury 4×4s are being built for the desert, not just the boulevard. Why smaller forged wheels are the upgrade of the moment.",
        category: "Trends",
        tags: ["Off-Road", "Ford", "Beadlock"],
        date: "2026-10-24",
        author: "DRAXLER Engineering",
        readTime: "5 min read",
        cover: "/catalog/offroad ford.jpg",
        body: [
            { type: "p", text: "A few years ago the typical upgrade for a pickup or luxury SUV was a bigger wheel and a lower profile tyre. Today, the most interesting builds go the other way: smaller forged wheels, taller tyres and genuine off-road capability." },
            { type: "h", text: "Why 17 and 18 inches are back" },
            { type: "p", text: "A 37-inch all-terrain tyre on a 17-inch wheel has far more sidewall than the same tyre on a 20. That sidewall is what lets you air down for sand and rock, absorbs impacts that would otherwise dent a rim, and smooths out corrugated tracks at speed." },
            { type: "h", text: "Real beadlocks versus the look" },
            { type: "p", text: "A true beadlock clamps the tyre bead between the wheel and an outer ring, so the tyre cannot unseat at very low pressures. A simulated beadlock gives the same visual ring without the clamping hardware — ideal for road-registered vehicles in markets where true beadlocks are not road-legal." },
            { type: "specs", title: "Typical off-road luxury fitment", rows: [["Wheel", "17×8.5J – 18×9J forged"], ["Tyre", "35–37 in all-terrain"], ["Offset", "ET0 to ET+25, vehicle dependent"], ["Load rating", "≥ 1,250 kg per wheel for full-size pickups"], ["Finish", "Satin bronze, matte black, ceramic coat"]] },
            { type: "h", text: "Forged makes the difference off-road" },
            { type: "p", text: "Cast wheels can crack on a sharp rock strike; forged aluminium tends to bend instead, which often means you can still drive home. Combined with lower weight — important when tyres alone can exceed 35 kg each — forging is the most robust foundation for a serious build. Explore DRX-301, DRX-306 and the new DRX-307 in our Off-Road series." },
        ],
    },
    {
        slug: "inside-the-draxler-g-wagon-study",
        title: "Inside the DRAXLER G‑Wagon Study",
        excerpt: "How we engineered three forged designs around the most recognisable silhouette in the luxury SUV world — and why offset mattered more than diameter.",
        category: "DRAXLER Projects",
        tags: ["Mercedes-Benz", "G-Class", "Forged"],
        date: "2026-10-14",
        author: "DRAXLER Studio",
        readTime: "5 min read",
        cover: "/projects/g-wagon-green.jpg",
        body: [
            { type: "p", text: "The G-Class is one of very few vehicles that has kept its shape for more than four decades. That makes it a uniquely difficult canvas for a wheel designer: the slab sides, upright glasshouse and exposed spare wheel leave nowhere to hide a poorly judged fitment." },
            { type: "p", text: "Our G-Wagon study started with a simple question — what does the car look like when the wheel fills the arch the way the designers drew it, rather than the way the homologation process allows it?" },
            { type: "h", text: "Offset before diameter" },
            { type: "p", text: "Most G-Class upgrades jump straight to 23 or 24 inches. We began with offset instead. The factory 22×10J wheel sits at ET36, leaving a visible gap between tyre shoulder and fender. Moving to 23×10.5J at ET30–35 brings the outer lip forward by seven to twelve millimetres while keeping the inner barrel almost exactly where it was — so suspension and steering clearance remain unchanged." },
            { type: "specs", title: "G-Wagon study — reference fitment", rows: [["Bolt pattern", "5×130"], ["Centre bore", "84.1 mm, hub-centric"], ["Recommended size", "23×10.5J ET30–35"], ["Tyre", "295/35 R23"], ["Load rating", "≥ 1,040 kg per wheel"]] },
            { type: "h", text: "Three characters, one platform" },
            { type: "p", text: "DRX-101 brings a forged mesh that echoes the G-Class’ grille. DRX-213 adds a sculpted, directional face for a more athletic stance, while DRX-305 explores a deep concave profile that reads clearly even from across the street. Each was checked against AMG G 63 caliper templates before a single billet was cut." },
            { type: "quote", text: "The goal was never to make the G-Class look modified. It was to make it look finished.", cite: "DRAXLER design team" },
            { type: "p", text: "You can explore every compatible DRAXLER design on the interactive G-Wagon model in our Projects section, together with the full fitment guide." },
        ],
    },
    {
        slug: "forged-flow-formed-or-cast",
        title: "Forged, Flow‑Formed or Cast: What Actually Changes",
        excerpt: "Three manufacturing methods, three very different wheels. We break down strength, weight and cost so you know exactly what you are paying for.",
        category: "Wheel Tech",
        tags: ["Forged", "Engineering", "Guide"],
        date: "2026-10-06",
        author: "DRAXLER Engineering",
        readTime: "6 min read",
        cover: "/media/background_2.jpg",
        body: [
            { type: "p", text: "Two wheels can share the same design, size and finish and still behave completely differently on the road. The difference is how the aluminium was turned into a wheel in the first place." },
            { type: "h", text: "Cast" },
            { type: "p", text: "Molten aluminium is poured or pressure-fed into a mould. Casting is fast and affordable, which is why it is used for the vast majority of factory wheels. The trade-off is a less uniform grain structure and the possibility of microscopic porosity, so cast wheels need more material — and therefore more weight — to reach the same strength." },
            { type: "h", text: "Flow-formed" },
            { type: "p", text: "A cast face is combined with a barrel that is heated, spun and stretched over a mandrel under pressure. The barrel’s grain is compressed, making it stronger and thinner. Flow-forming is a sensible middle ground: lighter than cast, but the face remains a casting." },
            { type: "h", text: "Forged" },
            { type: "p", text: "A solid billet of aerospace-grade 6061-T6 aluminium is compressed under thousands of tonnes of pressure, aligning the grain with the shape of the wheel. The forged blank is then CNC-machined into its final design. The result is the highest strength-to-weight ratio available, typically 20–30% lighter than an equivalent cast wheel." },
            { type: "specs", title: "At a glance", rows: [["Cast", "Heaviest · lowest cost · factory standard"], ["Flow-formed", "Lighter barrel · cast face · mid-range"], ["Forged monoblock", "Lightest · strongest · fully bespoke"], ["Forged 2/3-piece", "Modular · custom widths and offsets"]] },
            { type: "h", text: "Why weight matters twice" },
            { type: "p", text: "Wheels are unsprung, rotating mass. Every kilogram saved reduces the inertia the engine and brakes must overcome and lets the suspension react faster to the road. On a heavy SUV that means sharper turn-in and better ride quality; on a sports car it is measurable on a lap time." },
            { type: "list", items: ["Choose forged when you want the lowest weight and a truly custom size or offset.", "Choose flow-formed when budget matters but you still want a step up from factory.", "Always check the load rating — especially on SUVs above 2,500 kg."] },
        ],
    },
    {
        slug: "ferrari-f80-hypercar",
        title: "Ferrari F80: Maranello’s New Hypercar Benchmark",
        excerpt: "1,200 cv from a hybrid V6, active aerodynamics and just 799 examples. A closer look at the car that succeeds LaFerrari.",
        category: "New Cars",
        tags: ["Ferrari", "Hypercar", "Hybrid"],
        date: "2026-09-28",
        author: "DRAXLER Editorial",
        readTime: "4 min read",
        cover: "/blog/ferrari-f80.jpg",
        credit: "Photo: Calreyn88 / Wikimedia Commons, CC BY-SA 4.0",
        body: [
            { type: "p", text: "Ferrari builds a hypercar roughly once a decade, and each one becomes a reference point for its era. The F80 follows the 288 GTO, F40, F50, Enzo and LaFerrari — and it is the most technically ambitious of them all." },
            { type: "h", text: "A V6 with Le Mans DNA" },
            { type: "p", text: "Instead of a V12, the F80 uses a 3.0-litre twin-turbocharged V6 derived from the 499P that won at Le Mans. Combined with three electric motors — two on the front axle and one at the rear — total output reaches 1,200 cv, making it the most powerful road-going Ferrari ever built." },
            { type: "specs", title: "Ferrari F80 — key figures", rows: [["Powertrain", "3.0 V6 twin-turbo + 3 e-motors"], ["Total output", "1,200 cv"], ["0–100 km/h", "2.15 s"], ["0–200 km/h", "5.75 s"], ["Top speed", "350 km/h"], ["Production", "799 cars"]] },
            { type: "h", text: "Aerodynamics first" },
            { type: "p", text: "The body is shaped around an S-Duct at the front and an active rear wing, together generating up to 1,050 kg of downforce at 250 km/h. Active suspension keeps the platform stable, allowing the car to run a ride height that would be impossible with conventional dampers." },
            { type: "p", text: "For wheel designers, the F80 is a lesson in integration: brake cooling, airflow and unsprung weight are treated as part of the aerodynamic package rather than an afterthought." },
        ],
    },
    {
        slug: "lamborghini-temerario",
        title: "Lamborghini Temerario: The 10,000 rpm Successor",
        excerpt: "The Huracán’s replacement trades the naturally aspirated V10 for a twin-turbo hybrid V8 that revs to five figures.",
        category: "New Cars",
        tags: ["Lamborghini", "Supercar", "Hybrid"],
        date: "2026-09-16",
        author: "DRAXLER Editorial",
        readTime: "4 min read",
        cover: "/blog/lamborghini-temerario.jpg",
        credit: "Photo: Calreyn88 / Wikimedia Commons, CC BY-SA 4.0",
        body: [
            { type: "p", text: "Replacing the Huracán — Lamborghini’s most successful V10 car — was never going to be simple. The Temerario answers with a completely new powertrain and a promise that electrification will not dull the drama." },
            { type: "h", text: "A V8 that behaves like an atmospheric engine" },
            { type: "p", text: "At the heart of the car is a new 4.0-litre twin-turbo V8 producing 800 cv on its own, with a flat-plane crankshaft and a redline of 10,000 rpm. Three electric motors lift the combined figure to 920 cv and give the Temerario all-wheel drive with torque vectoring at the front axle." },
            { type: "specs", title: "Lamborghini Temerario — key figures", rows: [["Engine", "4.0 V8 twin-turbo HPEV"], ["Combined output", "920 cv"], ["Redline", "10,000 rpm"], ["0–100 km/h", "2.7 s"], ["Top speed", "343 km/h"], ["Gearbox", "8-speed dual-clutch"]] },
            { type: "h", text: "Design and stance" },
            { type: "p", text: "The hexagonal theme runs from the headlight signature to the exhausts, and the optional Alleggerita package strips weight with carbon-fibre aero parts. A staggered wheel set and wide rear track give the car the low, planted stance that defines a modern Lamborghini." },
        ],
    },
    {
        slug: "bmw-m5-g90-hybrid",
        title: "BMW M5 G90: The Hybrid Super Saloon",
        excerpt: "727 hp, 1,000 Nm and a plug-in hybrid V8. The seventh-generation M5 redefines what a business saloon can do.",
        category: "New Cars",
        tags: ["BMW", "M Performance", "Saloon"],
        date: "2026-09-02",
        author: "DRAXLER Editorial",
        readTime: "4 min read",
        cover: "/blog/bmw-m5.jpg",
        credit: "Photo: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
        body: [
            { type: "p", text: "For four decades the M5 has been the benchmark for fast four-door cars. The G90 generation takes its biggest step yet by pairing BMW’s 4.4-litre twin-turbo V8 with an electric motor integrated into the eight-speed M Steptronic gearbox." },
            { type: "specs", title: "BMW M5 (G90) — key figures", rows: [["Powertrain", "4.4 V8 twin-turbo plug-in hybrid"], ["System output", "727 hp / 535 kW"], ["System torque", "1,000 Nm"], ["0–100 km/h", "3.5 s"], ["Wheels", "20″ front / 21″ rear"], ["Body styles", "Saloon & Touring"]] },
            { type: "h", text: "Mixed-size wheels as standard" },
            { type: "p", text: "Like the latest M3 and M4, the new M5 runs a staggered setup: 20-inch wheels at the front and 21-inch at the rear. It sharpens turn-in and gives the car a purposeful rake — but it also means any aftermarket set needs individually engineered front and rear offsets." },
            { type: "p", text: "With a kerb weight approaching 2.5 tonnes, load rating becomes a key part of the brief. Forged wheels allow us to meet that requirement while still removing several kilograms of unsprung mass per corner." },
        ],
    },
    {
        slug: "mercedes-g580-eq-technology",
        title: "The Electric G: Mercedes G 580 with EQ Technology",
        excerpt: "Four motors, 1,164 Nm and a G-Turn that spins the car on the spot. The G-Class goes electric without losing its off-road credentials.",
        category: "New Cars",
        tags: ["Mercedes-Benz", "G-Class", "Electric"],
        date: "2026-08-21",
        author: "DRAXLER Editorial",
        readTime: "5 min read",
        cover: "/blog/mercedes-g580.jpg",
        credit: "Photo: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
        body: [
            { type: "p", text: "Few vehicles are as closely tied to the combustion engine as the G-Class. Yet the G 580 with EQ Technology proves the formula works without one — and in some situations works better." },
            { type: "h", text: "One motor per wheel" },
            { type: "p", text: "Four individually controlled electric motors produce a combined 587 hp and 1,164 Nm. Because each wheel can be driven independently, the G 580 can perform a G-Turn — rotating on its own axis — and G-Steering, which tightens the turning circle off-road." },
            { type: "specs", title: "G 580 with EQ Technology — key figures", rows: [["Motors", "4 (one per wheel)"], ["Output", "432 kW / 587 hp"], ["Torque", "1,164 Nm"], ["Battery", "116 kWh"], ["0–100 km/h", "4.7 s"], ["Wading depth", "850 mm"]] },
            { type: "h", text: "What it means for wheels" },
            { type: "p", text: "The electric G keeps the familiar 5×130 bolt pattern, but its weight and instant torque make load rating and wheel stiffness even more important. Aerodynamic wheel faces also have a measurable effect on range — an area where forged, closed-spoke designs can help." },
        ],
    },
    {
        slug: "porsche-911-carrera-gts-t-hybrid",
        title: "Porsche 911 Carrera GTS: The First Hybrid 911",
        excerpt: "An electric turbocharger, 541 PS and no compromise in weight. How Porsche electrified its icon the motorsport way.",
        category: "New Cars",
        tags: ["Porsche", "911", "Hybrid"],
        date: "2026-08-07",
        author: "DRAXLER Editorial",
        readTime: "4 min read",
        cover: "/blog/porsche-911-gts.jpg",
        credit: "Photo: Calreyn88 / Wikimedia Commons, CC BY-SA 4.0",
        body: [
            { type: "p", text: "The facelifted 992.2 generation introduced something many enthusiasts thought they would never see: a hybrid 911. Porsche’s T-Hybrid system, however, is designed for performance rather than electric-only driving." },
            { type: "h", text: "An electric turbo" },
            { type: "p", text: "A new 3.6-litre flat-six uses a single electrically driven turbocharger that spools instantly, eliminating lag. A compact electric motor in the eight-speed PDK adds torque from rest. Together they deliver 541 PS and 610 Nm, while the high-voltage system adds only around 50 kg." },
            { type: "specs", title: "911 Carrera GTS T-Hybrid — key figures", rows: [["Engine", "3.6 flat-six, electric turbocharger"], ["System output", "541 PS"], ["System torque", "610 Nm"], ["0–100 km/h", "3.0 s"], ["Top speed", "312 km/h"], ["Wheels", "20″ front / 21″ rear"]] },
            { type: "p", text: "With a staggered 20/21-inch setup and centre-lock options across the range, the 911 remains one of the most rewarding platforms for a lightweight forged wheel." },
        ],
    },
    {
        slug: "how-to-read-a-fitment-guide",
        title: "How to Read a Wheel Fitment Guide",
        excerpt: "PCD, centre bore, offset and load rating explained in plain English — the four numbers that decide whether a wheel really fits.",
        category: "Wheel Tech",
        tags: ["Fitment", "Guide", "Offset"],
        date: "2026-07-24",
        author: "DRAXLER Engineering",
        readTime: "5 min read",
        cover: "/hero/hero1.jpg",
        body: [
            { type: "p", text: "Every DRAXLER project page includes a fitment guide. The tables look technical, but they come down to four numbers. Understand these and you can judge almost any wheel listing in seconds." },
            { type: "h", text: "1. Bolt pattern (PCD)" },
            { type: "p", text: "Written as “5×130”, it means five bolts on a 130 mm circle. It must match your hub exactly — there is no tolerance. Adapters exist, but they add width and are not something we recommend on high-performance vehicles." },
            { type: "h", text: "2. Centre bore" },
            { type: "p", text: "The diameter of the hole in the middle of the wheel. A hub-centric wheel matches the hub (84.1 mm on a G-Class), so the hub carries the load and the wheel runs perfectly true. Larger bores require centring rings." },
            { type: "h", text: "3. Width and offset (ET)" },
            { type: "p", text: "Offset is the distance between the wheel’s mounting face and its centreline. A lower ET pushes the wheel outwards; a higher ET pulls it in. Together with width, offset decides whether the tyre sits flush with the fender, rubs the arch or hits the suspension." },
            { type: "specs", title: "Rule of thumb", rows: [["−5 mm ET", "Wheel moves 5 mm outward"], ["+0.5″ width", "≈ 6.35 mm more each side"], ["Flush target", "0–5 mm inside the fender lip"], ["Diameter change", "Keep within ±3% rolling diameter"]] },
            { type: "h", text: "4. Load rating" },
            { type: "p", text: "Each wheel must support a share of the vehicle’s gross weight with a safety margin. We use gross vehicle weight × 1.3 ÷ 4 as the minimum. On heavy SUVs and EVs, this is often the number that rules out cheaper wheels." },
            { type: "list", items: ["Start from the factory specification for your exact model year.", "Measure your own fender clearance — suspension height varies.", "Ask for a 3D fitment render before production."] },
        ],
    },
];

export function getPostBySlug(slug: string) {
    return BLOG_POSTS.find((post) => post.slug === slug);
}

export function formatPostDate(date: string) {
    return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).toUpperCase();
}
