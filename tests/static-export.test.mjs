import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const pagesBasePath = "/process-industry-multimodal-roadmap";

test("exports the complete GitHub Pages route set", async () => {
  const routes = [
    "../dist/client/index.html",
    "../dist/client/applications/index.html",
    "../dist/client/topics/multimodal-time-series/index.html",
    "../dist/client/papers/tep-1993/index.html",
    "../dist/client/legacy/index.html",
  ];

  await Promise.all(routes.map((route) => access(new URL(route, import.meta.url))));
});

test("uses the repository base path for links and assets", async () => {
  const html = await readFile(new URL("../dist/client/index.html", import.meta.url), "utf8");
  assert.match(html, new RegExp(`href="${pagesBasePath}/applications/"`));
  assert.match(html, new RegExp(`href="${pagesBasePath}/legacy/"`));
  assert.match(html, new RegExp(`${pagesBasePath}/_next/|${pagesBasePath}/_vinext/`));
  assert.doesNotMatch(html, /href="\/applications\/"/);
});
