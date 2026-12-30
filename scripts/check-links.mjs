// @ts-check
/**
 * src/content/docs 内の内部リンク(/... 形式)が実在ルートを指しているか検証する。
 * Starlight の i18n フォールバック(未翻訳ページは ja の内容で生成される)も考慮する。
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { readUptimeSpec, uptimePages, uptimeSpecPath } from "../src/lib/uptime-openapi.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DOCS = path.join(ROOT, "src", "content", "docs");
const PUBLIC = path.join(ROOT, "public");
const LOCALES = ["en", "ko", "zh-hans", "zh-hant"];

/** @param {string} dir @param {string} [base] @returns {string[]} */
function walk(dir, base = "") {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = base ? `${base}/${e.name}` : e.name;
    if (e.isDirectory()) out.push(...walk(path.join(dir, e.name), rel));
    else if (e.name.endsWith(".md")) out.push(rel);
  }
  return out;
}

/** @param {string} rel */
function classify(rel) {
  let segs = rel.replace(/\.md$/, "").split("/");
  let locale = "ja";
  if (LOCALES.includes(segs[0])) {
    locale = segs[0];
    segs = segs.slice(1);
  }
  if (segs[segs.length - 1] === "index") segs = segs.slice(0, -1);
  return { locale, page: segs.join("/") }; // home は ''
}

const all = walk(DOCS);
const pageSet = Object.fromEntries(
  ["ja", ...LOCALES].map((locale) => [locale, new Set()]),
);
for (const rel of all) {
  const { locale, page } = classify(rel);
  pageSet[locale].add(page);
}
const generated = uptimePages(readUptimeSpec());
for (const entry of generated) {
  const { locale, page } = classify(`${entry.id}.md`);
  pageSet[locale].add(page);
}

/** ルート文字列が有効か (loc 内に存在 or ja にあってフォールバック)
 * @param {string} loc
 * @param {string} page
 */
function routeValid(loc, page) {
  if (loc === "ja" && `/${page}` === uptimeSpecPath) {
    return fs.existsSync(path.join(ROOT, "src", "pages", `${page}.js`));
  }
  const asset = path.resolve(PUBLIC, page);
  if (
    loc === "ja" &&
    asset.startsWith(PUBLIC + path.sep) &&
    fs.existsSync(asset) &&
    fs.statSync(asset).isFile()
  )
    return true;
  if (loc === "ja") return pageSet.ja.has(page);
  return pageSet[loc].has(page) || pageSet.ja.has(page);
}

const broken = [];
let total = 0;
/** @param {string} from @param {string} href */
function check(from, href) {
  const pathname = href.split("#")[0];
  if (!pathname) return;
  total++;
  const segments = pathname.split("/").filter(Boolean);
  const loc = LOCALES.includes(segments[0]) ? segments.shift() : "ja";
  if (!routeValid(loc ?? "ja", segments.join("/"))) broken.push({ from, href });
}

for (const rel of all) {
  const txt = fs.readFileSync(path.join(DOCS, rel), "utf8");
  for (const [, href] of txt.matchAll(/\[[^\]]*\]\((\/[^)\s]*)\)/g)) check(rel, href);
}
for (const entry of generated) {
  for (const href of entry.links) check(entry.path, href);
}

console.log(`内部リンク総数(絶対パス): ${total}`);
console.log(`リンク切れ: ${broken.length}`);
for (const b of broken) console.log(`  ✗ [${b.from}] -> ${b.href}`);
process.exit(broken.length ? 1 : 0);
