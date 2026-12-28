// On every page: "/" goes to search, and what the copy buttons do.
const field = document.querySelector("[data-search]");
addEventListener("keydown", (e) => {
  if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey || e.target.closest("input, select, textarea, [contenteditable]")) return;
  e.preventDefault();
  if (field?.offsetParent) field.focus(); else location.href = "/guides/?q=";
});

let timer;
export function toast(text) {
  const t = document.querySelector(".toast");
  t.textContent = text;
  t.classList.add("on");
  clearTimeout(timer);
  timer = setTimeout(() => t.classList.remove("on"), 2200);
}
export async function copy(text, done) {
  let ok = false;
  try { await navigator.clipboard.writeText(text); ok = true; } catch {
    const t = Object.assign(document.createElement("textarea"), { value: text });
    t.style.cssText = "position:fixed;opacity:0";
    document.body.append(t); t.select();
    try { ok = document.execCommand("copy"); } catch {}
    t.remove();
  }
  toast(ok ? done : "Your browser didn’t allow copying");
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-copy]");
  if (b) copy(b.dataset.copy, b.dataset.copied);
});

export const clock = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
export const saved = {
  key: (id) => `quirq-guides:${id}`,
  get(id) { try { return Number(localStorage.getItem(this.key(id))) || 0; } catch { return 0; } },
  set(id, t) { try { t ? localStorage.setItem(this.key(id), t.toFixed(1)) : localStorage.removeItem(this.key(id)); } catch {} },
};
