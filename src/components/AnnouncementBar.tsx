import { formatPriceFrom, WHEEL_SIZE_RANGE } from "@/lib/catalog-data";

/** Thin black ticker above the navbar. Pure CSS animation (GPU transform), paused for reduced motion. */
const MESSAGES = [
    `Bespoke forged wheels · ${WHEEL_SIZE_RANGE}`,
    `From ${formatPriceFrom()} per wheel`,
    "Worldwide delivery",
    "Free 3D fitment preview for your car",
    "Monoblock · 2-Piece · 3-Piece · Beadlock",
    "Any finish, any colour, any design",
];

export default function AnnouncementBar() {
    const row = (hidden: boolean) => (
        <ul className="announce-row" aria-hidden={hidden || undefined}>
            {MESSAGES.map((m) => (
                <li key={m}>{m}<span className="announce-dot" aria-hidden="true">•</span></li>
            ))}
        </ul>
    );
    return (
        <div className="announce-bar" role="region" aria-label="Announcements">
            <div className="announce-track">
                {row(false)}
                {row(true)}
            </div>
        </div>
    );
}
