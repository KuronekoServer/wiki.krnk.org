import { readFileSync } from "node:fs";
import { parse } from "yaml";
import { tagLabel, uptimeCopy } from "./uptime-copy.mjs";

export const uptimeSpecFile = new URL("../data/uptime-openapi.yaml", import.meta.url);
export const uptimeSpecPath = "/services/uptime/api/openapi.yaml";
export const uptimeLocales = Object.keys(uptimeCopy);
export const uptimeOverviewPath = (locale) => `${locale === "ja" ? "" : `/${locale}`}/services/uptime/`;
export const uptimeApiPath = (locale, slug) => `${uptimeOverviewPath(locale)}api/${slug ? `${slug}/` : ""}`;

const methods = new Set(["get", "put", "post", "delete", "options", "head", "patch", "trace"]);
const tagSlug = (tag) => tag.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function readUptimeSpec() {
  return parse(readFileSync(uptimeSpecFile, "utf8"));
}

export function resolveRef(spec, value) {
  const visited = new Set();
  while (value?.$ref?.startsWith("#/")) {
    const ref = value.$ref;
    if (visited.has(ref)) return value;
    visited.add(ref);
    const target = ref.slice(2).split("/").reduce((node, key) => node?.[key.replace(/~1/g, "/").replace(/~0/g, "~")], spec);
    if (target === undefined) throw new Error(`Unresolved Uptime OpenAPI reference ${ref}`);
    const { $ref, ...siblings } = value;
    value = Object.keys(siblings).length ? { ...target, ...siblings } : target;
  }
  return value;
}

export function uptimeGroups(spec) {
  const groups = new Map();
  const ids = new Set();
  for (const [path, item] of Object.entries(spec.paths)) {
    for (const [method, operation] of Object.entries(item)) {
      if (!methods.has(method)) continue;
      const { operationId, tags: [tag] = [] } = operation;
      if (!operationId || !tag || ids.has(operationId)) {
        throw new Error(`Missing tag or missing/duplicate operationId for ${method} ${path}`);
      }
      ids.add(operationId);
      if (!groups.has(tag)) groups.set(tag, { tag, slug: tagSlug(tag), operations: [] });
      const params = [...new Map([...(item.parameters ?? []), ...(operation.parameters ?? [])]
        .map((param) => resolveRef(spec, param)).map((param) => [`${param.in}/${param.name}`, param])).values()];
      const url = (operation.servers ?? item.servers ?? spec.servers)[0].url;
      groups.get(tag).operations.push({ operation, method: method.toUpperCase(), path, params, url });
    }
  }
  const sorted = [...groups.values()].sort((a, b) => a.slug.localeCompare(b.slug, "en"));
  if (sorted.some(({ slug }, index) => !slug || slug === sorted[index - 1]?.slug)) {
    throw new Error("Missing or duplicate Uptime API tag slug");
  }
  return sorted;
}

export function uptimePages(spec) {
  const groups = uptimeGroups(spec);
  return uptimeLocales.flatMap((locale) => {
    const path = uptimeApiPath(locale);
    const m = uptimeCopy[locale];
    const tags = groups.map((group) => ({
      ...group, title: tagLabel(group.tag, locale), path: uptimeApiPath(locale, group.slug),
    }));
    return [
      { locale, path, title: m.title, description: m.lead, tags, links: [uptimeOverviewPath(locale), uptimeSpecPath, ...tags.map((tag) => tag.path)] },
      ...tags.map((tag) => ({ ...tag, locale, links: [path] })),
    ];
  }).map((page) => ({ ...page, id: page.path.slice(1, -1) }));
}
