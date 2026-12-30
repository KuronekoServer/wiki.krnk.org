// Generate read-only exports alongside the pages that Starlight actually built.
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";
import { readUptimeSpec, uptimePages } from "../src/lib/uptime-openapi.mjs";
import { renderReference } from "../src/lib/uptime-reference.mjs";

const source = fileURLToPath(new URL("../src/content/docs/", import.meta.url));
const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const site = "https://wiki.krnk.org";
const locales = ["ja", "en", "ko", "zh-hans", "zh-hant"];
const groups = new Map(locales.map((locale) => [locale, []]));

// The CDN can omit the charset. Mark standalone text files as UTF-8 without
// adding a BOM to JSON or between articles in the combined document.
function writeText(file, text) {
  writeFileSync(file, "\uFEFF" + text, "utf8");
}

function exportDoc(locale, path, title, description, body) {
  const markdown = "# " + title + "\n\n" + site + path + "\n\n" + body + "\n";
  writeText(join(dist, path, "index.md"), markdown);
  (groups.get(locale) ?? groups.get("ja")).push({ title, description, path, markdown });
}

for (const file of readdirSync(source, { recursive: true }).sort()) {
  if (!file.endsWith(".md") || file.split(sep).some((part) => part.startsWith("_"))) continue;
  const slug = file.split(sep).join("/").slice(0, -3).replace(/(^|\/)index$/, "");
  const path = slug ? "/" + slug + "/" : "/";
  if (!existsSync(join(dist, path, "index.html"))) continue;

  const raw = readFileSync(join(source, file), "utf8").replace(/\r\n/g, "\n");
  const header = /^---\n([\s\S]*?)\n---\n/.exec(raw);
  if (!header) throw new Error("Missing frontmatter: " + file);
  const { title, description, draft, pagefind } = parse(header[1]);
  if (draft || pagefind === false) continue;

  const body = raw.slice(header[0].length)
    .replace(/^# .+$/m, (heading) => heading.trim() === "# " + title ? "" : heading)
    .replace(/\]\(\/(?!\/)/g, "](" + site + "/")
    .trim();
  exportDoc(slug.split("/")[0], path, title, description, body);
}

const uptimeSpec = readUptimeSpec();
for (const page of uptimePages(uptimeSpec)) {
  if (!existsSync(join(dist, page.path, "index.html"))) throw new Error(`Missing generated page: ${page.path}`);
  const { html } = renderReference(uptimeSpec, page, { site });
  exportDoc(page.locale, page.path, page.title, page.description, html);
}

for (const [locale, docs] of groups) {
  if (!docs.length) throw new Error("No public documents for " + locale);
  const dir = join(dist, locale === "ja" ? "" : locale);
  const index = [
    "# KuronekoServer Wiki (" + locale + ")",
    "",
    "## Documents",
    "",
    ...docs.map(({ title, path, description }) =>
      "- [" + title + "](" + site + path + "index.md)" + (description ? ": " + description : "")),
    "",
    "## Optional",
    "",
    ...locales.map((lang) => {
      const prefix = lang === "ja" ? "/" : "/" + lang + "/";
      return "- [" + lang + "](" + site + prefix + (lang === locale ? "llms-full.txt" : "llms.txt") + ")";
    }),
    "",
  ];
  writeText(join(dir, "llms.txt"), index.join("\n"));
  writeText(join(dir, "llms-full.txt"), docs.map((doc) => doc.markdown).join("\n---\n\n"));
  writeFileSync(join(dir, "docs.json"), JSON.stringify(docs));
  console.log(locale + ": " + docs.length + " public documents");
}
