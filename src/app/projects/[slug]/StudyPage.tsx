"use client";

import StudyClient from "@/components/project/StudyClient";
import { getStudy } from "@/lib/project-studies";

export default function StudyPage({ slug }: { slug: string }) {
    const study = getStudy(slug)!;
    return <StudyClient study={study} />;
}
