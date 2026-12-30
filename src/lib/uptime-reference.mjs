import { uptimeCopy } from "./uptime-copy.mjs";
import { resolveRef, uptimeApiPath, uptimeOverviewPath, uptimeSpecPath } from "./uptime-openapi.mjs";

const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => entities[char]);
const code = (value) => `<code>${esc(value)}</code>`;
const english = (value) => value ? `<span lang="en">${esc(value).replace(/\s+/g, " ")}</span>` : "";
const literal = (value) => typeof value === "string" ? value : JSON.stringify(value);
const link = (url, label) => `<a href="${esc(url)}">${esc(label)}</a>`;
const prose = (value) => esc(value).replace(/Authorization: Bearer YOUR_API_KEY|error\.(?:code|request_id)|Retry-After|\b429\b/g, code);
const cols = (values, tag) => values.map((value) => `<${tag}${tag === "th" ? ' scope="col"' : ""}>${value}</${tag}>`).join("");
const row = (values) => `<tr>${cols(values, "td")}</tr>`;
const table = (labels, rows) => `<table><thead><tr>${cols(labels, "th")}</tr></thead><tbody>${rows.join("")}</tbody></table>`;
const detail = (label, body) => `<details><summary>${label}</summary>${body}</details>`;

export function renderReference(spec, page, { site = "" } = {}) {
  const m = uptimeCopy[page.locale];
  const base = spec.servers[0].url;
  const api = site + uptimeApiPath(page.locale);
  const headings = [];
  const resolve = (value) => resolveRef(spec, value);
  const heading = (slug, text, method) => {
    headings.push({ depth: 2, slug, text: method ? `${method} ${text}` : text });
    return `<h2 id="${esc(slug)}"${method ? ' lang="en"' : ""}>${esc(text)}</h2>`;
  };
  const type = (input) => {
    const schema = resolve(input) ?? {};
    if (typeof schema === "boolean") return "";
    const types = [schema.type ?? (schema.properties ? "object" : "")].flat().join(" | ");
    const itemType = schema.items && (schema.items.$ref?.split("/").at(-1) ?? type(schema.items));
    return `${types}${itemType ? `<${itemType}>` : ""}${schema.format ? ` (${schema.format})` : ""}`;
  };
  const description = (input, ownDescription) => {
    const schema = resolve(input);
    const values = schema?.enum ?? (schema?.const === undefined ? [] : [schema.const]);
    return english(ownDescription ?? schema?.description) +
      (values.length ? `<div>${m.values} ${values.map((value) => code(literal(value))).join(", ")}</div>` : "") +
      (schema?.default === undefined ? "" : `<div>${code(`default = ${literal(schema.default)}`)}</div>`);
  };
  const extraFields = (schema) => schema.additionalProperties && typeof schema.additionalProperties === "object";
  const hasChildren = (schema) => schema && (schema.properties || schema.allOf || schema.anyOf || schema.oneOf || schema.if ||
    schema.items || extraFields(schema) || schema.required?.length);
  const fieldLabels = [m.name, m.type, m.required, m.description];

  function renderSchema(input, parents = new Set(), nested = false) {
    const schema = resolve(input);
    if (schema == null || parents.has(schema)) return "";
    const ancestors = new Set([...parents, schema]);
    const properties = Object.entries(schema.properties ?? {});
    const required = new Set(schema.required ?? []);
    const fields = properties.map(([name, field]) => {
      const child = resolve(field);
      const subfields = hasChildren(child) && renderSchema(field, ancestors, true);
      return row([code(name), code(type(field) || field.$ref?.split("/").at(-1) || "—"), required.has(name) ? m.required : m.optional, description(field) || "—"]) +
        (subfields ? `<tr class="uptime-subfields"><td colspan="4">${detail(`${code(name)} · ${m.fields}`, subfields)}</td></tr>` : "");
    });
    const parts = ["allOf", "anyOf", "oneOf"].map((key) => (schema[key] ?? []).map((part, index) => {
      const body = renderSchema(part, ancestors, true);
      return body ? detail(`${m[key]} (${index + 1})`, body) : "";
    }).join("")).join("");
    const shape = fields.length ? table(fieldLabels, fields) : "";
    const extraRequired = [...required].filter((name) => !Object.hasOwn(schema.properties ?? {}, name));
    const conditions = schema.if ? detail(m.when, renderSchema(schema.if, ancestors, true) +
      `<p>${m.then}</p>` + renderSchema(schema.then, ancestors, true)) : "";
    const item = resolve(schema.items);
    const items = hasChildren(item) || description(item) ? detail(m.items, renderSchema(schema.items, ancestors, true)) : "";
    const extra = extraFields(schema) ? detail(m.extra, renderSchema(schema.additionalProperties, ancestors, true)) : "";
    const caption = [!shape && type(input) && code(type(input)), description(input)].filter(Boolean).join(" ");
    return (caption ? `<div>${caption}</div>` : "") + shape + parts + conditions + items + extra +
      (extraRequired.length ? `<p>${m.required} ${extraRequired.map(code).join(", ")}</p>` : "") ||
      (nested ? "" : code("—"));
  }

  function media(content = {}, errorLink) {
    return Object.entries(content).map(([mediaType, entry]) => `<div class="uptime-media">${code(mediaType)}
      ${errorLink && entry.schema?.$ref === "#/components/schemas/Error"
        ? link(`${api}#errors`, m.errors) : renderSchema(entry.schema)}</div>`).join("\n");
  }

  function parameterTable(params, headers = false) {
    const labels = [m.name, ...(headers ? [] : [m.place]), m.type, m.required, m.description];
    const rows = params.map((param) => row([
      code(param.name), ...(headers ? [] : [esc(m[param.in] ?? param.in)]), code(type(param.schema) || "—"),
      param.required ? m.required : m.optional, description(param.schema, param.description) || "—",
    ]));
    return `<div class="uptime-table-scroll" role="region" aria-label="${headers ? m.headers : m.params}" tabindex="0">${table(labels, rows)}</div>`;
  }

  function responseSection([status, input]) {
    const response = resolve(input);
    const headers = Object.entries(response.headers ?? {}).map(([name, header]) => ({ ...resolve(header), name }));
    return `<div class="uptime-response"><p>${status === "default" ? m.fallback : code(status)} ${english(response.description)}</p>
      ${headers.length ? parameterTable(headers, true) : ""}${media(response.content, true)}</div>`;
  }

  function example({ source }, operationId) {
    const copy = site ? "" : `<button type="button" hidden data-pagefind-ignore aria-describedby="${esc(operationId)}" data-uptime-copy data-copied="${esc(m.copied)}" data-copy-failed="${esc(m.copyFailed)}">${m.copy}</button><span role="status"></span>`;
    return `<div class="uptime-example">${copy}<pre><code lang="en">${esc(source).replace(/\r?\n/g, "&#10;")}</code></pre></div>`;
  }

  function operationSection({ operation, method, path, params, url }) {
    const security = operation.security ?? spec.security ?? [];
    const auth = [...new Set(security.length ? security.map((entry) => {
      if (entry.apiKey) return m.bearer;
      if (entry.pageSession) return m.session;
      return m.none;
    }) : [m.none])];
    const body = resolve(operation.requestBody);
    const responses = Object.entries(operation.responses ?? {});
    const success = responses.filter(([status]) => /^[23]/.test(status));
    const errors = responses.filter(([status]) => !/^[23]/.test(status));
    const examples = operation["x-codeSamples"] ?? [];
    return `<article class="uptime-operation">
      ${heading(operation.operationId, operation.summary ?? path, method)}
      <p class="uptime-endpoint"><strong>${method}</strong> ${code(path)}</p>
      ${url !== base ? `<p>${m.base} ${code(url)}</p>` : ""}
      ${operation.description ? `<p>${english(operation.description)}</p>` : ""}
      <dl class="uptime-auth"><dt>${m.auth}</dt><dd>${auth.join(" / ")}</dd>
      ${operation["x-permission"] ? `<dt>${m.permission}</dt><dd>${code(operation["x-permission"])}</dd>` : ""}</dl>
      ${params.length ? `<h3>${m.params}</h3>${parameterTable(params)}` : ""}
      ${body ? `<h3>${m.body}</h3><p>${body.required ? m.required : m.optional} ${english(body.description)}</p>${media(body.content)}` : ""}
      ${examples.length ? `<h3>${m.example}</h3>${examples.map((sample) => example(sample, operation.operationId)).join("\n")}` : ""}
      <h3>${m.responses}</h3>${success.map(responseSection).join("\n")}
      ${errors.length ? detail(m.errors, errors.map(responseSection).join("\n")) : ""}
    </article>`;
  }

  const html = page.tags ? `
    <p>${m.lead}</p>
    <p><strong>${m.base}</strong> ${code(base)}</p>
    <p><a href="${site + uptimeSpecPath}" download="openapi.yaml">${m.download}</a></p>
    ${heading("authentication", m.auth)}<p>${prose(m.authHelp)}</p>
    <p>${link(`${site + uptimeOverviewPath(page.locale)}#api-key`, m.keyGuide)}</p>
    ${heading("errors", m.errors)}<p>${prose(m.errorHelp)}</p>${renderSchema(spec.components.schemas.Error)}
    ${heading("rate-limits", m.limits)}<p>${prose(m.limitHelp)}</p>
    ${heading("endpoints", m.endpoints)}<ul class="uptime-tags">
    ${page.tags.map((tag) => `<li>${link(site + tag.path, tag.title)}</li>`).join("\n")}</ul>` : `
    <p class="uptime-back">${link(api, m.title)}</p>
    ${page.operations.map(operationSection).join("\n")}`;

  // Keep raw HTML blocks contiguous when exporting them as Markdown.
  return { html: `<div class="uptime-reference">\n${html.trim().replace(/^[ \t]*\n/gm, "")}\n</div>`, headings };
}
