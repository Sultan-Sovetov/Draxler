"use client";

import StudyClient from "@/components/project/StudyClient";
import { getStudy } from "@/lib/project-studies";

export default function GWagonProjectPage() {
    return <StudyClient study={getStudy("g-wagon")!} poster="/projects/posters/g-wagon.webp" />;
}
