import { PRICE_FROM_USD, WHEEL_SIZE_RANGE } from "@/lib/catalog-data";

/**
 * Site-wide Q&A. Question set modelled on the topics buyers actually search for
 * (fitment, tyres, forging, finishes, ordering, shipping, care), answered for DRAXLER.
 * Shared by the on-page accordions and the FAQPage structured data.
 */
export type FaqItem = { q: string; a: string };
export type FaqGroup = { id: string; title: string; intro: string; items: FaqItem[] };

const PRICE = `$${PRICE_FROM_USD.toLocaleString("en-US")}`;

export const FAQ_GROUPS: FaqGroup[] = [
    {
        id: "fitment",
        title: "Fitment & vehicle compatibility",
        intro: "How DRAXLER wheels are specified for your exact car.",
        items: [
            {
                q: "Will DRAXLER forged wheels fit my car?",
                a: "Yes — every set is forged to order, so we do not sell a generic size and hope it fits. Bolt pattern, centre bore, width, offset and brake clearance are engineered for your exact make, model and year, from the G-Class and Range Rover to BMW M, Porsche, Tesla, Zeekr, Li Auto and full-size pickups.",
            },
            {
                q: "What width and offset should I choose for a flush fit?",
                a: "It depends on your suspension, tyre and the look you want — factory-plus, flush or aggressive. Send us your car and ride height and our engineers return a recommended diameter, width and offset for each axle, with a 3D preview of the stance before production.",
            },
            {
                q: "Will the wheels clear big brake kits and carbon-ceramic brakes?",
                a: "Yes. Spoke profile and barrel are checked against your caliper template, including carbon-ceramic and aftermarket big brake kits. Tell us which brakes you run and we confirm clearance in writing before the billet is cut.",
            },
            {
                q: "Can I run a staggered setup?",
                a: "Absolutely. Staggered diameters (for example 20″ front / 21″ rear) or staggered widths on the same diameter are both available, matched to your car's factory or upgraded tyre sizes.",
            },
            {
                q: "Do your wheels work with lowered cars and air suspension?",
                a: "Yes. For lowered and air-ride builds we specify offset and lip profile around your static ride height, so the wheel tucks cleanly without rubbing on full lock or under compression.",
            },
            {
                q: "Can I keep my factory TPMS sensors and lug nuts?",
                a: "In most cases yes — valve holes are machined for OEM TPMS sensors. If your seat type differs from the factory hardware we supply the correct lug nuts or bolts and hub-centric rings with the set.",
            },
        ],
    },
    {
        id: "tyres",
        title: "Tyres & sizing",
        intro: "Choosing the right tyre for your new wheel size.",
        items: [
            {
                q: "What sizes do you make?",
                a: `Any diameter from ${WHEEL_SIZE_RANGE}, in the width and offset your car needs. Off-road and beadlock designs are available in truck and SUV sizes; luxury and sport designs up to 26″.`,
            },
            {
                q: "Which tyre size will fit my new wheels?",
                a: "We recommend a tyre size with every quote, keeping the rolling diameter close to factory so the speedometer, ABS and stability systems stay accurate.",
            },
            {
                q: "Can I reuse my current tyres?",
                a: "If you keep the same diameter and the new width sits inside the tyre manufacturer's approved rim range, yes. When you move up in size we advise new tyres and can supply a mounted and balanced package.",
            },
        ],
    },
    {
        id: "forging",
        title: "Forging, quality & safety",
        intro: "What makes a forged wheel different — and why it matters.",
        items: [
            {
                q: "What is the difference between forged, flow-formed and cast wheels?",
                a: "A cast wheel is poured as molten aluminium into a mould. Flow-formed wheels are cast, then the barrel is spun and stretched. A forged wheel is pressed from a single solid billet of 6061-T6 aerospace aluminium under extreme pressure, giving a dense, aligned grain structure — stronger and noticeably lighter than either.",
            },
            {
                q: "Why are forged wheels lighter and stronger?",
                a: "Forging removes the porosity found in castings, so far less material is needed for the same strength. Less unsprung and rotating mass means sharper steering, better braking, a more compliant ride and lower load on suspension components.",
            },
            {
                q: "How much lighter are forged wheels than factory wheels?",
                a: "Typically 15–25% lighter than a comparable cast OEM wheel, depending on size, design and construction. We share the target weight of your specification with the quote.",
            },
            {
                q: "Are DRAXLER wheels safe for daily driving and track use?",
                a: "Yes. Every design is load-simulated for your vehicle's weight before machining, and each wheel is inspected for runout and balance. Track-focused specifications can be engineered with additional load margin.",
            },
            {
                q: "Are DRAXLER wheels JWL and VIA tested?",
                a: "Yes. Designs are validated to the Japanese JWL / VIA wheel standards on test benches accredited by the JWTC (Japan Light Alloy Automotive Wheel Testing Council): dynamic cornering fatigue (VIA A-230), dynamic radial fatigue (VIA B-217) and 13° and 30° impact tests (VIA C-289, C-288). The accreditation certificate is published on our site.",
            },
            {
                q: "What do monoblock, 2-piece and 3-piece mean?",
                a: "A monoblock is machined from one forged billet — the lightest and stiffest option. A 2-piece joins a forged centre to a forged barrel; a 3-piece adds a separate outer lip, allowing deep lips and very precise width and offset. Multi-piece wheels are assembled with high-tensile hardware and sealed against air loss.",
            },
            {
                q: "What is a beadlock wheel?",
                a: "A beadlock clamps the tyre bead to the rim with an outer ring, so the tyre cannot unseat at very low pressures. It is the go-to for serious off-road builds; DRAXLER also offers simulated-beadlock styling for road-legal use.",
            },
        ],
    },
    {
        id: "finish",
        title: "Customisation & finishes",
        intro: "Any colour, any texture, any design.",
        items: [
            {
                q: "Can I get a custom colour or finish?",
                a: "Yes. Gloss, satin, matte, brushed, polished, chrome, two-tone and diamond-cut faces are all available, and we colour-match to paint codes, brake calipers or interior trim.",
            },
            {
                q: "Can the lip, centre and hardware have different finishes?",
                a: "On 2-piece and 3-piece wheels each part is finished separately — for example a satin black centre with a polished lip and titanium-look hardware.",
            },
            {
                q: "Do you make deep-concave or floating-spoke designs?",
                a: "Yes. Concavity is engineered per axle from your width and offset, and floating, directional and twisted spoke designs are all possible.",
            },
            {
                q: "Can you make a completely custom design?",
                a: "Yes — send a sketch, a reference photo or just an idea. Our engineers turn it into a production-ready forged design, show you a 3D render, and only start machining once you approve it.",
            },
        ],
    },
    {
        id: "ordering",
        title: "Ordering, quotes & pricing",
        intro: "From first message to a confirmed build.",
        items: [
            {
                q: "How much do forged wheels cost?",
                a: `DRAXLER forged wheels start from ${PRICE} per wheel. The final price depends on diameter, construction (monoblock, 2-piece, 3-piece, beadlock) and finish — you receive a fixed quote before you commit.`,
            },
            {
                q: "How do I order?",
                a: "Pick a design in the catalog or the 3D configurator, then message us on WhatsApp or email with your car and preferred size. We confirm fitment, send a quote and a render, and production starts once you approve.",
            },
            {
                q: "Can I get a quote before committing?",
                a: "Yes, quotes and fitment recommendations are free. Nothing is produced until you have approved the specification and drawing.",
            },
            {
                q: "How long does production take?",
                a: "Every set is forged to order. Lead time depends on construction and finish; your quote states the exact production and delivery timeline.",
            },
            {
                q: "Can I buy a single wheel instead of a full set?",
                a: "Yes. Because each wheel is machined individually, single wheels and spares are available — useful for a replacement or a spare that matches your set.",
            },
            {
                q: "Which payment methods do you accept?",
                a: "Visa, Mastercard, PayPal, Wise and crypto. Payment terms are confirmed in your quote.",
            },
            {
                q: "Do you offer pricing for dealers, tuners and workshops?",
                a: "Yes — contact us for trade pricing and our dealer programme.",
            },
        ],
    },
    {
        id: "shipping",
        title: "Shipping & delivery",
        intro: "Getting your set to your door, anywhere.",
        items: [
            {
                q: "Do you ship internationally?",
                a: "Yes, DRAXLER ships worldwide. Every wheel is individually boxed and protected for transit, and you receive tracking once the set leaves the factory.",
            },
            {
                q: "What if a wheel arrives damaged?",
                a: "Photograph the box and the wheel before installing anything and contact us within 48 hours of delivery. We handle the claim with the carrier and arrange a repair or replacement.",
            },
            {
                q: "Can I cancel or return an order?",
                a: "Because every set is made to your specification, orders cannot be cancelled once production has started. Before that point, contact us and we will help.",
            },
        ],
    },
    {
        id: "care",
        title: "Care, use & warranty",
        intro: "Keeping your wheels looking new.",
        items: [
            {
                q: "How do I clean forged wheels?",
                a: "Use a pH-neutral wheel cleaner, a soft brush and plenty of water. Avoid acidic cleaners, abrasive pads and automatic car washes with brushes, especially on polished, brushed and chrome finishes.",
            },
            {
                q: "Can I use forged wheels in winter?",
                a: "Yes, but road salt is aggressive. Rinse the wheels often, and consider a ceramic coating — or a dedicated winter set — to protect a polished or brushed finish.",
            },
            {
                q: "Will the finish fade, chip or peel?",
                a: "Our multi-layer coatings are UV-stable and cured for durability. Like any premium finish they need sensible care; kerb and stone damage can be refinished.",
            },
            {
                q: "Do DRAXLER wheels come with a warranty?",
                a: "Yes. Every set is covered against manufacturing defects in material and workmanship; the warranty terms are included with your order confirmation.",
            },
        ],
    },
    {
        id: "brand",
        title: "About DRAXLER",
        intro: "Who makes your wheels.",
        items: [
            {
                q: "Who makes DRAXLER wheels?",
                a: "DRAXLER wheels are engineered and forged in our own factory in Liuyang, Hunan Province, with the full process — design, forging, CNC machining, finishing and inspection — under one roof.",
            },
            {
                q: "Can I see DRAXLER wheels on real cars?",
                a: "Yes — browse Our Projects for vehicle studies and the Showroom for finished sets packed and ready to ship, or follow us on Instagram for the latest builds.",
            },
        ],
    },
];

export const ALL_FAQ: FaqItem[] = FAQ_GROUPS.flatMap((g) => g.items);

/** Short list for the homepage / project pages. */
export const TOP_FAQ: FaqItem[] = [
    FAQ_GROUPS[0].items[0],
    FAQ_GROUPS[2].items[0],
    FAQ_GROUPS[4].items[0],
    FAQ_GROUPS[0].items[1],
    FAQ_GROUPS[2].items[4],
    FAQ_GROUPS[3].items[0],
    FAQ_GROUPS[4].items[3],
    FAQ_GROUPS[5].items[0],
];

export const faqPageLd = (items: FaqItem[]) => ({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});
