import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

const read = (path) => readFile(new URL("../dist" + path, import.meta.url), "utf8");
const site = "https://wiki.krnk.org";

test("local Wiki MCP over stdio", async (t) => {
  const client = new Client({ name: "wiki-test", version: "1.0.0" });
  await client.connect(new StdioClientTransport({
    command: process.execPath,
    args: [fileURLToPath(new URL("./index.mjs", import.meta.url)), "--local"],
  }));
  t.after(() => client.close());
  const call = (name, args) => client.callTool({ name, arguments: args });
  const list = async (name, args) => JSON.parse((await call(name, args)).content[0].text);

  for (const language of ["ja", "en", "ko", "zh-hans", "zh-hant"]) {
    await t.test(language + " exports match the public articles", async () => {
      const prefix = language === "ja" ? "/" : "/" + language + "/";
      const docs = await list("list_documents", { language });
      assert.ok(docs.length > 0);
      const index = await read(prefix + "llms.txt");
      const full = await read(prefix + "llms-full.txt");
      assert.ok(!index.includes("/wiki-docs/"));
      for (const { url } of docs) {
        assert.ok(url.startsWith(site + prefix));
        assert.ok(!url.includes("/wiki-docs/"));
        const path = new URL(url).pathname;
        assert.ok(await read(path + "index.html"));
        const md = await read(path + "index.md");
        assert.ok(index.includes(url + "index.md"));
        assert.ok(full.includes(md));
        const article = await call("get_document", { url });
        assert.equal(article.content[0].text, md);
      }
    });
  }

  await t.test("search and article lookup", async () => {
    const hits = await list("search_docs", { query: "ＯＢＳ ストリームキー", limit: 2 });
    assert.equal(hits.length, 2);
    for (const { url } of hits) {
      const doc = await call("get_document", { url });
      assert.match(doc.content[0].text, /ストリームキー/);
    }
    assert.deepEqual(await list("search_docs", { query: "no-such-document-123456" }), []);
    for (const url of ["https://example.org/", "/wiki-docs/", "/../package.json"]) {
      assert.equal((await call("get_document", { url })).isError, true);
    }
  });
});
