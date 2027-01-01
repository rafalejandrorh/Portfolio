import { readFileSync } from "node:fs";
import path from "node:path";
import type { ImageMetadata } from "astro";
import { describe, expect, it } from "vitest";

import ABOUTME from "../../../src/data/aboutMe";
import { CERTIFICATIONS, EDUCATION } from "../../../src/data/education";
import environments from "../../../src/data/environments";
import EXPERIENCE from "../../../src/data/experience";
import NAVBAR from "../../../src/data/navbar";
import PROCESS from "../../../src/data/process";
import PROJECTS from "../../../src/data/projects";
import SERVICES from "../../../src/data/services";
import SITE from "../../../src/data/site";
import TAGS from "../../../src/data/technologies";

const ROOT = path.resolve(".");
const HOME_PAGE = readFileSync(path.join(ROOT, "src/pages/index.astro"), "utf8");
const SECTION_IDS = ["servicios", "proceso", "experiencia", "proyectos", "sobre-mi", "formacion", "contacto"];

function expectNonEmpty(value: string, label: string) {
  expect(value.trim().length, label).toBeGreaterThan(0);
}

function expectHttpsOrUndefined(url: string | undefined, label: string) {
  if (!url) return;
  expect(url.startsWith("https://"), label).toBe(true);
}

function expectImageMetadata(image: ImageMetadata, label: string) {
  expect(image.src, label).toBeTruthy();
  expect(image.width, label).toBeGreaterThan(0);
  expect(image.height, label).toBeGreaterThan(0);
}

describe("site and identity data", () => {
  it("loads environment values used by the site", () => {
    expectNonEmpty(String(environments.fullNameDeveloper ?? ""), "fullNameDeveloper");
    expectNonEmpty(String(environments.nameDeveloper ?? ""), "nameDeveloper");
    expect(SITE.title).toBe(`${environments.fullNameDeveloper} | Desarrollador de Software`);
    expect(SITE.jobTitle).toBe("Desarrollador de Software");
    expect(SITE.locale).toBe("es_VE");
    expect(SITE.url.startsWith("https://")).toBe(true);
    expect(SITE.description.length).toBeGreaterThan(0);
  });

  it("builds about-me copy from the developer name", () => {
    expect(ABOUTME.description).toContain(String(environments.fullNameDeveloper));
    expect(ABOUTME.imageAlt).toContain(String(environments.fullNameDeveloper));
    expect(ABOUTME.details.length).toBeGreaterThan(0);
    expectImageMetadata(ABOUTME.image, "about me image");
  });
});

describe("navbar", () => {
  it("points every item at a home section", () => {
    expect(NAVBAR.length).toBeGreaterThan(0);

    for (const item of NAVBAR) {
      expectNonEmpty(item.title, item.label);
      expectNonEmpty(item.label, item.title);
      expect(item.url).toBe(`/#${item.label}`);
      expect(item.target).toBe("_self");
      expect(SECTION_IDS).toContain(item.label);
      expect(HOME_PAGE).toContain(`id="${item.label}"`);
    }
  });

  it("keeps proceso and formacion on the home page", () => {
    expect(HOME_PAGE).toContain('id="proceso"');
    expect(HOME_PAGE).toContain('id="formacion"');
  });
});

describe("technologies", () => {
  it("exposes a name and icon for every tag", () => {
    const entries = Object.values(TAGS);
    expect(entries.length).toBeGreaterThan(0);

    for (const tag of entries) {
      expectNonEmpty(tag.name, "technology name");
      expect(tag.icon).toBeTruthy();
    }
  });
});

describe("services, process and education", () => {
  it("requires complete service cards", () => {
    expect(SERVICES.length).toBeGreaterThan(0);

    for (const service of SERVICES) {
      expectNonEmpty(service.title, "service title");
      expectNonEmpty(service.problem, service.title);
      expectNonEmpty(service.deliverable, service.title);
      expect(service.tags.length).toBeGreaterThan(0);
      for (const tag of service.tags) {
        expectNonEmpty(tag.name, service.title);
        expect(tag.icon).toBeTruthy();
      }
    }
  });

  it("requires sequential process steps", () => {
    expect(PROCESS.map((step) => step.step)).toEqual(["01", "02", "03", "04", "05"]);

    for (const step of PROCESS) {
      expectNonEmpty(step.title, step.step);
      expectNonEmpty(step.description, step.step);
    }
  });

  it("requires education and certification fields", () => {
    expect(EDUCATION.length).toBeGreaterThan(0);
    expect(CERTIFICATIONS.length).toBeGreaterThan(0);

    for (const item of EDUCATION) {
      expectNonEmpty(item.title, "education title");
      expectNonEmpty(item.institution, item.title);
      expectNonEmpty(item.period, item.title);
    }

    for (const item of CERTIFICATIONS) {
      expectNonEmpty(item.title, "certification title");
      expectNonEmpty(item.issuer, item.title);
      expectNonEmpty(item.year, item.title);
    }
  });
});

describe("experience", () => {
  it("requires complete timeline entries and existing company logos", () => {
    expect(EXPERIENCE.length).toBeGreaterThan(0);

    for (const item of EXPERIENCE) {
      expectNonEmpty(item.date, item.title);
      expectNonEmpty(item.title, item.company);
      expectNonEmpty(item.company, item.title);
      expectNonEmpty(item.summary, item.title);
      expect(item.highlights.length).toBeGreaterThan(0);
      expect(item.tags.length).toBeGreaterThan(0);
      expectHttpsOrUndefined(item.link, item.title);

      if (item.imageCompany) {
        expectImageMetadata(item.imageCompany, `${item.title} logo`);
      }
    }
  });
});

describe("projects", () => {
  it("requires complete case studies, images and https links", () => {
    expect(PROJECTS.length).toBeGreaterThan(0);

    for (const project of PROJECTS) {
      expectNonEmpty(project.title, "project title");
      expectNonEmpty(project.company, project.title);
      expectNonEmpty(project.problem, project.title);
      expectNonEmpty(project.role, project.title);
      expectNonEmpty(project.outcome, project.title);
      expect(project.tags.length).toBeGreaterThan(0);
      expectHttpsOrUndefined(project.github, project.title);
      expectHttpsOrUndefined(project.link, project.title);

      if (project.image) {
        expectNonEmpty(project.imageAlt ?? "", `${project.title} imageAlt`);
        expectImageMetadata(project.image, `${project.title} image`);
      }

      for (const repo of project.repos ?? []) {
        expectNonEmpty(repo.label, project.title);
        expect(repo.href.startsWith("https://")).toBe(true);
      }

      for (const part of project.parts ?? []) {
        expectNonEmpty(part.name, project.title);
        expectNonEmpty(part.summary, part.name);
      }
    }
  });
});
