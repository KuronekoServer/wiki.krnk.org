#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import pkg from "./package.json" with { type: "json" };

const site = "https://wiki.krnk.org";
const locales = ["ja", "en", "ko", "zh-hans", "zh-hant"];
const language = z.enum(locales).default("ja");
const server = new McpServer({ name: pkg.name, version: pkg.version });
const cache = new Map();

async function documents(lang) {
  const cached = cache.get(lang);
  if (cached && Date.now() < cached.expires) return cached.docs;

  const file = lang === "ja" ? "docs.json" : lang + "/docs.json";
  let docs;
  if (process.argv.includes("--local")) {
    docs = JSON.parse(await readFile(new URL("../dist/" + file, import.meta.url), "utf8"));
  } else {
    const response = await fetch(site + "/" + file, {
      redirect: "error",
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) throw new Error("Wiki HTTP " + response.status);
    docs = await response.json();
  }
  if (!Array.isArray(docs) || !docs.length) throw new Error("Invalid Wiki index");
  cache.set(lang, { docs, expires: Date.now() + 5 * 60_000 });
  return docs;
}

const text = (value) => ({ content: [{ type: "text", text: value }] });
const summary = ({ title, description, path }) => ({ title, description, url: site + path });
const normalize = (value) => value.normalize("NFKC").toLowerCase();
const annotations = { readOnlyHint: true, destructiveHint: false };

server.registerTool("list_documents", {
  description: "List KuronekoServer Wiki articles in one language, optionally under a URL path.",
  inputSchema: { language, prefix: z.string().default("/") },
  annotations,
}, async ({ language, prefix }) => {
  const docs = await documents(language);
  return text(JSON.stringify(docs.filter((doc) => doc.path.startsWith(prefix)).map(summary)));
});

server.registerTool("search_docs", {
  description: "Search the KuronekoServer Wiki. Use space-separated keywords, all must match.",
  inputSchema: {
    language,
    query: z.string().trim().min(1).max(256),
    limit: z.number().int().min(1).max(20).default(5),
  },
  annotations,
}, async ({ language, query, limit }) => {
  const terms = normalize(query).split(/\s+/);
  const matches = [];
  for (const doc of await documents(language)) {
    const title = normalize(doc.title);
    const description = normalize(doc.description ?? "");
    const body = normalize(doc.markdown);
    const scores = terms.map((term) => title.includes(term) ? 8 :
      description.includes(term) ? 4 : body.includes(term) ? 1 : 0);
    if (scores.includes(0)) continue;
    matches.push({ doc, score: scores.reduce((a, b) => a + b, 0) });
  }
  matches.sort((a, b) => b.score - a.score);
  return text(JSON.stringify(matches.slice(0, limit).map(({ doc }) => summary(doc))));
});

server.registerTool("get_document", {
  description: "Read the full Markdown of an article using the Wiki URL returned by search_docs or list_documents.",
  inputSchema: { url: z.string().max(2048) },
  annotations,
}, async ({ url }) => {
  const path = url.startsWith(site + "/") ? url.slice(site.length) : url;
  if (!path.startsWith("/") || path.startsWith("//")) {
    return { ...text("Expected a KuronekoServer Wiki URL or path."), isError: true };
  }
  const locale = path.split("/")[1];
  const docs = await documents(locales.includes(locale) ? locale : "ja");
  const doc = docs.find((doc) => doc.path === path);
  return doc ? text(doc.markdown) : { ...text("Article not found."), isError: true };
});

await server.connect(new StdioServerTransport());
