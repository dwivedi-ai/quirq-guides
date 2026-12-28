// Small made-up files for the tests: a PDF, a ZIP, a blank PNG, and an MP4 that is only its index, so no real film has to be opened.
import zlib from "node:zlib";

/** A PDF of plain lines of text, enough for the build to read and count its pages. */
export const pdf = (pages) => {
  const parts = ["<</Type/Catalog/Pages 2 0 R>>", `<</Type/Pages/Kids[${pages.map((_, i) => `${4 + i * 2} 0 R`).join(" ")}]/Count ${pages.length}>>`, "<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>"];
  pages.forEach((lines, i) => {
    const text = `BT /F1 11 Tf 40 800 Td 14 TL ${lines.map((l) => `(${l.replace(/[\\()]/g, "\\$&")}) Tj T*`).join(" ")} ET`;
    parts.push(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</Font<</F1 3 0 R>>>>/Contents ${5 + i * 2} 0 R>>`, `<</Length ${text.length}>>stream\n${text}\nendstream`);
  });
  let file = "%PDF-1.4\n";
  const from = parts.map((p, i) => { const n = file.length; file += `${i + 1} 0 obj${p}endobj\n`; return n; }), end = file.length;
  return Buffer.from(`${file}xref\n0 ${parts.length + 1}\n0000000000 65535 f \n${from.map((n) => `${String(n).padStart(10, "0")} 00000 n \n`).join("")}trailer<</Size ${parts.length + 1}/Root 1 0 R>>\nstartxref\n${end}\n%%EOF`, "latin1");
};
/** A ZIP of { name: text }. */
export const zip = (files) => {
  const local = [], index = [];
  let from = 0;
  for (const [name, text] of Object.entries(files)) {
    const n = Buffer.from(name), data = Buffer.from(text), sizes = Buffer.alloc(26);
    sizes.writeUInt16LE(20, 0); sizes.writeUInt32LE(zlib.crc32(data), 10); sizes.writeUInt32LE(data.length, 14); sizes.writeUInt32LE(data.length, 18); sizes.writeUInt16LE(n.length, 22);
    const place = Buffer.alloc(14); place.writeUInt32LE(from, 10);
    local.push(Buffer.from("PK\x03\x04", "latin1"), sizes, n, data);
    index.push(Buffer.from("PK\x01\x02\x14\x00", "latin1"), sizes, place, n);
    from += 30 + n.length + data.length;
  }
  const all = Buffer.concat(index), end = Buffer.alloc(18), count = Object.keys(files).length;
  end.writeUInt16LE(count, 4); end.writeUInt16LE(count, 6); end.writeUInt32LE(all.length, 8); end.writeUInt32LE(from, 12);
  return Buffer.concat([...local, all, Buffer.from("PK\x05\x06", "latin1"), end]);
};
/** An MP4 that says how long it is, 1920×1080 with sound, and holds no pictures or sound. */
export const film = (seconds, note = "") => {
  const box = (type, ...inside) => { const b = Buffer.concat(inside), head = Buffer.alloc(8); head.writeUInt32BE(b.length + 8); head.write(type, 4, "latin1"); return Buffer.concat([head, b]); };
  const mvhd = Buffer.alloc(100), track = (codec, w, h) => {
    const tkhd = Buffer.alloc(84), stsd = Buffer.alloc(24);
    tkhd.writeUInt32BE(w * 65536, 76); tkhd.writeUInt32BE(h * 65536, 80); stsd.writeUInt32BE(1, 4); stsd.writeUInt32BE(16, 8); stsd.write(codec, 12, "latin1");
    return box("trak", box("tkhd", tkhd), box("mdia", box("minf", box("stbl", box("stsd", stsd)))));
  };
  mvhd.writeUInt32BE(1000, 12); mvhd.writeUInt32BE(Math.round(seconds * 1000), 16);
  return Buffer.concat([box("ftyp", Buffer.from("isom\0\0\0\0isom", "latin1")), box("moov", box("mvhd", mvhd), track("avc1", 1920, 1080), track("mp4a", 0, 0)), box("mdat", Buffer.from(`A stand-in for a film. ${note}`))]);
};
/** A blank PNG of any size. A different shade makes a different file. */
export const png = (w, h, shade = 0) => {
  const part = (type, data) => { const b = Buffer.alloc(data.length + 12); b.writeUInt32BE(data.length); b.write(type, 4, "latin1"); data.copy(b, 8); b.writeUInt32BE(zlib.crc32(b.subarray(4, data.length + 8)), data.length + 8); return b; };
  const head = Buffer.alloc(13), row = Buffer.alloc(w + 1, shade);
  head.writeUInt32BE(w); head.writeUInt32BE(h, 4); head[8] = 8; row[0] = 0;
  return Buffer.concat([Buffer.from("\x89PNG\r\n\x1a\n", "latin1"), part("IHDR", head), part("IDAT", zlib.deflateSync(Buffer.concat(Array(h).fill(row)), { level: 1 })), part("IEND", Buffer.alloc(0))]);
};
