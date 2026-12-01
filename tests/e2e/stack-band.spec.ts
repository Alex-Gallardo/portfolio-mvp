import { expect, test, type Page } from "@playwright/test";

function stackBand(page: Page) {
  return page.getByRole("region", { name: "Tecnologías con las que trabajo" });
}

test.use({ reducedMotion: "no-preference" });

test.beforeEach(async ({ context }) => {
  await context.route("**/api/track", (route) => route.fulfill({ status: 204 }));
});

test("las dos filas avanzan en sentidos opuestos y enlazan sus copias sin cortes", async ({
  page,
}) => {
  await page.setViewportSize({ width: 3440, height: 900 });
  await page.goto("/");

  const band = stackBand(page);
  const tracks = band.locator("div:has(> ul)");
  const upper = tracks.nth(0);
  const lower = tracks.nth(1);

  await expect(tracks).toHaveCount(2);
  await expect(upper).toHaveCSS("animation-direction", "normal");
  await expect(lower).toHaveCSS("animation-direction", "reverse");
  await expect(upper).toHaveCSS("animation-iteration-count", "infinite");
  await expect(lower).toHaveCSS("animation-iteration-count", "infinite");
  await expect(band.getByRole("list")).toHaveCount(1);
  await expect(band.getByRole("img", { name: "React", exact: true })).toHaveCount(1);

  const samples = await tracks.evaluateAll((rows) =>
    rows.map((row) => {
      const [original, copy] = row.children;
      const [animation] = row.getAnimations();
      const effect = animation?.effect;
      const { delay, duration } = effect?.getComputedTiming() ?? {};
      if (!animation || !original || !copy || typeof duration !== "number" || delay == null) {
        throw new Error("La fila debe tener una animación y dos grupos de iconos");
      }

      animation.pause();
      const xAt = (progress: number) => {
        animation.currentTime = delay + duration * progress;
        return new DOMMatrixReadOnly(getComputedStyle(row).transform).m41;
      };
      const movement = xAt(0.6) - xAt(0.3);
      const wrap = Math.abs(xAt(1) - xAt(0.99999));

      return {
        movement,
        wrap,
        delay,
        originalWidth: original.getBoundingClientRect().width,
        copyWidth: copy.getBoundingClientRect().width,
        viewportWidth: row.parentElement!.clientWidth,
      };
    }),
  );

  expect(samples[0]?.movement).toBeLessThan(0);
  expect(samples[1]?.movement).toBeGreaterThan(0);
  expect(samples[1]?.delay).toBeLessThan(0);
  for (const sample of samples) {
    expect(sample.originalWidth).toBeGreaterThanOrEqual(sample.viewportWidth);
    expect(sample.copyWidth).toBeCloseTo(sample.originalWidth, 1);
    expect(sample.wrap).toBeCloseTo(sample.originalWidth, 1);
  }
});

test("solo se pausa la fila bajo el cursor", async ({ page }) => {
  await page.goto("/");

  const tracks = stackBand(page).locator("div:has(> ul)");
  const upper = tracks.nth(0);
  const lower = tracks.nth(1);

  await upper.locator("..").hover();
  await expect(upper).toHaveCSS("animation-play-state", "paused");
  await expect(lower).toHaveCSS("animation-play-state", "running");

  await lower.locator("..").hover();
  await expect(upper).toHaveCSS("animation-play-state", "running");
  await expect(lower).toHaveCSS("animation-play-state", "paused");
});

test("en móvil ambas filas se pueden desplazar con movimiento reducido", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const tracks = stackBand(page).locator("div:has(> ul)");
  const upper = tracks.nth(0);
  const lower = tracks.nth(1);
  await expect(upper).toHaveCSS("animation-direction", "normal");
  await expect(lower).toHaveCSS("animation-direction", "reverse");

  await page.emulateMedia({ reducedMotion: "reduce" });

  for (const row of [upper, lower]) {
    await expect(row).toHaveCSS("animation-name", "none");
    await expect(row.locator("ul:visible")).toHaveCount(1);

    const viewport = row.locator("..");
    await expect(viewport).toHaveCSS("overflow-x", "auto");
    await viewport.evaluate((element) => {
      element.scrollLeft = 120;
    });
    await expect(viewport).toHaveJSProperty("scrollLeft", 120);
  }
});
