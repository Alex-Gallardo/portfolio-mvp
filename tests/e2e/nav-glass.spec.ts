import { expect, test, type Page } from "@playwright/test";

function header(page: Page) {
  return page.getByRole("banner").filter({
    has: page.getByRole("link", { name: "Portfolio", exact: true }),
  });
}

test.beforeEach(async ({ context }) => {
  await context.route("**/api/track", (route) => route.fulfill({ status: 204 }));
});

test("muestra el vidrio translúcido en ambos layouts y temas", async ({ page }) => {
  await page.goto("/");

  const bar = header(page);
  const links = bar.getByRole("navigation", { name: "Navegación principal" });
  await expect(links.getByRole("link", { name: "Home" })).toHaveAttribute("aria-current", "page");
  await expect(bar).toHaveCSS("backdrop-filter", /blur\(3px\)/);
  await expect(bar).toHaveCSS("background-image", /^linear-gradient/);
  await expect(bar).toHaveCSS("box-shadow", /inset/);
  await expect(bar).toHaveCSS("background-color", /^rgba\(255, 255, 255, [\d.]+\)$/);

  await bar.getByRole("switch", { name: "Activar modo oscuro" }).click();
  await expect(bar.getByRole("switch", { name: "Activar modo claro" })).toBeChecked();
  await expect(bar).toHaveCSS("background-color", /^rgba\(10, 10, 15, [\d.]+\)$/);

  await links.getByRole("link", { name: "3D" }).click();
  await expect(page).toHaveURL(/\/design$/);
  await expect(links.getByRole("link", { name: "3D" })).toHaveAttribute("aria-current", "page");
  await expect(bar).toHaveCSS("backdrop-filter", /blur\(3px\)/);
  await expect(bar.getByRole("switch", { name: "Activar modo claro" })).toBeChecked();
});

test("oculta la barra al bajar y la muestra al subir", async ({ page }) => {
  // The page-view request confirms that the initial client effects have run.
  await Promise.all([page.waitForRequest("**/api/track"), page.goto("/")]);
  const bar = header(page);
  await expect(bar).toHaveCSS("opacity", "1");

  await page.evaluate(() => window.scrollTo(0, 200));
  await expect(bar).toHaveCSS("opacity", "0");

  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(bar).toHaveCSS("opacity", "1");
});

test.describe("menú móvil", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

  test("abre, bloquea el scroll y permite cerrar con Escape o navegar", async ({ page }) => {
    await page.goto("/design");

    const bar = header(page);
    const toggle = bar.getByRole("button", { name: /^(Abrir|Cerrar) menú$/ });
    const panel = page.getByRole("navigation", { name: "Navegación móvil" });
    const body = page.locator("body");

    await expect(bar).toHaveCSS("backdrop-filter", /blur\(3px\)/);
    await expect(bar.getByRole("navigation", { name: "Navegación principal" })).toBeHidden();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");

    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(panel.getByRole("link", { name: "3D" })).toHaveAttribute("aria-current", "page");
    await expect(body).toHaveCSS("overflow", "hidden");

    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(body).not.toHaveCSS("overflow", "hidden");

    await toggle.click();
    await panel.getByRole("link", { name: "Home" }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(panel).toBeHidden();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
  });
});
