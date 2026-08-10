import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(new URL(pathname, "http://localhost"), {
      headers: { accept: "text/html" },
    }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the finished Atlas homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /过程工业多模态发展图谱/);
  assert.match(html, /六次信息瓶颈的突破/);
  assert.match(html, /可检索的论文证据库/);
  assert.match(html, /href="\/applications\/"/);
  assert.match(html, /href="\/legacy\/"/);
  assert.doesNotMatch(html, /Your site is taking shape|codex-preview|react-loading-skeleton/i);
});

test("server-renders nested Atlas routes", async () => {
  for (const pathname of ["/applications", "/topics/multimodal-time-series", "/papers/tep-1993"]) {
    const response = await render(pathname);
    assert.equal(response.status, 200, pathname);
    assert.match(await response.text(), /过程多模态图谱/, pathname);
  }
});

test("preserves the previous technology tree as a public legacy page", async () => {
  const legacyUrl = new URL("../public/legacy/index.html", import.meta.url);
  await access(legacyUrl);
  const legacy = await readFile(legacyUrl, "utf8");
  assert.match(legacy, /旧版技术树｜过程工业多模态智能/);
  assert.match(legacy, /过程工业多模态技术树/);
});
