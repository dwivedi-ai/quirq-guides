// Checks in a browser that a guide's film survives a dropped request. Build the site first.
//   node tools/test-film-retry.mjs <playwright-core folder> [<chromium>]
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";

const [playwright, executablePath] = process.argv.slice(2), root = path.join(import.meta.dirname, ".."), port = 4399, address = `http://127.0.0.1:${port}/guides/software-factory/`;
const server = spawn("node", [path.join(root, "serve.mjs"), String(port)], { env: { ...process.env, HOST: "127.0.0.1" }, stdio: ["ignore", "pipe", "inherit"] });
let b;
try {
  await new Promise((done, stop) => { server.stdout.once("data", done); server.once("exit", () => stop(new Error("the server stopped"))); });
  b = await createRequire(import.meta.url)(path.resolve(playwright)).chromium.launch({ executablePath, args: ["--no-sandbox", "--autoplay-policy=no-user-gesture-required"] });
  /** Opens the guide while the film's first requests are dropped, and hands over what the viewer sees. */
  const open = async (drops, check, query = "") => {
    const p = await b.newPage(); let dropped = 0; p.setDefaultTimeout(9000);
    await p.route("**/*.mp4", (r) => (dropped < drops ? (dropped++, r.abort("connectionreset")) : r.continue()));
    await p.goto(address + query, { waitUntil: "domcontentloaded" });
    const see = () => p.evaluate(() => { const v = document.querySelector("video"); return { button: !document.querySelector(".big-play").hidden, message: !document.querySelector(".failed").hidden, error: !!v.error, paused: v.paused, time: v.currentTime }; });
    const until = (what) => p.waitForFunction(what), fails = () => until(() => document.querySelector("video").error), loads = () => until(() => document.querySelector("video").readyState > 0), clicks = () => until(() => document.querySelector("video").error && (document.querySelector(".big-play").click(), true)), plays = () => until(() => { const v = document.querySelector("video"); return !v.paused && v.currentTime > 0.5; });
    await check({ p, see, until, fails, loads, clicks, plays, dropped: () => dropped, allow: () => { drops = 0; } }); await p.close();
  };
  const passed = (what) => console.log("✓", what);

  await open(0, async ({ p, see, loads, plays }) => { await loads(); assert.ok((await see()).button); await p.click(".big-play"); await plays(); });
  passed("with nothing dropped, the film plays");
  await open(1, async ({ p, see, fails, loads, plays }) => { await fails(); let s = await see(); assert.ok(s.button && !s.message); await loads(); s = await see(); assert.ok(s.button && !s.message && s.paused); await p.click(".big-play"); await plays(); });
  passed("after one dropped request the button stays, the film loads without starting by itself, and it plays");
  await open(1, async ({ see, clicks, plays }) => { await clicks(); assert.ok((await see()).error, "clicked too late to test the wait"); await plays(); const s = await see(); assert.ok(!s.button && !s.message); });
  passed("a click on play during the wait counts: the film starts once it loads");
  await open(2, async ({ clicks, plays, dropped }) => { await clicks(); assert.equal(dropped(), 1, "clicked too late to test the wait"); await plays(); assert.equal(dropped(), 2); });
  passed("the click still counts when the second request is dropped too");
  // The page itself loads the film again for such a link, so requests are dropped until the film has really failed.
  await open(Infinity, async ({ see, fails, allow, loads, until }) => { await fails(); allow(); await loads(); await until(() => document.querySelector("video").currentTime === 200); assert.ok((await see()).paused); }, "?t=200");
  passed("a link to 3:20 still opens at 3:20");
  await open(Infinity, async ({ see, until, dropped }) => { await until(() => !document.querySelector(".failed").hidden); const s = await see(); assert.ok(!s.button); assert.equal(dropped(), 3); });
  passed("when every request is dropped, the message comes after the two retries");
} finally { await b?.close(); server.kill(); }
