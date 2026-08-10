import { mkdir, readdir, readFile, rename, writeFile } from "node:fs/promises";
import { basename, extname, join } from "node:path";

const outputRoot = new URL("../dist/client/", import.meta.url);
const basePath = process.env.NEXT_PUBLIC_BASE_PATH;
const textExtensions = new Set([".css", ".html", ".js", ".json", ".rsc", ".txt"]);

if (!basePath?.startsWith("/")) {
  throw new Error("NEXT_PUBLIC_BASE_PATH must be an absolute URL path");
}

async function rewriteDirectory(directoryUrl) {
  const entries = await readdir(directoryUrl, { withFileTypes: true });

  await Promise.all(entries.map(async (entry) => {
    const entryUrl = new URL(`${entry.name}${entry.isDirectory() ? "/" : ""}`, directoryUrl);
    if (entry.isDirectory()) {
      await rewriteDirectory(entryUrl);
      return;
    }
    if (!textExtensions.has(extname(entry.name))) return;

    const original = await readFile(entryUrl, "utf8");
    const protectedPrefix = "__ATLAS_PAGES_NEXT_PREFIX__";
    const rewritten = original
      .replaceAll(`${basePath}/_next/`, protectedPrefix)
      .replaceAll("/_next/", `${basePath}/_next/`)
      .replaceAll(protectedPrefix, `${basePath}/_next/`);

    if (rewritten !== original) await writeFile(entryUrl, rewritten);
  }));
}

await rewriteDirectory(outputRoot);

async function organizeHtmlRoutes(directoryUrl) {
  const entries = await readdir(directoryUrl, { withFileTypes: true });

  for (const entry of entries) {
    const entryUrl = new URL(`${entry.name}${entry.isDirectory() ? "/" : ""}`, directoryUrl);
    if (entry.isDirectory()) {
      await organizeHtmlRoutes(entryUrl);
      continue;
    }
    if (extname(entry.name) !== ".html" || entry.name === "index.html" || entry.name === "404.html") continue;

    const routeDirectory = new URL(`${basename(entry.name, ".html")}/`, directoryUrl);
    await mkdir(routeDirectory, { recursive: true });
    await rename(entryUrl, new URL("index.html", routeDirectory));
  }
}

await organizeHtmlRoutes(outputRoot);
await writeFile(new URL(".nojekyll", outputRoot), "");

console.log(`Rewrote static asset URLs below ${join("dist", "client")} for ${basePath}`);
