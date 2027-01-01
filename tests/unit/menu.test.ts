import { beforeEach, describe, expect, it, vi } from "vitest";

import { MockIntersectionObserver } from "../setup";

const MENU_MARKUP = `
  <button id="menu-toggle" aria-expanded="false" aria-label="Abrir menú">
    <span class="menu-open-icon"></span>
    <span class="menu-close-icon hidden"></span>
  </button>
  <nav id="mobile-menu" class="hidden">
    <a href="/#servicios" data-nav-link="servicios" class="text-mist">Servicios</a>
    <a href="/#contacto" data-nav-link="contacto" class="text-mist">Contacto</a>
  </nav>
  <a href="/#servicios" data-nav-link="servicios" class="text-mist">Servicios desktop</a>
  <section id="servicios"></section>
  <section id="contacto"></section>
`;

async function loadMenu() {
  vi.resetModules();
  return import("../../src/scripts/menu");
}

describe("initMenu", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
    MockIntersectionObserver.reset();
  });

  it("opens and closes the mobile menu from the toggle", async () => {
    document.body.innerHTML = MENU_MARKUP;
    await loadMenu();

    const toggle = document.getElementById("menu-toggle")!;
    const menu = document.getElementById("mobile-menu")!;
    const openIcon = document.querySelector(".menu-open-icon")!;
    const closeIcon = document.querySelector(".menu-close-icon")!;

    toggle.click();
    expect(menu.classList.contains("hidden")).toBe(false);
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    expect(toggle.getAttribute("aria-label")).toBe("Cerrar menú");
    expect(openIcon.classList.contains("hidden")).toBe(true);
    expect(closeIcon.classList.contains("hidden")).toBe(false);

    toggle.click();
    expect(menu.classList.contains("hidden")).toBe(true);
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(toggle.getAttribute("aria-label")).toBe("Abrir menú");
    expect(openIcon.classList.contains("hidden")).toBe(false);
    expect(closeIcon.classList.contains("hidden")).toBe(true);
  });

  it("closes the menu when a mobile link is clicked", async () => {
    document.body.innerHTML = MENU_MARKUP;
    await loadMenu();

    const toggle = document.getElementById("menu-toggle")!;
    const menu = document.getElementById("mobile-menu")!;
    toggle.click();
    menu.querySelector("a")!.dispatchEvent(new MouseEvent("click", { bubbles: true }));

    expect(menu.classList.contains("hidden")).toBe(true);
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
  });

  it("highlights the nav item for the intersecting section", async () => {
    document.body.innerHTML = MENU_MARKUP;
    await loadMenu();

    const observer = MockIntersectionObserver.instances.at(-1)!;
    const servicios = document.getElementById("servicios")!;
    observer.trigger([{ target: servicios, isIntersecting: true }]);

    for (const item of document.querySelectorAll("[data-nav-link]")) {
      const active = item.getAttribute("data-nav-link") === "servicios";
      expect(item.classList.contains("text-white")).toBe(active);
      expect(item.classList.contains("text-mist")).toBe(!active);
    }
  });

  it("ignores observer entries that are not intersecting", async () => {
    document.body.innerHTML = MENU_MARKUP;
    await loadMenu();

    const observer = MockIntersectionObserver.instances.at(-1)!;
    observer.trigger([{ target: document.getElementById("contacto")!, isIntersecting: false }]);

    for (const item of document.querySelectorAll("[data-nav-link]")) {
      expect(item.classList.contains("text-white")).toBe(false);
      expect(item.classList.contains("text-mist")).toBe(true);
    }
  });

  it("does not throw when the toggle or menu is missing", async () => {
    document.body.innerHTML = `<section id="servicios"></section>`;
    await expect(loadMenu()).resolves.toBeTruthy();
    expect(MockIntersectionObserver.instances.at(-1)?.observed).toHaveLength(1);
  });

  it("toggles the menu when icons are missing", async () => {
    document.body.innerHTML = `
      <button id="menu-toggle" aria-expanded="false" aria-label="Abrir menú"></button>
      <nav id="mobile-menu" class="hidden"></nav>
    `;
    await loadMenu();

    const toggle = document.getElementById("menu-toggle")!;
    toggle.click();
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
  });

  it("returns early when the toggle exists without a menu", async () => {
    document.body.innerHTML = `
      <button id="menu-toggle" aria-expanded="false" aria-label="Abrir menú"></button>
    `;
    await loadMenu();

    expect(() => document.getElementById("menu-toggle")!.click()).not.toThrow();
    expect(document.getElementById("menu-toggle")!.getAttribute("aria-expanded")).toBe("false");
  });
});
