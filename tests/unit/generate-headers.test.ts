import { mkdtemp, mkdir, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  HASH_PLACEHOLDER,
  collectHtmlFiles,
  collectInlineScriptHashes,
  generateCspHeaders,
  hashInlineScript,
  hasSrcAttribute,
} from "../../scripts/generate-headers.mjs";

const HEADERS_TEMPLATE = `/*
  Content-Security-Policy: default-src 'self'; script-src 'self' ${HASH_PLACEHOLDER}
`;

async function makeDist(files: Record<string, string>) {
  const distDir = await mkdtemp(path.join(tmpdir(), "portfolio-csp-"));

  for (const [relativePath, contents] of Object.entries(files)) {
    const fullPath = path.join(distDir, relativePath);
    await mkdir(path.dirname(fullPath), { recursive: true });
    await writeFile(fullPath, contents);
  }

  return distDir;
}

describe("CSP helpers", () => {
  it("detects src attributes and hashes inline script bodies", () => {
    expect(hasSrcAttribute(' type="module" src="/app.js"')).toBe(true);
    expect(hasSrcAttribute(' type="application/ld+json"')).toBe(false);

    const body = "console.log('hola')";
    expect(hashInlineScript(body)).toBe(hashInlineScript(body));
    expect(collectInlineScriptHashes(`<script>${body}</script>`)).toEqual([
      `'sha256-${hashInlineScript(body)}'`,
    ]);
  });

  it("ignores scripts with src and empty inline scripts", () => {
    const html = `
      <script src="/menu.js"></script>
      <script type="module" src="/app.js">ignored()</script>
      <script></script>
      <script type="application/ld+json">{"@type":"Person"}</script>
    `;

    expect(collectInlineScriptHashes(html)).toEqual([
      `'sha256-${hashInlineScript('{"@type":"Person"}')}'`,
    ]);
  });
});

describe("generateCspHeaders", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("collects nested HTML files and skips other assets", async () => {
    const distDir = await makeDist({
      "index.html": "<html></html>",
      "nested/page.html": "<html></html>",
      "readme.txt": "nope",
    });

    const files = await collectHtmlFiles(distDir);
    expect(files.map((file) => path.relative(distDir, file)).sort()).toEqual([
      "index.html",
      "nested/page.html",
    ]);
  });

  it("writes unique inline hashes into dist/_headers", async () => {
    const script = "console.log('csp')";
    const hash = `'sha256-${hashInlineScript(script)}'`;
    const distDir = await makeDist({
      _headers: HEADERS_TEMPLATE,
      "index.html": `<script>${script}</script><script>${script}</script>`,
      "nested/extra.html": `<script>${script}</script>`,
    });

    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    const result = await generateCspHeaders({ distDir });
    const written = await readFile(path.join(distDir, "_headers"), "utf8");

    expect(result.hashes).toEqual([hash]);
    expect(written).toContain(hash);
    expect(written).not.toContain(HASH_PLACEHOLDER);
    expect(log).toHaveBeenCalledWith("CSP: wrote 1 inline script hash(es) to dist/_headers.");
  });

  it("removes the placeholder when there are no inline scripts", async () => {
    const distDir = await makeDist({
      _headers: HEADERS_TEMPLATE,
      "index.html": `<script src="/menu.js"></script>`,
    });

    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    await generateCspHeaders({ distDir });
    const written = await readFile(path.join(distDir, "_headers"), "utf8");

    expect(written).toContain("script-src 'self'");
    expect(written).not.toContain(HASH_PLACEHOLDER);
    expect(log).toHaveBeenCalledWith("CSP: no inline scripts; script-src remains 'self'.");
  });

  it("fails when dist/_headers is missing", async () => {
    const distDir = await makeDist({
      "index.html": "<html></html>",
    });

    await expect(generateCspHeaders({ distDir })).rejects.toThrow(/Missing .*_headers/);
  });

  it("fails when the hash placeholder is missing", async () => {
    const distDir = await makeDist({
      _headers: "Content-Security-Policy: script-src 'self'",
      "index.html": "<html></html>",
    });

    await expect(generateCspHeaders({ distDir })).rejects.toThrow(HASH_PLACEHOLDER);
  });

  it("fails when dist has no HTML files", async () => {
    const distDir = await makeDist({
      _headers: HEADERS_TEMPLATE,
      "notes.txt": "no html",
    });

    await expect(generateCspHeaders({ distDir })).rejects.toThrow(/No HTML files found/);
  });

  it("fails when the placeholder cannot be replaced", async () => {
    const distDir = await makeDist({
      _headers: `Content-Security-Policy: script-src 'self'${HASH_PLACEHOLDER}`,
      "index.html": `<script src="/menu.js"></script>`,
    });

    await expect(generateCspHeaders({ distDir })).rejects.toThrow(/Failed to replace/);
  });
});
