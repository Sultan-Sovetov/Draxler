import type { Metadata } from "next";
import GWagonClient from "./GWagonClient";
import JsonLd from "@/components/JsonLd";
import { getStudy } from "@/lib/project-studies";
import { TOP_FAQ, faqPageLd } from "@/lib/faq-data";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

const study = getStudy("g-wagon")!;

export const metadata: Metadata = pageMetadata({
    title: study.seo.title,
    description: study.seo.description,
    path: "/projects/g-wagon",
    image: "/projects/g-wagon-graphite.jpg",
    imageAlt: "Mercedes-AMG G 63 on DRAXLER forged wheels",
    keywords: study.seo.keywords,
});

export default function Page() {
    return (
        <>
            <JsonLd data={[faqPageLd([...study.faq.map(([q, a]) => ({ q, a })), ...TOP_FAQ]), breadcrumbLd([["Home", "/"], ["Projects", "/projects"], ["Mercedes-Benz G-Wagon", "/projects/g-wagon"]])]} />
            <GWagonClient />
        </>
    );
}
