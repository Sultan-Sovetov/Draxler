import { NextResponse } from "next/server";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

/** Dev-only sink for /dev-record: writes captured frames to .frames-raw/<set>/NNNN.png */
export async function POST(req: Request) {
    if (process.env.NODE_ENV === "production") return new NextResponse(null, { status: 404 });
    const { set, index, dataUrl } = (await req.json()) as { set: string; index: number; dataUrl: string };
    if (!/^[a-z0-9-]+$/i.test(set) || !Number.isInteger(index)) return NextResponse.json({ ok: false }, { status: 400 });
    const m = /^data:image\/(png|webp|jpeg);base64,(.+)$/.exec(dataUrl);
    if (!m) return NextResponse.json({ ok: false }, { status: 400 });
    const dir = path.join(process.cwd(), ".frames-raw", set);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, `${String(index).padStart(4, "0")}.${m[1] === "jpeg" ? "jpg" : m[1]}`), Buffer.from(m[2], "base64"));
    return NextResponse.json({ ok: true });
}
