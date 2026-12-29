// Draws a new guide's two card pictures, card.webp (1504×904) and thumb.webp (480×272), from guides/<id>/pictures/card.html.
//   node tools/make-card.mjs <id>[,<id>…] <guidespage.vangogh> <playwright-core folder> <ffmpeg>
// The browser needs LD_LIBRARY_PATH / FONTCONFIG_FILE set so that Instrument Serif is found, as for tools/export-design.mjs.
// card.html is a style and two boxes: #card, drawn at 376×226, and #thumb, at 240×136. A box with data-field="2:201" gets that contour
// field from the owner's design behind it, with the dots, in the box's own `color`. The fields: 2:201 research lab, 2:253 software factory,
// 2:309 newsroom. tools/card.css has the paper, the panel and the marks they share, and an <img src="x.webp"> beside card.html works. Show what the guide's film shows, with its real words and numbers, and say it in “card picture:”. The design is only read.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { d } from "./vector.mjs";

const [ids, design, playwright, ffmpeg] = process.argv.slice(2), root = path.join(import.meta.dirname, ".."), work = path.join(root, "work/art");
fs.mkdirSync(work, { recursive: true });
const { pictures } = JSON.parse(fs.readFileSync(path.join(root, "site.config.json"), "utf8")), N = JSON.parse(fs.readFileSync(design, "utf8")).nodes, BOX = { card: [376, 226], thumb: [240, 136] };
const line = (n, width, opacity) => `<path transform="translate(${n.transform.e} ${n.transform.f})" d="${d(n.vector)}" fill="none" stroke="currentColor" stroke-width="${width}" stroke-opacity="${opacity}" stroke-linecap="round"/>`;
const drawing = (folder) => fs.readFileSync(path.join(folder, "card.html"), "utf8").replace(/<div id="(card|thumb)"[^>]*? data-field="([\d:]+)"[^>]*>/g, (tag, box, field) => {
  const [w, h] = BOX[box], wide = 400 * (box === "thumb" ? 0.6 : 1);   // the design's small pictures show the same field at three fifths
  return `${tag}<svg class="field" width="${w}" height="${h}" viewBox="0 0 ${(w * 400) / wide} ${(h * 400) / wide}">${line(N[field], N[field].strokeWeight, 0.26)}${line(N["2:202"], 1.1, 0.4)}</svg>`;
}).replace(/src="([\w-]+\.webp)"/g, (_, f) => `src="data:image/webp;base64,${fs.readFileSync(path.join(folder, f)).toString("base64")}"`);
const geist = fs.readFileSync(path.join(root, "src/fonts/geist.woff2")).toString("base64"), css = fs.readFileSync(path.join(import.meta.dirname, "card.css"), "utf8");
const base = `<!doctype html><meta charset="utf-8"><style>@font-face{font-family:Geist;src:url(data:font/woff2;base64,${geist});font-weight:100 900}${css}</style>`;
const { chromium } = createRequire(import.meta.url)(playwright), b = await chromium.launch({ args: ["--no-sandbox", "--font-render-hinting=none"] });
try {
  for (const [box, [w]] of Object.entries(BOX)) {
    const [width, height] = pictures[box], p = await b.newPage({ viewport: { width: 400, height: 400 }, deviceScaleFactor: width / w });
    for (const id of ids.split(",")) {
      const folder = path.resolve(root, process.env.GUIDES_DIR || "guides", id, "pictures"), png = path.join(work, `${id}-${box}.png`), out = path.join(folder, `${box}.webp`);
      await p.setContent(base + drawing(folder));
      const serif = await p.evaluate(async () => { await document.fonts.load("600 12px Geist"); await document.fonts.ready; const c = document.createElement("canvas").getContext("2d"), wide = (font) => { c.font = `40px ${font}`; return c.measureText("Research report 1982").width; }; return wide('"Instrument Serif", monospace') !== wide("monospace"); });
      if (!serif) throw new Error("Instrument Serif isn't found. Set FONTCONFIG_FILE, as for tools/export-design.mjs");
      const cut = await p.evaluate(() => [...document.querySelectorAll("#card *, #thumb *")].filter((e) => !e.closest("svg") && !e.closest("[data-cut]") && e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== "inline").map((e) => `${e.tagName}.${e.className} “${e.textContent.trim().slice(0, 40)}”`));
      if (cut.length) console.log(`${id}: wider than its box: ${cut.join("; ")}`);
      await p.locator(`#${box}`).screenshot({ path: png });
      execFileSync(ffmpeg, ["-y", "-loglevel", "error", "-i", png, "-vf", `scale=${width}:${height}`, "-c:v", "libwebp", "-quality", "90", "-compression_level", "6", out]);
      console.log(`${id}/${box}.webp  ${width}×${height}  ${Math.round(fs.statSync(out).size / 1000)} KB`);
    }
    await p.close();
  }
} finally { await b.close(); }
