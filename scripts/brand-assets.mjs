/** Purpose-designed editorial share graphics, separate from website screenshots. */
import fs from "node:fs";
import path from "node:path";
import { createServer } from "vite";
import { chromium } from "playwright";
const vite = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
});
const browser = await chromium.launch({
  executablePath: "/usr/bin/google-chrome",
  args: ["--no-sandbox"],
});
const data = (file, type) =>
  `data:${type};base64,${fs.readFileSync(file).toString("base64")}`;
const esc = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
try {
  const { sharingPages } = await vite.ssrLoadModule("/src/data/metadata.ts");
  const lib = JSON.parse(fs.readFileSync("docs/source/library.json", "utf8"));
  const weave = lib.weave.replace(/fill="#FFFFFF"/g, 'fill="currentColor"');
  const serif = data(
      "public/fonts/cormorant-garamond-normal.woff2",
      "font/woff2",
    ),
    sans = data("public/fonts/manrope-normal.woff2", "font/woff2");
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  fs.mkdirSync("public/images/social", { recursive: true });
  for (const p of sharingPages) {
    const dark = ["books", "passport", "conference", "membership"].includes(
      p.id,
    );
    let art = weave;
    if (p.id === "home" || p.id === "voices")
      art = `<img class="photograph" src="${data("public/images/" + (p.id === "home" ? "hero.webp" : "community.webp"), "image/webp")}" alt="">`;
    if (p.id === "books")
      art = [1, 21, 81]
        .map(
          (n, i) =>
            `<img class="book book-${i}" src="${data(n === 1 ? "public/images/book-one-original.jpg" : `public/images/covers/${String(n).padStart(3, "0")}.jpg`, "image/jpeg")}" alt="">`,
        )
        .join("");
    if (p.id === "passport")
      art = `<div class="passport"><span class="small-brand">SHE.AI</span>${weave}<small>GLOBAL ENTREPRENEURSHIP</small><strong>Passport</strong><em>AI Mastery and Influence</em></div>`;
    await page.setContent(
      `<!doctype html><html><head><style>@font-face{font-family:Cormorant;src:url('${serif}')}@font-face{font-family:Manrope;src:url('${sans}')}*{box-sizing:border-box}body{margin:0;color:${dark ? "#faf7f1" : "#201a34"};background:${p.id === "girls" ? "#e9ebd9" : p.id === "high-tea" ? "#e7dccb" : dark ? "#201a34" : "#faf7f1"};font-family:Manrope}main{width:1200px;height:630px;padding:52px 60px;position:relative;overflow:hidden}.brand{display:flex;align-items:center;gap:22px;position:relative;z-index:2}.brand>span{font:46px Cormorant;letter-spacing:-2px}.brand>small{border-left:1px solid #bba98d;padding-left:20px;font-size:10px;line-height:1.7;letter-spacing:.12em}h1{position:relative;z-index:2;font:400 ${p.id === "partnerships" ? 75 : p.id === "voices" ? 77 : 88}px/.98 Cormorant;letter-spacing:-.025em;margin:66px 0 25px;max-width:770px}p{position:relative;z-index:2;font-size:18px;line-height:1.6;max-width:650px;margin:0}.status{position:absolute;z-index:2;bottom:46px;left:60px;font-size:10px;letter-spacing:.12em;max-width:1000px}.art{position:absolute;right:35px;top:170px;width:370px;height:370px;color:${dark ? "#d9ac65" : "#7c658a"};opacity:.17}.art>svg{width:100%;height:100%}.art .photograph{position:absolute;width:450px;height:630px;object-fit:cover;top:-170px;right:-35px;object-position:${p.id === "home" ? "82%" : "52%"} center}.home .art,.voices .art,.books .art,.passport .art{opacity:1}.home h1,.voices h1{max-width:680px}.home p,.voices p{max-width:600px}.home .status,.voices .status{max-width:600px}.book{position:absolute;width:165px;height:248px;object-fit:cover;box-shadow:8px 10px 25px #0004;top:50px}.book-0{left:-8px;transform:rotate(-8deg);z-index:3}.book-1{left:100px;top:70px;transform:rotate(3deg);z-index:2}.book-2{left:210px;top:30px;transform:rotate(10deg)}.books h1,.passport h1{max-width:650px}.books p,.passport p{max-width:590px}.passport .art{right:40px;top:235px;width:370px;height:250px;transform:rotate(-7deg)}.passport .passport{height:100%;border:1px solid #d9ac6566;border-radius:12px;background:#0e0b24;padding:28px;position:relative;overflow:hidden}.passport .small-brand{font:27px Cormorant;color:#d9ac65;display:block}.passport .passport svg{position:absolute;width:270px;right:-100px;top:-25px;opacity:.12}.passport .passport small{font-size:9px;letter-spacing:.15em;display:block;margin-top:38px;color:#faf7f1}.passport .passport strong{display:block;font:50px Cormorant;color:#faf7f1}.passport .passport em{display:block;font:italic 16px Cormorant;text-align:right;border-top:1px solid #d9ac6570;margin-top:12px;padding-top:8px;color:#d9ac65}.photo-credit{position:absolute;bottom:16px;right:18px;color:#fff;font-size:8px;letter-spacing:.08em;text-shadow:0 1px 3px #201a34}.rule{position:absolute;left:60px;right:60px;top:133px;height:1px;background:#a58e6b66}.girls .art{transform:rotate(18deg);opacity:.12}.high-tea .art{color:#8f6946;opacity:.1}.membership .art{color:#d9ac65;opacity:.12}</style></head><body><main class="${p.id}"><div class="brand"><span>SHE.AI</span><small>GLOBAL WOMEN’S<br>AI ACADEMY</small></div><div class="rule"></div><h1>${p.headline.map(esc).join("<br>")}</h1><p>${esc(p.message)}</p><div class="art">${art}</div><div class="status">${esc(p.status)}</div>${["home", "voices"].includes(p.id) ? '<div class="photo-credit">CONCEPTUAL CAMPAIGN IMAGERY</div>' : ""}</main></body></html>`,
    );
    await page.evaluate(() => document.fonts.ready);
    await page
      .locator("img")
      .evaluateAll((images) =>
        Promise.all(images.map((i) => i.decode().catch(() => {}))),
      );
    await page.screenshot({
      path: `public/images/social/${p.id}.jpg`,
      type: "jpeg",
      quality: 88,
    });
    console.log("Sharing artwork", p.id);
  }
  const svg = data("public/favicon.svg", "image/svg+xml");
  for (const [name, size] of [
    ["favicon-32.png", 32],
    ["apple-touch-icon.png", 180],
    ["icon-192.png", 192],
    ["icon-512.png", 512],
  ]) {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(
      `<style>body{margin:0}img{display:block;width:100%;height:100%}</style><img src="${svg}">`,
    );
    await page.locator("img").evaluate((i) => i.decode());
    await page.screenshot({ path: path.join("public", name) });
  }
} finally {
  await browser.close();
  await vite.close();
}
