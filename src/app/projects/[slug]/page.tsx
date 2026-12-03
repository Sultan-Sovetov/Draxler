import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import StudyPage from "./StudyPage";
import { PROJECT_STUDIES, getStudy } from "@/lib/project-studies";
import { TOP_FAQ, faqPageLd } from "@/lib/faq-data";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

/** G-Wagon keeps its own static route; every other study renders here. */
export const dynamicParams = false;
export function generateStaticParams() {
    return PROJECT_STUDIES.filter((s) => s.slug !== "g-wagon").map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const study = getStudy((await params).slug);
    if (!study) return {};
    return pageMetadata({
        title: study.seo.title,
        description: study.seo.description,
        path: `/projects/${study.slug}`,
        image: study.hero.src,
        imageAlt: study.hero.label,
        keywords: study.seo.keywords,
    });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
    const study = getStudy((await params).slug);
    if (!study) notFound();
    const name = `${study.make} ${study.model}`;
    return (
        <>
            <JsonLd data={[
                faqPageLd([...study.faq.map(([q, a]) => ({ q, a })), ...TOP_FAQ]),
                breadcrumbLd([["Home", "/"], ["Projects", "/projects"], [name, `/projects/${study.slug}`]]),
            ]} />
            <StudyPage slug={study.slug} />
        </>
    );
}
