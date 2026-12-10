#!/usr/bin/env node
/**
 * tools/audit.mjs
 * ---------------------------------------------------------------------------
 * Pemeriksaan SEO mandiri untuk index.html. Jalankan setelah `npm run build:seo`:
 *
 *     npm run check:seo
 *
 * Tidak mengubah apa pun — hanya melaporkan lulus/gagal.
 * ---------------------------------------------------------------------------
 */

import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://protofolioriki.my.id";

const html = readFileSync(join(ROOT, "index.html"), "utf8");
const dom = new JSDOM(html, { url: `${SITE}/` });
const doc = dom.window.document;

const results = [];
const check = (ok, label, detail = "") => results.push({ ok, label, detail });
const warn = (label, detail = "") => results.push({ ok: null, label, detail });

/* --- 1. Dasar ------------------------------------------------------------ */
check(
  doc.documentElement.getAttribute("lang") === "id",
  "Atribut lang=\"id\" pada <html>"
);
check(!!doc.querySelector('meta[charset="utf-8"], meta[charset="UTF-8"]'), "Meta charset utf-8");
check(!!doc.querySelector('meta[name="viewport"]'), "Meta viewport (mobile-friendly)");

/* --- 2. Judul & deskripsi ------------------------------------------------ */
const title = doc.title.trim();
check(title.length > 0, "<title> terisi", `"${title}"`);
check(
  title.length >= 20 && title.length <= 60,
  `Panjang judul 20–60 karakter (sekarang ${title.length})`,
  title.length > 60 ? "Google akan memotong judul di hasil pencarian" : ""
);
check(/riki/i.test(title) && /aksa/i.test(title), "Judul memuat nama \"Riki Aksa\"");

const desc = doc.querySelector('meta[name="description"]')?.getAttribute("content")?.trim() ?? "";
check(desc.length > 0, "Meta description terisi");
check(
  desc.length >= 80 && desc.length <= 160,
  `Panjang deskripsi 80–160 karakter (sekarang ${desc.length})`
);

const robots = doc.querySelector('meta[name="robots"]')?.getAttribute("content") ?? "";
check(/index/.test(robots) && !/noindex/.test(robots), "Meta robots mengizinkan indexing", robots);

/* --- 3. Canonical & OG --------------------------------------------------- */
const canonical = doc.querySelector('link[rel="canonical"]')?.getAttribute("href");
check(canonical === `${SITE}/`, "Canonical URL benar", String(canonical));

for (const prop of ["og:title", "og:description", "og:image", "og:url", "og:type", "og:site_name"]) {
  const el = doc.querySelector(`meta[property="${prop}"]`);
  check(!!el?.getAttribute("content"), `Open Graph ${prop}`);
}
check(!!doc.querySelector('meta[name="twitter:card"]'), "Twitter card");

const ogImage = doc.querySelector('meta[property="og:image"]')?.getAttribute("content") ?? "";
if (ogImage.startsWith(SITE)) {
  const local = join(ROOT, ogImage.replace(SITE + "/", ""));
  check(existsSync(local), "File og:image benar-benar ada", ogImage);
  if (existsSync(local)) {
    const kb = statSync(local).size / 1024;
    check(kb <= 600, `Ukuran og:image wajar (${kb.toFixed(0)} KB, maks 600 KB)`);
  }
}

/* --- 4. Prerender / konten tanpa JavaScript ------------------------------ */
const prerendered = doc.documentElement.hasAttribute("data-prerendered");
check(prerendered, "index.html sudah di-prerender (data-prerendered)",
  prerendered ? "" : "Jalankan: npm run build:seo");

const mainText = doc.querySelector("#home")?.textContent.replace(/\s+/g, " ").trim() ?? "";
check(
  mainText.length > 600,
  `Konten <main> terbaca tanpa JS (${mainText.length} karakter)`,
  mainText.length > 600 ? "" : "Crawler non-JS (Bing, sebagian bot sosmed) akan melihat halaman kosong"
);

/* --- 5. Struktur heading ------------------------------------------------- */
const h1 = doc.querySelectorAll("h1");
check(h1.length === 1, `Tepat satu <h1> (ditemukan ${h1.length})`, h1[0]?.textContent.trim());
const h2 = doc.querySelectorAll("h2");
check(h2.length >= 3, `Ada <h2> untuk tiap bagian (${h2.length} buah)`);
check(doc.querySelectorAll("h3").length > 0, "Ada <h3> untuk judul proyek");

/* --- 6. Tautan & gambar -------------------------------------------------- */
const links = [...doc.querySelectorAll("a[href]")];
check(links.length >= 8, `Tautan yang bisa dirayapi (${links.length} buah)`);

const internalHash = links.filter((a) => a.getAttribute("href").startsWith("#"));
check(internalHash.length >= 5, `Tautan navigasi internal (${internalHash.length} buah)`);
for (const a of internalHash) {
  const id = a.getAttribute("href").slice(1);
  if (id && !doc.getElementById(id)) warn(`Anchor #${id} tidak memiliki target di halaman`);
}

const external = links.filter((a) => /^https?:/.test(a.getAttribute("href")));
check(external.length >= 4, `Tautan keluar / profil sosial (${external.length} buah)`);

const imgs = [...doc.querySelectorAll("img")];
check(imgs.length > 0, `Gambar pada konten (${imgs.length} buah)`);
const noAlt = imgs.filter((i) => !i.hasAttribute("alt"));
check(noAlt.length === 0, `Semua <img> punya atribut alt (${noAlt.length} tanpa alt)`);
const noDim = imgs.filter((i) => !i.hasAttribute("width") || !i.hasAttribute("height"));
check(noDim.length === 0, `Semua <img> punya width & height (${noDim.length} tanpa dimensi)`,
  noDim.length ? "Tanpa dimensi, browser tidak bisa menyisihkan ruang -> CLS naik" : "");

/* --- 7. Structured data -------------------------------------------------- */
const ldBlocks = [...doc.querySelectorAll('script[type="application/ld+json"]')];
check(ldBlocks.length >= 1, `JSON-LD terpasang (${ldBlocks.length} blok)`);
const parsedLdNodes = [];
for (const block of ldBlocks) {
  try {
    const data = JSON.parse(block.textContent);
    const types = (data["@graph"] ?? [data]).map((n) => n["@type"]).join(", ");
    check(true, "JSON-LD valid & bisa diparse", types);
    parsedLdNodes.push(...(data["@graph"] ?? [data]));
  } catch (err) {
    check(false, "JSON-LD valid & bisa diparse", err.message);
  }
}

// ItemList JSON-LD harus menunjuk URL yang sama dengan tautan proyek hasil
// prerender (bukan domain lama/mati yang tertinggal di <head> statis).
const normLd = (s) => String(s ?? "").trim().toLowerCase();
const ldLinkSources = [
  ...[...doc.querySelectorAll("#projects a.project-card[href]")].map((c) => ({
    head: normLd(c.querySelector(".project-title")?.textContent),
    altHead: normLd((c.querySelector(".project-title")?.textContent || "").split(":")[0]),
    url: c.getAttribute("href"),
  })),
  ...[...doc.querySelectorAll('#christy a[href]')].map((a) => ({
    head: "christy md",
    altHead: "christy md",
    url: a.getAttribute("href"),
    prefer: /github\.com\/[^/]+\/christy-md$/.test(a.getAttribute("href") || ""),
  })),
];
const ldItems = parsedLdNodes
  .filter((n) => n?.["@type"] === "ItemList" && Array.isArray(n.itemListElement))
  .flatMap((n) => n.itemListElement);
const ldSync = ldItems.map((item) => {
  const head = normLd(String(item?.name || "").split("—")[0]);
  const cands = ldLinkSources.filter((l) => l.head === head || l.altHead === head);
  const chosen = cands.find((l) => l.prefer) ?? cands[0];
  return { name: item?.name, ok: !!chosen && item?.url === chosen.url, actual: item?.url, expected: chosen?.url };
});
check(
  ldItems.length >= 5 && ldSync.every((x) => x.ok),
  `JSON-LD ItemList URL sinkron dengan tautan proyek prerender (${ldSync.filter((x) => x.ok).length}/${ldItems.length})`,
  ldSync.filter((x) => !x.ok).map((x) => `${x.name}: ${x.actual} != ${x.expected}`).join("; ")
);

/* --- 8. Ikon / manifest -------------------------------------------------- */
check(existsSync(join(ROOT, "site.webmanifest")), "site.webmanifest ada");
check(existsSync(join(ROOT, "favicon.ico")), "favicon.ico ada (dipakai banyak crawler)");
const manifest = existsSync(join(ROOT, "site.webmanifest"))
  ? JSON.parse(readFileSync(join(ROOT, "site.webmanifest"), "utf8"))
  : null;
if (manifest) check(!!manifest.description, "Manifest punya deskripsi");

/* --- 9. robots.txt & sitemap.xml ----------------------------------------- */
if (existsSync(join(ROOT, "robots.txt"))) {
  const r = readFileSync(join(ROOT, "robots.txt"), "utf8");
  check(/Sitemap:\s*https:\/\/protofolioriki\.my\.id\/sitemap\.xml/i.test(r), "robots.txt menunjuk sitemap");
  check(!/Disallow:\s*\/\s*$/m.test(r), "robots.txt tidak memblokir seluruh situs");
} else check(false, "robots.txt ada");

if (existsSync(join(ROOT, "sitemap.xml"))) {
  const s = readFileSync(join(ROOT, "sitemap.xml"), "utf8");
  check(s.includes(`${SITE}/`), "sitemap.xml memuat URL utama");
  const lastmod = s.match(/<lastmod>([^<]+)<\/lastmod>/);
  if (lastmod) {
    const age = (Date.now() - new Date(lastmod[1]).getTime()) / 86400000;
    check(age < 400, `lastmod sitemap tidak basi (${lastmod[1]})`,
      age >= 400 ? "Perbarui <lastmod> setiap kali konten berubah" : "");
  }
} else check(false, "sitemap.xml ada");

/* --- 10. Kata kunci target ---------------------------------------------- */
const pageText = (doc.body.textContent || "").toLowerCase().replace(/\s+/g, " ");
const KEYWORDS = [
  "riki aksa",
  "riki",
  "iki",
  "vibe cod",
  "christy md",
  "bot whatsapp",
];
for (const kw of KEYWORDS) {
  const hits = pageText.split(kw).length - 1;
  check(hits > 0, `Kata kunci "${kw}" muncul di konten terlihat`, hits ? `${hits}×` : "tidak ditemukan");
}

/* --- 10b. Konten yang DIMINTA DIHAPUS tidak boleh muncul lagi ------------ */
const BANNED = [
  "pelajar smp",
  "siswa smp",
  "smp negeri 4 sigi",
  "smp 4 sigi",
  "smpn 4 sigi",
  "kabupaten sigi",
  "dolo",
  "sulawesi tengah",
];
// Pengecualian: nama PROYEK (kartu proyek + timeline) memang menyebut sekolah.
const projectZone = (doc.getElementById("projects")?.textContent || "")
  .toLowerCase().replace(/\s+/g, " ");
for (const b of BANNED) {
  const outsideProjects = pageText.split(projectZone).join(" ").split(b).length - 1;
  check(outsideProjects === 0, `Sebutan "${b}" sudah tidak ada di luar kartu proyek`,
    outsideProjects ? `${outsideProjects}× tersisa` : "");
}

const personLd = [...ldBlocks]
  .map((b) => { try { return JSON.parse(b.textContent); } catch { return null; } })
  .flat()
  .filter(Boolean)
  .flatMap((d) => d["@graph"] ?? [d])
  .find((n) => n["@type"] === "Person");
check(!!personLd, "Structured data Person ada");
if (personLd) {
  const names = [personLd.name, ...(personLd.alternateName ?? [])]
    .flat()
    .map((n) => String(n).toLowerCase());
  for (const variant of ["riki aksa", "riki", "iki", "rik", "rikiaksa"]) {
    check(names.includes(variant), `Person mengenal varian nama "${variant}"`, names.join(", "));
  }
  check((personLd.sameAs || []).length >= 3, `Person.sameAs memuat profil sosial (${(personLd.sameAs || []).length})`);
}

/* --- 11. Verifikasi Google Search Console -------------------------------- */
const gscFile = readdirSync(ROOT).find((f) => /^google[0-9a-f]{16}\.html$/.test(f));
if (gscFile) {
  check(true, "Berkas verifikasi Google Search Console ada", gscFile);
} else if (doc.querySelector('meta[name="google-site-verification"]')) {
  check(true, "Meta verifikasi Google Search Console ada");
} else {
  warn("Belum ada verifikasi Google Search Console (berkas google*.html / meta tag)");
}

/* --- 12. Ukuran HTML ----------------------------------------------------- */
const kb = Buffer.byteLength(html) / 1024;
check(kb < 250, `Ukuran index.html wajar (${kb.toFixed(1)} KB)`);

/* --- Laporan ------------------------------------------------------------- */
const failed = results.filter((r) => r.ok === false);
const passed = results.filter((r) => r.ok === true);
const warnings = results.filter((r) => r.ok === null);

console.log("\n  AUDIT SEO — protofolioriki.my.id\n");
for (const r of results) {
  const icon = r.ok === true ? "\x1b[32m✓\x1b[0m" : r.ok === false ? "\x1b[31m✗\x1b[0m" : "\x1b[33m!\x1b[0m";
  console.log(`  ${icon} ${r.label}${r.detail ? `  \x1b[2m— ${r.detail}\x1b[0m` : ""}`);
}
console.log(
  `\n  ${passed.length} lulus · ${warnings.length} peringatan · ${failed.length} gagal\n`
);

dom.window.close();
process.exit(failed.length ? 1 : 0);
