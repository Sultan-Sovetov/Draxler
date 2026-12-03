// Encodes the raw captures from /dev-record (.frames-raw/<set>/NNNN.{png,webp}) into
// lightweight WebP sequences under public/configurator-seq/[<slug>/]<variant>/NNN.webp.
// Usage:
//   node tools/build-configurator-frames.mjs                 -> homepage (desktop + mobile raw sets)
//   node tools/build-configurator-frames.mjs <slug>          -> project: .frames-raw/<slug>-desktop|-mobile
import sharp from "sharp";
import { readdir, mkdir, rm, stat } from "node:fs/promises";
import path from "node:path";

const slug = process.argv[2];
const VARIANTS = slug
    ? [
          { set: `${slug}-desktop`, out: `${slug}/d1280`, width: 1280, quality: 70 },
          { set: `${slug}-mobile`, out: `${slug}/m720`, width: 720, quality: 64 },
      ]
    : [
          { set: "desktop", out: "d1920", width: 1920, quality: 66 },
          { set: "desktop", out: "d1280", width: 1280, quality: 68 },
          { set: "mobile", out: "m720", width: 720, quality: 64 },
      ];

for (const v of VARIANTS) {
    const src = path.join(".frames-raw", v.set);
    const dst = path.join("public", "configurator-seq", v.out);
    await rm(dst, { recursive: true, force: true });
    await mkdir(dst, { recursive: true });
    const files = (await readdir(src)).filter((f) => /\.(png|webp)$/.test(f)).sort();
    let total = 0;
    for (const [i, f] of files.entries()) {
        const out = path.join(dst, `${String(i).padStart(3, "0")}.webp`);
        await sharp(path.join(src, f)).resize({ width: v.width }).webp({ quality: v.quality, effort: 6, smartSubsample: true }).toFile(out);
        total += (await stat(out)).size;
    }
    console.log(`${v.out}: ${files.length} frames, ${(total / 1024 / 1024).toFixed(2)} MB, avg ${(total / files.length / 1024).toFixed(1)} KB`);
}
