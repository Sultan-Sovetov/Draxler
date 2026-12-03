import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import JsonLd from "@/components/JsonLd";
import ShowroomClient from "./ShowroomClient";
import { SHOWROOM, sizeLabel } from "@/lib/showroom-data";
import { absoluteUrl, assetUrl, breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
    title: "Showroom — Finished Forged Wheel Sets, Ready to Ship",
    description:
        "Real DRAXLER forged wheel sets photographed at the factory before dispatch: 18″–26″, monoblock and 2-piece, gloss black, polished, brushed, gold and more. Search by car, size and finish.",
    path: "/showroom",
    image: "/showroom/wh-00.webp",
    imageAlt: "DRAXLER forged wheel packed in its shipping box",
    keywords: ["forged wheels gallery", "custom forged wheels in stock", "forged wheels ready to ship", "кованые диски фото"],
});

const ld = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "DRAXLER Showroom",
    url: absoluteUrl("/showroom"),
    image: SHOWROOM.map((item) => ({
        "@type": "ImageObject",
        contentUrl: assetUrl(item.image),
        name: `${item.title} — ${sizeLabel(item.sizes)} forged wheel for ${item.vehicle}`,
    })),
};

export default function Page() {
    return (
        <div className="catalog-page" style={{ background: "#fff" }}>
            <JsonLd data={[ld, breadcrumbLd([["Home", "/"], ["Showroom", "/showroom"]])]} />
            <Navbar />
            <ShowroomClient />
        </div>
    );
}
