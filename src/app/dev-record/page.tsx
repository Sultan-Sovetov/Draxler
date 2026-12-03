import { notFound } from "next/navigation";
import RecordClient from "./RecordClient";

export const metadata = { robots: { index: false, follow: false } };

/** Dev-only tool page: bakes the configurator scroll animation into an image sequence. */
export default async function DevRecordPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
    if (process.env.NODE_ENV === "production") notFound();
    const sp = await searchParams;
    return <RecordClient width={Number(sp.w ?? 1920)} height={Number(sp.h ?? 1080)} fov={Number(sp.fov ?? 45)} car={sp.car} color={sp.color} exposure={sp.exp ? Number(sp.exp) : undefined} />;
}
