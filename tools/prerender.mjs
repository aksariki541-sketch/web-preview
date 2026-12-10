#!/usr/bin/env node
/**
 * tools/prerender.mjs
 * ---------------------------------------------------------------------------
 * Prerender isi halaman portfolio ke dalam index.html supaya bisa dibaca oleh
 * crawler mesin pencari (Googlebot, Bingbot, DuckDuckBot, bot WhatsApp/Telegram)
 * TANPA harus menjalankan JavaScript.
 *
 * Cara kerja:
 *   1. index.html dibaca sebagai template.
 *   2. teks.js + script.js dijalankan di dalam DOM virtual (jsdom).
 *   3. DOM hasil render diserialisasi kembali menjadi index.html, sekaligus
 *      menyinkronkan URL ItemList JSON-LD dengan TEKS.projects.items.
 *   4. Versi aset (?v=...) diperbarui otomatis dari hash isi file, sehingga
 *      header cache "immutable" di vercel.json tidak pernah menyajikan file basi.
 *
 * Skrip ini idempoten — dijalankan berkali-kali hasilnya identik, karena
 * script.js selalu menulis ulang isi header/main/footer dari data teks.js.
 *
 * Gunakan:  npm run build:seo
 *           npm run check:seo   (audit hasilnya)
 * ---------------------------------------------------------------------------
 */

import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (name) => readFileSync(join(ROOT, name), "utf8");

const SITE_URL = "https://protofolioriki.my.id";

const template = read("index.html");
const teksCode = read("teks.js");
const scriptCode = read("script.js");
const styleCode = read("style.css");
const scrollcraftCode = read("scrollcraft.js");
const scrollcraftCssCode = read("scrollcraft.css");
const scrollcraftPageCssCode = read("scrollcraft-page.css");
const scrollcraftInitCode = read("scrollcraft-init.js");
const lanyardCode = existsSync(join(ROOT, "lanyard.js")) ? read("lanyard.js") : "";
const altimeterCode = existsSync(join(ROOT, "altimeter.js")) ? read("altimeter.js") : "";
const livingCode = existsSync(join(ROOT, "scrollcraft-living.js")) ? read("scrollcraft-living.js") : "";

/* ------------------------------------------------------------------------ *
 * 1. Jalankan situs di dalam DOM virtual
 * ------------------------------------------------------------------------ */
const dom = new JSDOM(template, {
  url: `${SITE_URL}/`,
  referrer: `${SITE_URL}/`,
  runScripts: "dangerously",
  pretendToBeVisual: true,
  contentType: "text/html",
});

const { window } = dom;

// jsdom tidak menyediakan IntersectionObserver. script.js sudah memakai
// feature-detection ("IntersectionObserver" in window), jadi animasi reveal
// memang sengaja tidak ikut ter-prerender — itu yang kita inginkan.
const errors = [];
window.addEventListener("error", (e) => errors.push(e.error || e.message));

window.eval(teksCode);
window.eval(scriptCode);

// Beri waktu timer internal (splash dsb.) lalu hentikan agar tidak ikut tercetak.
await new Promise((resolve) => window.setTimeout(resolve, 100));

if (errors.length) {
  console.warn(`[prerender] ${errors.length} error saat menjalankan skrip:`);
  for (const err of errors) console.warn("  -", String(err).split("\n")[0]);
}

const document = window.document;

/* ------------------------------------------------------------------------ *
 * 2. Bersihkan artefak runtime jsdom agar HTML statis rapi & benar
 * ------------------------------------------------------------------------ */

// a) jsdom mengembalikan matchMedia().matches = undefined, sehingga
//    script.js menulis aria-checked="undefined". Di browser asli nilainya
//    boolean. Kita normalkan ke kondisi awal (tema terang).
for (const el of document.querySelectorAll("[aria-checked]")) {
  if (el.getAttribute("aria-checked") === "undefined") el.setAttribute("aria-checked", "false");
}
for (const el of document.querySelectorAll("*")) {
  for (const attr of [...el.attributes]) {
    if (attr.value === "undefined" || attr.value === "null") el.removeAttribute(attr.name);
  }
}
for (const el of document.querySelectorAll('[role="switch"]:not([aria-checked])')) {
  el.setAttribute("aria-checked", "false");
}

// b) Kembalikan splash ke keadaan awal (01%, bar kosong) — animasinya
//    dijalankan ulang oleh script.js di browser.
const splash = document.getElementById("site-splash");
if (splash) {
  splash.classList.remove("is-done");
  const percent = document.getElementById("splash-percent");
  if (percent) percent.textContent = "01%";
  const fill = document.getElementById("splash-fill");
  if (fill) fill.removeAttribute("style");
}

// c) Hapus style inline sisa perhitungan scroll (nilainya 0 di jsdom).
document.getElementById("scroll-progress")?.removeAttribute("style");
document.getElementById("back-top")?.classList.remove("visible");
document.documentElement.classList.remove("theme-changing");

// d) Pastikan tidak ada kelas animasi yang ikut tercetak — tanpa JS,
//    konten harus langsung terlihat.
for (const el of document.querySelectorAll(".motion-pending")) {
  el.classList.remove("motion-pending");
}

// e) Tandai bahwa halaman ini sudah di-prerender.
document.documentElement.setAttribute("data-prerendered", "true");

// f) Sinkronkan URL ItemList di JSON-LD dari TEKS.projects.items yang sama
//    dengan kartu proyek. Sebelumnya blok JSON-LD di <head> tidak disentuh
//    prerender, sehingga mengganti domain di teks.js membuat kartu proyek baru
//    tetapi structured data ItemList tetap menunjuk domain lama yang mati.
try {
  const projectItems = window.TEKS?.projects?.items ?? [];
  const norm = (s) => String(s ?? "").trim().toLowerCase();
  const today = new Date().toISOString().slice(0, 10);
  for (const block of document.querySelectorAll('script[type="application/ld+json"]')) {
    const data = JSON.parse(block.textContent);
    const nodes = data["@graph"] ?? [data];
    let touched = false;
    for (const node of nodes) {
      if (node?.["@type"] !== "ItemList" || !Array.isArray(node.itemListElement)) continue;
      for (const item of node.itemListElement) {
        const head = norm(String(item?.name || "").split("—")[0]);
        if (!head) continue;
        const proj = projectItems.find((p) => {
          const title = norm(p?.title);
          const titleHead = norm(String(p?.title || "").split(":")[0]);
          return title === head || titleHead === head || title.startsWith(head + " ") || head.startsWith(titleHead + " ");
        });
        if (proj && typeof proj.href === "string" && proj.href && item.url !== proj.href) {
          item.url = proj.href;
          touched = true;
        }
      }
    }
    if (touched) {
      for (const node of nodes) {
        if (node?.["@type"] === "ProfilePage" && "dateModified" in node) node.dateModified = today;
      }
      block.textContent = "\n" + JSON.stringify(data, null, 2) + "\n  ";
    }
  }
} catch (err) {
  console.error("[prerender] GAGAL menyinkronkan JSON-LD ItemList:", err.message);
  process.exit(1);
}


/* ------------------------------------------------------------------------ *
 * 3. Verifikasi bahwa render benar-benar menghasilkan konten
 * ------------------------------------------------------------------------ */
const main = document.getElementById("home");
const header = document.getElementById("site-header");
const footer = document.getElementById("site-footer");
const wordCount = (main?.textContent ?? "").replace(/\s+/g, " ").trim().split(" ").length;

if (!main || !header || !footer) {
  console.error("[prerender] GAGAL: #home / #site-header / #site-footer tidak ditemukan.");
  process.exit(1);
}
if (wordCount < 150) {
  console.error(`[prerender] GAGAL: konten <main> hanya ${wordCount} kata. index.html tidak diubah.`);
  console.error("             Periksa teks.js dan script.js terlebih dahulu.");
  process.exit(1);
}

/* ------------------------------------------------------------------------ *
 * 4. Serialisasi + cache-busting
 * ------------------------------------------------------------------------ */
let output = dom.serialize();

// vercel.json memberi CSS/JS header "immutable, max-age=31536000", jadi
// URL-nya HARUS berubah setiap kali isinya berubah.
const assetVersion = createHash("sha1")
  .update(teksCode)
  .update(scriptCode)
  .update(styleCode)
  .update(scrollcraftCode)
  .update(scrollcraftCssCode)
  .update(scrollcraftPageCssCode)
  .update(scrollcraftInitCode)
  .update(lanyardCode)
  .update(altimeterCode)
  .update(livingCode)
  .digest("hex")
  .slice(0, 10);

output = output.replace(/\?v=[A-Za-z0-9]+/g, `?v=${assetVersion}`);

writeFileSync(join(ROOT, "index.html"), output, "utf8");

/* ------------------------------------------------------------------------ *
 * 4b. Segarkan <lastmod> di sitemap.xml
 *     lastmod yang basi membuat Google kurang mempercayai sitemap.
 * ------------------------------------------------------------------------ */
const sitemapPath = join(ROOT, "sitemap.xml");
if (existsSync(sitemapPath)) {
  const today = new Date().toISOString().slice(0, 10);
  const sitemap = readFileSync(sitemapPath, "utf8");
  const updated = sitemap.replace(/<lastmod>[^<]*<\/lastmod>/g, `<lastmod>${today}</lastmod>`);
  if (updated !== sitemap) {
    writeFileSync(sitemapPath, updated, "utf8");
    console.log(`  sitemap      : lastmod -> ${today}`);
  }
}

/* ------------------------------------------------------------------------ *
 * 5. Laporan
 * ------------------------------------------------------------------------ */
const counts = {
  h1: document.querySelectorAll("h1").length,
  h2: document.querySelectorAll("h2").length,
  h3: document.querySelectorAll("h3").length,
  a: document.querySelectorAll("a[href]").length,
  img: document.querySelectorAll("img").length,
  section: document.querySelectorAll("main section").length,
};
const chars = document.body.textContent.replace(/\s+/g, " ").trim().length;

console.log("[prerender] index.html berhasil diperbarui.");
console.log(`  versi aset   : v=${assetVersion}`);
console.log(`  judul        : ${document.title}`);
console.log(`  elemen       : ${JSON.stringify(counts)}`);
console.log(`  teks terlihat: ${chars} karakter (~${wordCount} kata di <main>)`);
console.log(`  ukuran file  : ${(Buffer.byteLength(output) / 1024).toFixed(1)} KB`);
window.close();
