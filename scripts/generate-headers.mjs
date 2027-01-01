import { createHash } from "node:crypto";
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

export const HASH_PLACEHOLDER = "__CSP_SCRIPT_HASHES__";
const SCRIPT_TAG = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;

export async function collectHtmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectHtmlFiles(fullPath)));
      continue;
    }
    if (entry.isFile() && entry.name.endsWith(".html")) {
      files.push(fullPath);
    }
  }

  return files;
}

export function hasSrcAttribute(attrs) {
  return /(?:^|\s)src\s*=/.test(attrs);
}

export function hashInlineScript(contents) {
  return createHash("sha256").update(contents, "utf8").digest("base64");
}

export function collectInlineScriptHashes(html) {
  const hashes = [];

  for (const match of html.matchAll(SCRIPT_TAG)) {
    const attrs = match[1] ?? "";
    const body = match[2] ?? "";
    if (hasSrcAttribute(attrs) || body.length === 0) continue;
    hashes.push(`'sha256-${hashInlineScript(body)}'`);
  }

  return hashes;
}

export async function generateCspHeaders({ distDir = path.resolve("dist") } = {}) {
  const headersPath = path.join(distDir, "_headers");
  let headers;
  try {
    headers = await readFile(headersPath, "utf8");
  } catch {
    throw new Error(`Missing ${headersPath}. Astro must copy public/_headers into dist/.`);
  }

  if (!headers.includes(HASH_PLACEHOLDER)) {
    throw new Error(`Missing ${HASH_PLACEHOLDER} in ${headersPath}.`);
  }

  const htmlFiles = await collectHtmlFiles(distDir);
  if (htmlFiles.length === 0) {
    throw new Error(`No HTML files found in ${distDir}.`);
  }

  const hashes = [];
  const seen = new Set();

  for (const file of htmlFiles) {
    const html = await readFile(file, "utf8");
    for (const hash of collectInlineScriptHashes(html)) {
      if (seen.has(hash)) continue;
      seen.add(hash);
      hashes.push(hash);
    }
  }

  const inlineScriptCount = hashes.length;
  if (inlineScriptCount === 0) {
    headers = headers.replace(` ${HASH_PLACEHOLDER}`, "");
  } else {
    headers = headers.replace(HASH_PLACEHOLDER, hashes.join(" "));
  }

  if (headers.includes(HASH_PLACEHOLDER)) {
    throw new Error(`Failed to replace ${HASH_PLACEHOLDER} in ${headersPath}.`);
  }

  if (inlineScriptCount > 0 && !hashes.every((hash) => headers.includes(hash))) {
    throw new Error("Generated CSP hashes were not written to dist/_headers.");
  }

  await writeFile(headersPath, headers);
  console.log(
    inlineScriptCount === 0
      ? "CSP: no inline scripts; script-src remains 'self'."
      : `CSP: wrote ${inlineScriptCount} inline script hash(es) to dist/_headers.`
  );

  return { headers, hashes };
}

const invokedDirectly =
  Boolean(process.argv[1]) &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (invokedDirectly) {
  generateCspHeaders().catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  });
}
