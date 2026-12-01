import { expect, test, type Page } from "@playwright/test";

const DAY_CLIP = "/blog/hero/blog-hero-v5.mp4";
const NIGHT_CLIP = "/blog/hero/blog-hero-night.mp4";
const DAY_POSTER = "/blog/hero/blog-hero-poster-v5.webp";
const NIGHT_POSTER = "/blog/hero/blog-hero-poster-night.webp";

function hero(page: Page) {
  return page.locator("main header").filter({
    has: page.getByRole("heading", { name: "Blog", exact: true }),
  });
}

test.beforeEach(async ({ context }) => {
  await context.route("**/api/track", (route) => route.fulfill({ status: 204 }));
});

test.describe("hero animado", () => {
  test.use({ reducedMotion: "no-preference" });

  test("elige la escena del tema guardado y mantiene la pausa al cambiar de tema", async ({
    page,
    browserName,
  }) => {
    await page.addInitScript(() => localStorage.setItem("theme", "dark"));
    const requestedClips: string[] = [];
    page.on("request", (request) => {
      const { pathname } = new URL(request.url());
      if (pathname === DAY_CLIP || pathname === NIGHT_CLIP) requestedClips.push(pathname);
    });

    await page.goto("/blog");
    const scene = hero(page);
    const video = scene.locator("video");
    const pause = scene.getByRole("button", { name: "Pausar animación" });
    const play = scene.getByRole("button", { name: "Reproducir animación" });
    const theme = page.getByRole("switch");

    await expect(scene.locator(`img[src$="${NIGHT_POSTER}"]`)).toBeVisible();
    await expect(scene.locator(`img[src$="${DAY_POSTER}"]`)).toBeHidden();
    await expect(video).toHaveAttribute("src", NIGHT_CLIP);
    await expect(pause).toBeVisible();
    await expect
      .poll(() => video.evaluate((clip) => (clip as HTMLVideoElement).currentTime))
      .toBeGreaterThan(0);
    if (browserName === "chromium") {
      expect(new Set(requestedClips)).toEqual(new Set([NIGHT_CLIP]));
    }

    await pause.click();
    await expect(play).toBeVisible();
    await theme.click();
    await expect(scene.locator(`img[src$="${DAY_POSTER}"]`)).toBeVisible();
    await expect(play).toBeVisible();
    await expect(video).toHaveJSProperty("paused", true);
    await expect(video).not.toHaveAttribute("src");
    expect(requestedClips).not.toContain(DAY_CLIP);

    await play.click();
    await expect(video).toHaveAttribute("src", DAY_CLIP);
    await expect(pause).toBeVisible();

    await theme.click();
    await expect(video).toHaveAttribute("src", NIGHT_CLIP);
    await expect(pause).toBeVisible();
  });

  test("deja la imagen nocturna disponible si falla el video", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("theme", "dark"));
    await page.goto("/blog");

    const scene = hero(page);
    const video = scene.locator("video");
    await expect(video).toHaveAttribute("src", NIGHT_CLIP);
    await video.evaluate(async (clip) => {
      const player = clip as HTMLVideoElement;
      player.src = "data:video/mp4;base64,bm90LWEtdmlkZW8=";
      await player.play().catch(() => {});
    });

    await expect(video).toHaveCount(0);
    await expect(scene.locator(`img[src$="${NIGHT_POSTER}"]`)).toBeVisible();
    await expect(scene.getByRole("heading", { name: "Blog", exact: true })).toBeVisible();

    await page.getByRole("switch").click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await expect(video).toHaveAttribute("src", DAY_CLIP);
  });

  test("muestra una imagen fija en móvil aunque el movimiento esté permitido", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/blog");

    const scene = hero(page);
    await expect(scene.locator(`img[src$="${DAY_POSTER}"]`)).toBeVisible();
    await page.getByRole("switch", { name: "Activar modo oscuro" }).click();
    await expect(scene.locator(`img[src$="${NIGHT_POSTER}"]`)).toBeVisible();
    await expect(scene.locator("video")).toHaveCount(0);
  });

  test("usa la imagen nocturna cuando está activo el ahorro de datos", async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem("theme", "dark");
      const connection = Object.assign(new EventTarget(), { saveData: true });
      Object.defineProperty(navigator, "connection", { value: connection });
    });
    await Promise.all([page.waitForRequest("**/api/track"), page.goto("/blog")]);

    const scene = hero(page);
    await expect(scene.locator(`img[src$="${NIGHT_POSTER}"]`)).toBeVisible();
    await expect(scene.locator("video")).toHaveCount(0);
  });
});

test("cambia la imagen al cambiar de tema con movimiento reducido", async ({ page }) => {
  await page.goto("/blog");

  const scene = hero(page);
  await expect(scene.locator(`img[src$="${DAY_POSTER}"]`)).toBeVisible();
  await page.getByRole("switch", { name: "Activar modo oscuro" }).click();
  await expect(scene.locator(`img[src$="${NIGHT_POSTER}"]`)).toBeVisible();
  await expect(scene.locator(`img[src$="${DAY_POSTER}"]`)).toBeHidden();
  await expect(scene.locator("video")).toHaveCount(0);
});
