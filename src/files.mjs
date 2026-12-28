// What a guide's files say about themselves: a film's size and sound, a picture's size, a ZIP's contents, a PDF's text.
// Only what the checks need, so the site keeps building without any packages.
import fs from "node:fs";
import zlib from "node:zlib";

/** An MP4's length, picture size and codecs, and whether its index comes before the film itself. */
export function mp4(file) {
  const fd = fs.openSync(file, "r"), end = fs.fstatSync(fd).size, head = Buffer.alloc(16), order = [];
  let moov = null;
  try {
    for (let at = 0; at + 8 <= end; ) {
      fs.readSync(fd, head, 0, 16, at);
      const type = head.toString("latin1", 4, 8), small = head.readUInt32BE(0), size = small === 1 ? Number(head.readBigUInt64BE(8)) : small || end - at;
      if (size < 8) break;
      order.push(type);
      if (type === "moov") { moov = Buffer.alloc(size); fs.readSync(fd, moov, 0, size, at); }
      at += size;
    }
  } finally { fs.closeSync(fd); }
  if (!moov) return null;
  const boxes = (from, to) => { const out = []; for (let at = from; at + 8 <= to; ) { const size = moov.readUInt32BE(at); if (size < 8) break; out.push({ type: moov.toString("latin1", at + 4, at + 8), from: at + 8, to: at + size }); at += size; } return out; };
  const inside = (box, ...names) => names.reduce((b, name) => b && boxes(b.from, b.to).find((x) => x.type === name), box);
  const all = { from: 8, to: moov.length }, mvhd = inside(all, "mvhd"), long = moov[mvhd.from] === 1;
  const scale = moov.readUInt32BE(mvhd.from + (long ? 20 : 12)), length = long ? Number(moov.readBigUInt64BE(mvhd.from + 24)) : moov.readUInt32BE(mvhd.from + 16);
  const tracks = boxes(all.from, all.to).filter((b) => b.type === "trak").map((t) => {
    const tkhd = inside(t, "tkhd"), stsd = inside(t, "mdia", "minf", "stbl", "stsd");
    return { codec: moov.toString("latin1", stsd.from + 12, stsd.from + 16), width: moov.readUInt32BE(tkhd.to - 8) >>> 16, height: moov.readUInt32BE(tkhd.to - 4) >>> 16 };
  });
  return { duration: length / scale, indexFirst: order.indexOf("moov") < order.indexOf("mdat"), video: tracks.find((t) => t.width), sound: tracks.find((t) => !t.width) };
}

/** [width, height] of a WebP, JPEG or PNG. */
export function imageSize(file) {
  const b = fs.readFileSync(file), tag = (a, z) => b.toString("latin1", a, z);
  if (tag(1, 4) === "PNG") return [b.readUInt32BE(16), b.readUInt32BE(20)];
  if (tag(0, 4) === "RIFF" && tag(8, 12) === "WEBP") {
    const kind = tag(12, 16);
    if (kind === "VP8X") return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
    if (kind === "VP8L") { const v = b.readUInt32LE(21); return [(v & 0x3fff) + 1, ((v >>> 14) & 0x3fff) + 1]; }
    return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  }
  if (b[0] === 0xff && b[1] === 0xd8) for (let at = 2; at + 9 < b.length; ) {
    if (b[at] !== 0xff) { at++; continue; }
    const m = b[at + 1];
    if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return [b.readUInt16BE(at + 7), b.readUInt16BE(at + 5)];
    at += m === 0xff ? 1 : m === 0xd8 || m === 0x01 || (m >= 0xd0 && m <= 0xd7) ? 2 : 2 + b.readUInt16BE(at + 2);
  }
  return null;
}

/** A ZIP's files as [{ name, data() }]. Takes the file's bytes. */
export function unzip(b) {
  let end = b.length - 22;
  while (end >= 0 && b.readUInt32LE(end) !== 0x06054b50) end--;
  if (end < 0) throw new Error("not a ZIP file");
  const out = [];
  for (let at = b.readUInt32LE(end + 16), n = b.readUInt16LE(end + 10); n--; ) {
    if (b.readUInt32LE(at) !== 0x02014b50) throw new Error("a damaged ZIP file");
    const flags = b.readUInt16LE(at + 8), how = b.readUInt16LE(at + 10), size = b.readUInt32LE(at + 20), name = b.readUInt16LE(at + 28), start = b.readUInt32LE(at + 42);
    const file = b.toString(flags & 0x800 ? "utf8" : "latin1", at + 46, at + 46 + name);
    if (flags & 1) throw new Error("the ZIP has a password");
    if (!file.endsWith("/")) out.push({ name: file, data: () => {
      const from = start + 30 + b.readUInt16LE(start + 26) + b.readUInt16LE(start + 28), raw = b.subarray(from, from + size);
      return how === 8 ? zlib.inflateRawSync(raw) : raw;
    } });
    at += 46 + name + b.readUInt16LE(at + 30) + b.readUInt16LE(at + 32);
  }
  return out;
}

/** A PDF's text, one string a page, in the order it is drawn. Reads PDFs with ordinary (not packed) objects, which is how ours are made. */
export function pdfPages(bytes) {
  const s = bytes.toString("latin1"), objects = new Map([...s.matchAll(/(\d+) 0 obj\b([\s\S]*?)endobj/g)].map((m) => [m[1], m[2]]));
  const dict = (id) => (objects.get(id) ?? "").split("stream")[0];
  const stream = (id) => {
    const v = objects.get(id) ?? "", from = v.indexOf("stream") + 6 + (/^\r?\n/.exec(v.slice(v.indexOf("stream") + 6))?.[0].length ?? 0), raw = Buffer.from(v.slice(from, v.lastIndexOf("endstream")), "latin1");
    return (/FlateDecode/.test(dict(id)) ? zlib.inflateSync(raw, { finishFlush: zlib.constants.Z_SYNC_FLUSH }) : raw).toString("latin1");
  };
  const word = (hex) => Buffer.from(hex.padStart(4, "0"), "hex").swap16().toString("utf16le"), fonts = new Map();
  const font = (id) => {
    if (fonts.has(id)) return fonts.get(id);
    const table = /\/ToUnicode (\d+)/.exec(dict(id))?.[1], map = new Map(), c = table ? stream(table) : "", hex = "<([0-9a-fA-F]+)>\\s*";
    for (const b of c.matchAll(/beginbfchar([\s\S]*?)endbfchar/g)) for (const m of b[1].matchAll(RegExp(hex + hex, "g"))) map.set(parseInt(m[1], 16), word(m[2]));
    for (const b of c.matchAll(/beginbfrange([\s\S]*?)endbfrange/g)) for (const m of b[1].matchAll(RegExp(`${hex}${hex}(?:${hex}|\\[([^\\]]*)\\])`, "g"))) {
      const list = m[4]?.match(/[0-9a-fA-F]+/g), first = parseInt(m[1], 16);
      for (let k = first; k <= parseInt(m[2], 16); k++) map.set(k, list ? word(list[k - first] ?? "") : String.fromCodePoint(word(m[3]).codePointAt(0) + k - first));
    }
    const simple = !table && !/\/Subtype\s*\/Type(0|3)\b/.test(dict(id));   // a plain font with no table of its own: one byte a letter, in the usual Western order
    if (simple) for (let k = 32; k < 256; k++) map.set(k, new TextDecoder(/MacRoman/.test(dict(id)) ? "macintosh" : "windows-1252").decode(Uint8Array.of(k)));
    const f = { map, bytes: simple ? 1 : (/begincodespacerange\s*<([0-9a-fA-F]+)>/.exec(c)?.[1].length ?? 4) / 2 };
    fonts.set(id, f);
    return f;
  };
  const named = (d, key) => { const id = RegExp(`/${key}\\s*(\\d+) 0 R`).exec(d)?.[1]; return new Map([...((id ? dict(id) : RegExp(`/${key}\\s*<<([\\s\\S]*?)>>`).exec(d)?.[1]) ?? "").matchAll(/\/([^\s/<>[\]()]+)\s+(\d+) 0 R/g)].map((m) => [m[1], m[2]])); };
  const resources = (id) => { const d = dict(id), r = /\/Resources\s*(\d+) 0 R/.exec(d)?.[1]; return r ? dict(r) : d.slice(Math.max(0, d.indexOf("/Resources"))); };
  const read = (code, res, depth) => {
    const F = named(res, "Font"), X = named(res, "XObject");
    let f = null, last = "", out = "";
    const show = (raw) => { for (let i = 0; f && i + f.bytes <= raw.length; i += f.bytes) out += f.map.get(Number(`0x${Buffer.from(raw.slice(i, i + f.bytes), "latin1").toString("hex")}`)) ?? ""; };
    for (const [, name, text, hex, op] of code.matchAll(/\/([^\s/<>[\]()]+)|\(((?:\\[\s\S]|[^\\()])*)\)|<([0-9a-fA-F\s]*)>|([A-Za-z'"*]+)|[^\s]/g)) {
      if (name !== undefined) last = name;
      else if (text !== undefined) show(text.replace(/\\([0-7]{1,3}|[\s\S])/g, (_, e) => /^[0-7]/.test(e) ? String.fromCharCode(parseInt(e, 8)) : { n: "\n", r: "\r", t: "\t", b: "\b", f: "\f", "\n": "" }[e] ?? e));
      else if (hex !== undefined) show(Buffer.from(hex.replace(/\s/g, ""), "hex").toString("latin1"));
      else if (op === "Tf") f = F.has(last) ? font(F.get(last)) : null;
      else if (op === "Do" && X.has(last) && depth < 8 && /\/Subtype\s*\/Form/.test(dict(X.get(last)))) out += read(stream(X.get(last)), resources(X.get(last)), depth + 1);
      else if (op === "ET") out += " ";
    }
    return out;
  };
  const pages = [], walk = (id) => {
    const d = dict(id);
    if (/\/Type\s*\/Pages\b/.test(d)) { for (const m of (/\/Kids\s*\[([^\]]*)\]/.exec(d)?.[1] ?? "").matchAll(/(\d+) 0 R/g)) walk(m[1]); return; }
    const c = /\/Contents\s*(?:\[([^\]]*)\]|(\d+) 0 R)/.exec(d), ids = c?.[2] ? [c[2]] : [...(c?.[1] ?? "").matchAll(/(\d+) 0 R/g)].map((m) => m[1]);
    pages.push(read(ids.map(stream).join("\n"), resources(id), 0));
  };
  walk(/\/Pages (\d+) 0 R/.exec(s)?.[1]);
  return pages;
}
