// Cuts a guide's step pictures out of its delivered screenshots.
//   node tools/make-pictures.mjs <id> <delivered folder>/screens <ffmpeg>
// What to cut is in guides/<id>/pictures/crops.json, in the screenshot's own pixels, [left, top, width, height]:
//   { "step-1": { "show": [900, 200, 1296, 700], "full": [600, 0, 2200, 1700], "mark": [[1000, 420, 380, 120]] }, "check": { "show": […] } }
//   show  the picture in the step      full  the larger one behind the magnifier; the whole screenshot unless set. The check has one only when it is set      mark  boxes to outline, in both
// Each picture's screenshot is noted there as "from", so take-in.mjs can say when a corrected one has arrived.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { imageSize } from "../src/files.mjs";

const [id, screens, ffmpeg] = process.argv.slice(2), root = path.join(import.meta.dirname, ".."), folder = path.resolve(root, process.env.GUIDES_DIR || "guides", id, "pictures"), file = path.join(folder, "crops.json");
const { pictures, limits } = JSON.parse(fs.readFileSync(path.join(root, "site.config.json"), "utf8")), crops = JSON.parse(fs.readFileSync(file, "utf8")), wrong = [], jobs = [];
for (const [name, c] of Object.entries(crops)) {
  const from = path.join(screens, `${name}.png`), [W, H] = imageSize(from), [wide, least, most] = pictures[name.replace(/-\d+$/, "")];
  const add = (as, [x, y, w, h], width) => {
    const height = Math.round((h * width) / w), scale = width / w;
    if (x < 0 || y < 0 || x + w > W || y + h > H) wrong.push(`${as}: [${[x, y, w, h]}] goes outside the ${W}×${H} screenshot`);
    else if (scale > 1) wrong.push(`${as}: ${w} pixels would be stretched to ${width}. Cut at least ${width}`);
    else if (as === name && (height < least || height > most)) wrong.push(`${as}: it would be ${width}×${height}. The height is ${least} to ${most}, so cut ${Math.ceil((least * w) / width)} to ${Math.floor((most * w) / width)} high`);
    else jobs.push({ as, from, cut: [x, y, w, h], width, height, scale, marks: (c.mark ?? []).map((m) => [m[0] - x, m[1] - y, m[2], m[3]].map((n) => n * scale)) });
  };
  add(name, c.show, wide);
  if (name !== "check" || c.full) { const full = c.full ?? [0, 0, W, H]; add(`${name}-full`, full, Math.min(pictures.full, full[2])); }
  c.from = createHash("sha256").update(fs.readFileSync(from)).digest("hex").slice(0, 12);
}
if (wrong.length) { console.error(`No picture was made.\n${wrong.map((w) => `  ✗ ${w}`).join("\n")}`); process.exit(1); }

/** The outlines as see-through pixels: a green line with a thin dark edge on both sides, and round corners. */
function outlines(marks, w, h) {
  const px = Buffer.alloc(w * h * 4), LINE = 6, EDGE = 1.5, ROUND = 14, GREEN = [165, 230, 92], DARK = [38, 52, 22], over = LINE / 2 + EDGE + 1;
  for (const [l, t, mw, mh] of marks) {
    const cx = l + mw / 2, cy = t + mh / 2;
    for (let y = Math.max(0, Math.floor(t - over)); y < Math.min(h, t + mh + over); y++) for (let x = Math.max(0, Math.floor(l - over)); x < Math.min(w, l + mw + over); x++) {
      const dx = Math.abs(x + 0.5 - cx) - mw / 2 + ROUND, dy = Math.abs(y + 0.5 - cy) - mh / 2 + ROUND;
      const away = Math.abs(Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) + Math.min(Math.max(dx, dy), 0) - ROUND), cover = (r) => Math.max(0, Math.min(1, r - away + 0.5));
      const all = cover(LINE / 2 + EDGE), green = cover(LINE / 2), at = (y * w + x) * 4;
      if (all * 255 <= px[at + 3]) continue;
      const mix = green / all;
      GREEN.forEach((v, i) => { px[at + i] = v * mix + DARK[i] * (1 - mix); });
      px[at + 3] = all * 255;
    }
  }
  return px;
}
for (const { as, from, cut: [x, y, w, h], width, height, scale, marks } of jobs) {
  const out = path.join(folder, `${as}.webp`), cut = `[0]crop=${w}:${h}:${x}:${y},scale=${width}:${height}:flags=lanczos`;
  const input = marks.length ? outlines(marks, width, height) : undefined;
  let quality = 90;
  for (; ; quality -= 8) {
    execFileSync(ffmpeg, ["-y", "-loglevel", "error", "-i", from, ...(input ? ["-f", "rawvideo", "-pixel_format", "rgba", "-video_size", `${width}x${height}`, "-i", "pipe:0", "-filter_complex", `${cut}[a];[a][1]overlay=format=rgb`] : ["-filter_complex", cut]), "-frames:v", "1", "-c:v", "libwebp", "-quality", String(quality), "-compression_level", "6", out], { input, maxBuffer: 1 << 26 });
    if (fs.statSync(out).size <= limits.megabytes.picture * 1e6) break;
    if (quality <= 58) { console.error(`${as}: still over ${limits.megabytes.picture} MB. Cut a smaller part`); process.exit(1); }
  }
  console.log(`${as}.webp  ${width}×${height}  ${Math.round(fs.statSync(out).size / 1000)} KB${quality < 90 ? `, quality ${quality}` : ""}  words at ${Math.round(scale * 100)}% of their size in Cowork${scale < 0.7 ? ": hard to read, cut a smaller part" : ""}`);
}
fs.writeFileSync(file, `{\n${Object.entries(crops).map(([k, c]) => `  ${JSON.stringify(k)}: ${JSON.stringify(c)}`).join(",\n")}\n}\n`);
const left = ["card", "thumb"].filter((p) => !fs.existsSync(path.join(folder, `${p}.webp`)));
if (left.length) console.log(`Still to make: ${left.map((p) => `${p}.webp, ${pictures[p].join("×")}`).join("; ")}`);
