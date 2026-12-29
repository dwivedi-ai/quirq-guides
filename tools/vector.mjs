// The design file's vector shapes as SVG paths, drawn at their place inside their own frame.
export const r = (v) => +v.toFixed(2);

export function d(v) {
  const V = v.vertices.map((p) => p.position ?? p), S = v.segments;
  const seg = (s, back) => {
    const a = V[back ? s.end : s.start], b = V[back ? s.start : s.end];
    const ta = back ? s.tangentEnd : s.tangentStart, tb = back ? s.tangentStart : s.tangentEnd;
    return !ta.x && !ta.y && !tb.x && !tb.y ? `L${r(b.x)} ${r(b.y)}` : `C${r(a.x + ta.x)} ${r(a.y + ta.y)} ${r(b.x + tb.x)} ${r(b.y + tb.y)} ${r(b.x)} ${r(b.y)}`;
  };
  let s = "", first = -1, at = -1;
  for (const x of S) {
    if (x.start !== at) { s += `M${r(V[x.start].x)} ${r(V[x.start].y)}`; first = x.start; }
    s += seg(x); at = x.end;
    if (at === first) { s += "Z"; at = -1; }
  }
  return s;
}
