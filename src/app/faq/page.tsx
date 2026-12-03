import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import SiteFaq from "@/components/faq/SiteFaq";
import QualityStandards from "@/components/quality/QualityStandards";
import { ALL_FAQ, faqPageLd } from "@/lib/faq-data";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
    title: "Forged Wheels FAQ — Fitment, Pricing, Finishes & Shipping",
    description:
        "Answers about DRAXLER custom forged wheels: fitment and offset, forged vs cast, monoblock vs multi-piece, finishes, pricing per wheel, lead time, worldwide shipping and care.",
    path: "/faq",
    keywords: ["forged wheels faq", "forged vs cast wheels", "custom wheel offset", "how much are forged wheels", "кованые диски вопросы"],
});

export default function FaqPage() {
    return (
        <div className="catalog-page" style={{ background: "#fff" }}>
            <JsonLd data={[faqPageLd(ALL_FAQ), breadcrumbLd([["Home", "/"], ["FAQ", "/faq"]])]} />
            <Navbar />
            <main style={{ paddingTop: 90 }}>
                <SiteFaq variant="all" tone="light" eyebrow="DRAXLER / Help centre" />
                <QualityStandards tone="light" />
            </main>
            <div className="pdp-page-footer"><Footer /></div>
        </div>
    );
}
