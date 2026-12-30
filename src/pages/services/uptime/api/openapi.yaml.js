import uptimeYaml from "../../../../data/uptime-openapi.yaml?raw";

export function GET() {
  return new Response(uptimeYaml, {
    headers: { "Content-Type": "application/yaml; charset=utf-8" },
  });
}
