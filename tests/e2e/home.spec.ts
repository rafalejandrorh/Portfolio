import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import NAVBAR from "../../src/data/navbar";

const SECTION_IDS = ["servicios", "proceso", "experiencia", "proyectos", "sobre-mi", "formacion", "contacto"];

test.describe("homepage", () => {
  test("loads the hero and key sections", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    for (const id of SECTION_IDS) {
      await expect(page.locator(`section#${id}`)).toBeVisible();
    }
  });

  test("points desktop nav items at their sections", async ({ page }) => {
    await page.goto("/");

    const nav = page.getByRole("navigation", { name: "Principal" });
    for (const item of NAVBAR) {
      await expect(nav.getByRole("link", { name: item.title })).toHaveAttribute("href", item.url);
    }
  });

  test("opens and closes the mobile menu", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const toggle = page.locator("#menu-toggle");
    const menu = page.locator("#mobile-menu");

    await expect(toggle).toBeVisible();
    await expect(menu).toBeHidden();
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(menu).toBeVisible();

    await menu.getByRole("link", { name: "Servicios" }).click();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(menu).toBeHidden();
  });

  test("reveals the skip link on keyboard focus", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");

    const skipLink = page.getByRole("link", { name: "Saltar al contenido" });
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toBeVisible();
  });

  test("shows contact links from the environment", async ({ page }) => {
    await page.goto("/");

    const contact = page.locator("section#contacto");
    await expect(contact.getByRole("link", { name: /@/ })).toBeVisible();
    await expect(contact.getByRole("link", { name: "WhatsApp" })).toBeVisible();
    await expect(contact.getByRole("link", { name: "Telegram" })).toBeVisible();
    await expect(contact.getByRole("link", { name: "LinkedIn" })).toBeVisible();
    await expect(contact.getByRole("link", { name: "GitHub" })).toBeVisible();
  });

  test("has no critical or serious accessibility violations", async ({ page }) => {
    await page.goto("/");

    const results = await new AxeBuilder({ page }).analyze();
    const severe = results.violations.filter(
      (violation) => violation.impact === "critical" || violation.impact === "serious"
    );

    expect(severe).toEqual([]);
  });
});
