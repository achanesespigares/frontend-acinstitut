import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.beforeEach(({ page }) => page.goto("http://localhost:8000/27-revisada.html"));

test("se llega al botón con el teclado", async ({ page }) => {
  for (let i = 0; i < 3; i++) await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Apuntarme" })).toBeFocused();
});

test("cabe en 320 píxeles", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  const sobra = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  expect(sobra).toBeLessThanOrEqual(0);
});

test("sin rellenar, no dice que sí", async ({ page }) => {
  await page.getByText("Apuntarme", { exact: true }).click();
  await expect(page.locator(".hecho")).toBeHidden();
});

test("la máquina no ve fallos", async ({ page }) => {
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations).toEqual([]);
});
