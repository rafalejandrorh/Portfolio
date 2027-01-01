import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { JSDOM } from "jsdom";
import { describe, expect, it } from "vitest";

import EXPERIENCE from "../../src/data/experience";
import PROJECTS from "../../src/data/projects";

const DIST_DIR = path.resolve("dist");
const HTML_PATH = path.join(DIST_DIR, "index.html");
const HEADERS_PATH = path.join(DIST_DIR, "_headers");
const SECTION_IDS = ["servicios", "proceso", "experiencia", "proyectos", "sobre-mi", "formacion", "contacto"];
const SECURITY_HEADERS = [
  "X-Content-Type-Options: nosniff",
  "X-Frame-Options: DENY",
  "Referrer-Policy: strict-origin-when-cross-origin",
  "Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  "Cross-Origin-Opener-Policy: same-origin",
  "Content-Security-Policy:",
];

function loadBuild() {
  expect(existsSync(HTML_PATH), "Run yarn build before yarn test:html").toBe(true);
  expect(existsSync(HEADERS_PATH), "Run yarn build before yarn test:html").toBe(true);

  const html = readFileSync(HTML_PATH, "utf8");
  const headers = readFileSync(HEADERS_PATH, "utf8");
  const dom = new JSDOM(html);
  return { html, headers, document: dom.window.document };
}

function distPathFromUrl(url: string) {
  return path.join(DIST_DIR, url.replace(/^\//, ""));
}

describe("generated homepage", () => {
  it("exposes language, SEO tags and Person JSON-LD", () => {
    const { document } = loadBuild();
    const jsonLdNode = document.querySelector('script[type="application/ld+json"]');

    expect(document.documentElement.lang).toBe("es");
    expect(document.title).toContain("Desarrollador de Software");
    expect(document.querySelector('meta[name="description"]')?.getAttribute("content")).toBeTruthy();
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute("href")).toMatch(/^https:\/\//);
    expect(document.querySelector('meta[property="og:title"]')?.getAttribute("content")).toBe(document.title);
    expect(document.querySelector('meta[property="og:description"]')).toBeTruthy();
    expect(document.querySelector('meta[property="og:url"]')).toBeTruthy();
    expect(document.querySelector('meta[property="og:image"]')?.getAttribute("content")).toMatch(/^https:\/\//);
    expect(document.querySelector('meta[name="twitter:card"]')?.getAttribute("content")).toBe("summary");
    expect(document.querySelector('meta[name="twitter:title"]')).toBeTruthy();
    expect(document.querySelector('meta[name="twitter:description"]')).toBeTruthy();
    expect(document.querySelector('meta[name="twitter:image"]')?.getAttribute("content")).toMatch(/^https:\/\//);

    expect(jsonLdNode?.textContent).toBeTruthy();
    const jsonLd = JSON.parse(jsonLdNode!.textContent!);
    expect(jsonLd["@type"]).toBe("Person");
    expect(jsonLd.jobTitle).toBe("Desarrollador de Software");
    expect(jsonLd.url).toMatch(/^https:\/\//);
    expect(jsonLd.image).toMatch(/^https:\/\//);
  });

  it("renders skip link, sections, projects and experience", () => {
    const { document } = loadBuild();
    const skipLink = document.querySelector('a[href="#contenido"]');

    expect(skipLink?.textContent).toContain("Saltar al contenido");
    expect(document.querySelector("main#contenido")).toBeTruthy();

    for (const id of SECTION_IDS) {
      expect(document.getElementById(id), id).toBeTruthy();
    }

    for (const project of PROJECTS) {
      expect(document.body.textContent).toContain(project.title);
    }

    for (const item of EXPERIENCE) {
      expect(document.body.textContent).toContain(item.title);
      expect(document.body.textContent).toContain(item.company);
    }
  });

  it("keeps external links safe and local images on disk", () => {
    const { document } = loadBuild();

    for (const link of document.querySelectorAll('a[target="_blank"]')) {
      expect(link.getAttribute("rel") ?? "").toContain("noopener");
    }

    const images = [...document.querySelectorAll("img[src]")];
    expect(images.length).toBeGreaterThan(0);

    for (const image of images) {
      const src = image.getAttribute("src") ?? "";
      if (!src.startsWith("/")) continue;
      expect(existsSync(distPathFromUrl(src)), src).toBe(true);
      expect(src.startsWith("/images/"), src).toBe(false);

      const srcset = image.getAttribute("srcset") ?? "";
      for (const candidate of srcset.split(",")) {
        const candidateSrc = candidate.trim().split(/\s+/)[0] ?? "";
        if (!candidateSrc.startsWith("/")) continue;
        expect(existsSync(distPathFromUrl(candidateSrc)), candidateSrc).toBe(true);
      }
    }

    const optimizedContentImages = images.filter((image) =>
      (image.getAttribute("src") ?? "").startsWith("/_astro/")
    );
    expect(optimizedContentImages.length).toBeGreaterThan(0);
  });
});

describe("generated security headers", () => {
  it("replaces the CSP placeholder and keeps the security header set", () => {
    const { headers } = loadBuild();

    expect(headers).not.toContain("__CSP_SCRIPT_HASHES__");
    for (const header of SECURITY_HEADERS) {
      expect(headers).toContain(header);
    }
    expect(headers).toMatch(/script-src 'self'/);
  });
});
