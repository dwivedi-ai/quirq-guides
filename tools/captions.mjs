// WebVTT captions for a guide's film, timed from the film itself.
//   node tools/captions.mjs <id> <recorder project folder> <master.mp4> <ffmpeg> <out.vtt>
// The recorder's scene files say where each narration line starts; the pauses measured in the finished
// film's own sound say where each sentence starts and ends.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const [film, dir, master, ffmpeg, out] = process.argv.slice(2);
const json = (f) => JSON.parse(fs.readFileSync(f, "utf8"));
const voice = ["voice.json", "film/voice.json"].map((f) => path.join(dir, f)).find((f) => fs.existsSync(f));
const say = json(voice), films = path.join(dir, "work/films", film);
// numbers are spelled out for the voice; a reader gets digits (timing still goes by what is said)
const WRITTEN = [[/three D printer/g, "3D printer"], [/fifty nine/gi, "59"], [/ninety one/gi, "91"], [/seventy-four/gi, "74"], [/\bseventy\b/gi, "70"], [/\bthirty\b/gi, "30"]];
const written = (t) => WRITTEN.reduce((s, [a, b]) => s.replace(a, b), t);
const lines = [];
let frames = 0;
for (const id of json(path.join(films, "order.json"))) {
  const s = json(path.join(films, `${id}.json`));
  for (const v of s.voice) lines.push({ id: v.id, at: frames / s.fps + v.at, text: say[v.id] });
  frames += s.frames;
}
const total = frames / 60;
const log = spawnSync(ffmpeg, ["-hide_banner", "-vn", "-i", master, "-map", "0:a", "-af", "silencedetect=noise=-42dB:d=0.12", "-f", "null", "-"], { encoding: "utf8" }).stderr;
const quiet = [], re = /silence_start: ([\d.]+)[\s\S]*?silence_end: ([\d.]+)/g;
for (let m; (m = re.exec(log)); ) quiet.push({ from: +m[1], to: +m[2] });

const cues = [];
for (const [i, l] of lines.entries()) {
  const limit = lines[i + 1]?.at ?? total, near = quiet.filter((q) => q.to > l.at - 0.3 && q.from < limit);
  const start = near.find((q) => q.from <= l.at + 0.05)?.to ?? l.at;
  const end = near.filter((q) => q.from > start && q.to >= limit - 0.05)[0]?.from ?? limit;
  const inner = near.filter((q) => q.from > start && q.to < end);
  const sentences = l.text.match(/[^.?!]+[.?!]+/g).map((s) => s.trim());
  let cuts = [...inner].sort((a, b) => b.to - b.from - (a.to - a.from)).slice(0, sentences.length - 1).sort((a, b) => a.from - b.from);
  if (cuts.length !== sentences.length - 1) throw Error(`${l.id}: ${sentences.length} sentences, ${cuts.length} pauses`);
  // The longest pauses are the sentence ends, unless that gives a sentence an impossible speed (a pause at a
  // colon can be longer): then take the pauses that fit the sentences' lengths best.
  const speeds = (c) => sentences.map((t, k) => t.length / ((c[k]?.from ?? end) - (k ? c[k - 1].to : start)));
  if (speeds(cuts).some((r) => r < 8 || r > 26)) {
    const pick = (from, n) => (n ? inner.slice(from).flatMap((q, i) => pick(from + i + 1, n - 1).map((rest) => [q, ...rest])) : [[]]);
    const off = (c) => speeds(c).reduce((sum, r) => sum + Math.log(r / 14) ** 2, 0);
    cuts = pick(0, cuts.length).sort((a, b) => off(a) - off(b))[0];
  }
  sentences.forEach((text, k) => {
    const a = k ? cuts[k - 1].to : start, b = cuts[k]?.from ?? end;
    const rate = text.length / (b - a);
    if (rate < 8 || rate > 26) console.warn(`check ${l.id} ${a.toFixed(2)}-${b.toFixed(2)} (${rate.toFixed(1)} characters a second): ${text}`);
    // a long sentence becomes two cues at the comma nearest its middle, on the pause that is there
    const commas = [...text.matchAll(/, /g)].map((m) => m.index + 1).sort((x, y) => Math.abs(x - text.length / 2) - Math.abs(y - text.length / 2));
    if (text.length > 78 && commas.length) {
      const guess = a + ((b - a) * commas[0]) / text.length;
      const p = inner.filter((q) => q.from > a && q.to < b).sort((x, y) => Math.abs(x.from - guess) - Math.abs(y.from - guess))[0];
      const cut = p && Math.abs(p.from - guess) < 0.9 ? p : { from: guess, to: guess };
      cues.push([a, cut.from, text.slice(0, commas[0])], [cut.to, b, text.slice(commas[0]).trim()]);
    } else cues.push([a, b, text]);
  });
}
for (const [i, c] of cues.entries()) { c[0] = Math.max(0, c[0] - 0.05); c[1] = Math.min(c[1] + 0.35, (cues[i + 1]?.[0] ?? total) - 0.05); }
const ts = (t) => `00:${String(Math.floor(t / 60)).padStart(2, "0")}:${(t % 60).toFixed(3).padStart(6, "0")}`;
const wrap = (t) => { if (t.length <= 44) return t; const m = t.length / 2; let k = -1; for (const x of t.matchAll(/ /g)) if (k < 0 || Math.abs(x.index - m) < Math.abs(k - m)) k = x.index; return `${t.slice(0, k)}\n${t.slice(k + 1)}`; };
fs.writeFileSync(out, `WEBVTT\n\n${cues.map((c, i) => `${i + 1}\n${ts(c[0])} --> ${ts(c[1])}\n${wrap(written(c[2]))}\n`).join("\n")}`);
console.log(`${cues.length} cues, ${total.toFixed(2)} s`);
