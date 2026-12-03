/**
 * Showroom: finished DRAXLER sets photographed in their shipping boxes at the factory,
 * just before dispatch. Photos live in /public/showroom (wh-NN.webp).
 */
export type ShowroomFinish = "Black" | "Silver" | "Polished" | "Brushed" | "Gunmetal" | "Gold" | "Blue" | "Chrome" | "White";
export type ShowroomConstruction = "Monoblock" | "2-Piece";
export type ShowroomStyle = "Mesh" | "Multi-Spoke" | "Split-Spoke" | "Five-Spoke" | "Aero Disc" | "Wire";

export interface ShowroomItem {
    id: string;
    title: string;
    /** Diameter(s) in inches, e.g. [20] or [20, 21] for staggered. */
    sizes: number[];
    finish: ShowroomFinish;
    construction: ShowroomConstruction;
    style: ShowroomStyle;
    /** Vehicle the set was built for. */
    make: string;
    vehicle: string;
    image: string;
    /** Landscape photos are 4:3; full-set shots get a wide tile. */
    wide?: boolean;
}

const I = (
    n: string,
    title: string,
    sizes: number[],
    finish: ShowroomFinish,
    construction: ShowroomConstruction,
    style: ShowroomStyle,
    make: string,
    vehicle: string,
    wide = false,
): ShowroomItem => ({ id: `drx-s${n}`, title, sizes, finish, construction, style, make, vehicle, image: `/showroom/wh-${n}.webp`, wide });

export const SHOWROOM: ShowroomItem[] = [
    I("00", "Aero deep-dish", [20], "White", "Monoblock", "Aero Disc", "Mercedes-Benz", "W140 S-Class"),
    I("01", "Classic mesh, light gold", [20], "Gold", "2-Piece", "Mesh", "Custom", "Custom fitment"),
    I("02", "Turbine disc, polished", [20], "Polished", "Monoblock", "Aero Disc", "Zeekr", "Zeekr 009"),
    I("03", "Turbine disc, black chrome", [20], "Black", "Monoblock", "Aero Disc", "Zeekr", "Zeekr 009"),
    I("04", "Classic mesh, satin black", [20], "Black", "2-Piece", "Mesh", "Porsche", "Porsche 911"),
    I("05", "Lightweight split-spoke", [19], "Chrome", "Monoblock", "Split-Spoke", "Custom", "Custom fitment"),
    I("06", "Lattice mesh, brushed", [20], "Brushed", "Monoblock", "Mesh", "Bentley", "Flying Spur"),
    I("07", "Twin-spoke centre-lock look", [20], "Gold", "Monoblock", "Split-Spoke", "Porsche", "911 GTS"),
    I("08", "Sculpted disc, brushed", [22], "Brushed", "Monoblock", "Aero Disc", "Custom", "Custom fitment"),
    I("09", "Classic mesh, polished lip", [18], "Black", "2-Piece", "Mesh", "Porsche", "911 (964)"),
    I("10", "Floating-cap disc, diamond cut", [22], "Black", "Monoblock", "Aero Disc", "BMW", "7 Series (G70)"),
    I("11", "Multi-spoke, gloss black", [24], "Black", "Monoblock", "Multi-Spoke", "Mercedes-Benz", "G-Class"),
    I("12", "Off-road mesh, satin black", [20], "Black", "Monoblock", "Mesh", "Land Rover", "Defender"),
    I("13", "Y-spoke staggered, satin gold", [20, 21], "Gold", "Monoblock", "Split-Spoke", "Porsche", "Porsche 911"),
    I("14", "Y-spoke staggered, gloss black", [20], "Black", "Monoblock", "Split-Spoke", "Porsche", "718 Cayman"),
    I("15", "Y-spoke staggered, satin blue", [20], "Blue", "Monoblock", "Split-Spoke", "Porsche", "718 Cayman"),
    I("16", "Y-spoke staggered, satin gold", [20], "Gold", "Monoblock", "Split-Spoke", "Porsche", "718 Cayman"),
    I("17", "Y-spoke staggered, satin gunmetal", [20], "Gunmetal", "Monoblock", "Split-Spoke", "Porsche", "718 Cayman"),
    I("18", "Split-spoke, satin gunmetal", [20], "Gunmetal", "Monoblock", "Split-Spoke", "McLaren", "720S"),
    I("19", "Multi-spoke, full set", [20], "Gunmetal", "Monoblock", "Multi-Spoke", "Hyundai", "Ioniq 5", true),
    I("22", "Floral mesh, full set", [20], "Black", "Monoblock", "Mesh", "Audi", "R8", true),
    I("23", "Wire wheel, chrome", [26], "Chrome", "2-Piece", "Wire", "Rolls-Royce", "Rolls-Royce"),
    I("24", "Multi-spoke, machined face", [22], "Black", "Monoblock", "Multi-Spoke", "Mercedes-Benz", "G 63 (W464)"),
    I("25", "Window disc, satin black", [20], "Black", "Monoblock", "Aero Disc", "Land Rover", "Defender"),
    I("26", "Split-spoke, gloss black", [20], "Black", "Monoblock", "Split-Spoke", "Skoda", "Octavia RS"),
    I("27", "Fin disc, brushed", [21], "Brushed", "2-Piece", "Aero Disc", "Audi", "RS 7"),
    I("28", "Split-spoke, machined lip", [20], "Black", "Monoblock", "Split-Spoke", "BMW", "X1"),
    I("29", "Split-spoke, satin gunmetal", [20], "Gunmetal", "Monoblock", "Split-Spoke", "Ford", "Mustang"),
    I("30", "Multi-spoke, brushed face", [21], "Black", "Monoblock", "Multi-Spoke", "Porsche", "Panamera"),
    I("31", "Multi-spoke, satin gunmetal", [21], "Gunmetal", "Monoblock", "Multi-Spoke", "Porsche", "Panamera"),
    I("32", "Y-spoke staggered, gloss black", [21], "Black", "Monoblock", "Split-Spoke", "BMW", "M5 (G90)"),
    I("33", "Five-spoke, machined lip", [22], "Black", "Monoblock", "Five-Spoke", "Porsche", "Cayenne"),
    I("34", "Classic dish, polished", [20], "Polished", "2-Piece", "Aero Disc", "Custom", "Custom fitment"),
    I("35", "Split-spoke, light gold", [20], "Gold", "Monoblock", "Split-Spoke", "Ford", "Mustang"),
    I("36", "Twin five-spoke, diamond cut", [20], "Black", "Monoblock", "Five-Spoke", "Ferrari", "488"),
    I("38", "Split-spoke staggered", [19, 20], "Black", "Monoblock", "Split-Spoke", "McLaren", "720S"),
    I("40", "Multi-spoke, satin black", [21], "Black", "Monoblock", "Multi-Spoke", "Porsche", "Taycan / Panamera"),
    I("41", "Multi-spoke, satin gunmetal", [21], "Gunmetal", "Monoblock", "Multi-Spoke", "Porsche", "Taycan / Panamera"),
    I("42", "Multi-spoke, satin gold", [21], "Gold", "Monoblock", "Multi-Spoke", "Porsche", "Taycan / Panamera"),
    I("43", "Multi-spoke, gloss black", [21], "Black", "Monoblock", "Multi-Spoke", "Porsche", "Taycan / Panamera"),
    I("44", "Blade turbine, black polished", [23], "Black", "Monoblock", "Aero Disc", "Rolls-Royce", "Cullinan"),
];

export const SHOWROOM_FINISH_SWATCH: Record<ShowroomFinish, string> = {
    Black: "#141414",
    Silver: "#c9ced3",
    Polished: "linear-gradient(135deg,#f4f5f6,#9aa1a8 55%,#eef0f2)",
    Brushed: "linear-gradient(90deg,#b9bec3,#e4e7ea,#a9afb5)",
    Gunmetal: "#5a5f66",
    Gold: "#c7a457",
    Blue: "#2a43b8",
    Chrome: "linear-gradient(135deg,#ffffff,#8d949b 50%,#f5f6f7)",
    White: "#f3f3f1",
};

export const sizeLabel = (sizes: number[]) => sizes.map((s) => `${s}″`).join(" / ");
