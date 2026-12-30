import { renameSync, rmSync, writeFileSync } from "node:fs";
import { parse } from "yaml";
import { uptimeGroups, uptimeSpecFile } from "../src/lib/uptime-openapi.mjs";

const url = "https://dash.uptime.krnk.org/docs/api/openapi.yaml";
const response = await fetch(url, { signal: AbortSignal.timeout(30_000) });
if (!response.ok) throw new Error(`OpenAPI download failed (HTTP ${response.status})`);

const yaml = (await response.text()).replace(/\r\n/g, "\n");
const spec = parse(yaml);
if (!spec?.openapi?.startsWith("3.") || spec.info?.title !== "KuronekoServer Uptime API" || !uptimeGroups(spec).length) {
  throw new Error("The download is not a KuronekoServer Uptime OpenAPI document");
}

const temporary = new URL(`uptime-openapi.${process.pid}.tmp`, uptimeSpecFile);
writeFileSync(temporary, yaml, { flag: "wx" });
try {
  renameSync(temporary, uptimeSpecFile);
} finally {
  rmSync(temporary, { force: true });
}
