import { expect, test, type Page } from "@playwright/test";

const resourcesTitle = "Recursos gratis recién lanzados";
const projectsTitle = "Proyectos destacados";
const blogTitle = "Del blog";
const resourceTitle = "Kit de componentes accesibles para interfaces responsivas";
const projectTitle = "Tienda online headless con catálogo accesible";
const postTitle = "Cómo diseñar una interfaz rápida, accesible y fácil de navegar";

function sectionHeading(page: Page, name: string) {
  return page.getByRole("heading", { name, level: 2, exact: true });
}

function section(page: Page, name: string) {
  return sectionHeading(page, name).locator("../..");
}

test.skip(
  !process.env.PLAYWRIGHT_DATABASE_URL,
  "Requiere los datos de tests/fixtures/home-content.sql",
);

test.beforeEach(async ({ context }) => {
  await context.route("**/api/track", (route) => route.fulfill({ status: 204 }));
});

test("usa títulos XL y tarjetas compactas en las tres secciones de inicio", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/", { waitUntil: "domcontentloaded" });

  for (const name of [resourcesTitle, projectsTitle, blogTitle]) {
    const heading = sectionHeading(page, name);
    await expect(heading).toBeVisible();
    const sizes = await heading.evaluate((element) => {
      const sample = document.createElement("span");
      sample.style.fontSize = "var(--fs-xl)";
      sample.hidden = true;
      element.append(sample);
      const result = [getComputedStyle(element).fontSize, getComputedStyle(sample).fontSize];
      sample.remove();
      return result;
    });
    expect(sizes[0]).toBe(sizes[1]);
  }

  const projects = section(page, projectsTitle);
  const cards = [
    section(page, resourcesTitle).locator("article").first(),
    projects.getByRole("heading", { name: projectTitle, level: 3 }).locator("../.."),
    section(page, blogTitle).locator("article").first(),
  ];

  for (const [index, card] of cards.entries()) {
    await expect(card.getByRole("heading", { level: 3 })).toHaveText(
      [resourceTitle, projectTitle, postTitle][index]!,
    );
    const box = await card.boundingBox();
    expect(box?.width).toBeCloseTo(280, 0);
    expect(box?.height).toBeLessThan(440);
  }

  const positions = await projects.getByRole("heading", { level: 3 }).evaluateAll((headings) =>
    headings.map((heading) => {
      const { x, y } = heading.parentElement!.parentElement!.getBoundingClientRect();
      return { x, y };
    }),
  );
  expect(positions).toHaveLength(2);
  expect(positions[1]!.y).toBeCloseTo(positions[0]!.y, 0);
  expect(positions[1]!.x).toBeGreaterThan(positions[0]!.x);

  const readingTime = await cards[2]!.getByText(/^\d+ min$/).boundingBox();
  const firstTag = await cards[2]!.getByText("desarrollo web", { exact: true }).boundingBox();
  expect(readingTime!.y + readingTime!.height).toBeLessThanOrEqual(firstTag!.y);

  await expect(projects.getByRole("link", { name: projectTitle })).toHaveAttribute(
    "href",
    "/proyectos/tienda-de-prueba",
  );
  await expect(cards[2]!.locator("..")).toHaveAttribute("href", "/blog/articulo-de-prueba-1");
});

test("mantiene la proporción vertical del blog con fotos horizontales y verticales", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/", { waitUntil: "domcontentloaded" });

  const cards = section(page, blogTitle).locator("article");
  await expect(cards).toHaveCount(5);

  for (const card of await cards.all()) {
    const box = await card.boundingBox();
    expect(box?.width).toBeCloseTo(280, 0);
    expect(box?.height).toBeCloseTo(350, 0);
  }

  for (const [index, orientation] of ["landscape", "portrait"].entries()) {
    const cover = cards.nth(index).locator("img");
    await cover.scrollIntoViewIfNeeded();
    await expect(cover).toHaveCSS("object-fit", "cover");
    const size = await cover.evaluate(async (image) => {
      const cover = image as HTMLImageElement;
      await cover.decode();
      return cover.naturalWidth - cover.naturalHeight;
    });
    if (orientation === "portrait") expect(size).toBeLessThan(0);
    else expect(size).toBeGreaterThan(0);
  }

  await page.setViewportSize({ width: 320, height: 780 });
  await expect.poll(async () => (await cards.first().boundingBox())?.width).toBeLessThan(248);
  const firstCard = await cards.first().boundingBox();
  expect(firstCard?.height).toBeGreaterThanOrEqual(firstCard!.width * 1.25 - 1);
});

test("conserva los controles de carrusel y el modal de descarga", async ({ page }) => {
  await Promise.all([
    page.waitForRequest("**/api/track"),
    page.goto("/", { waitUntil: "domcontentloaded" }),
  ]);

  const resources = section(page, resourcesTitle);
  const download = resources.getByRole("button", { name: "Descargar gratis" }).first();
  expect((await download.boundingBox())?.height).toBeGreaterThanOrEqual(44);
  await download.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText(resourceTitle);
  await dialog.getByRole("button", { name: "Cerrar" }).click();
  await expect(dialog).toBeHidden();

  for (const name of [resourcesTitle, blogTitle]) {
    const block = section(page, name);
    const track = block.getByRole("list", { name, exact: true });
    const previous = block.getByRole("button", { name: "Anterior" });
    await block.getByRole("button", { name: "Siguiente" }).click();
    await expect.poll(() => track.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
    await previous.click();
    await expect(track).toHaveJSProperty("scrollLeft", 0);
  }
});

test("mantiene las tarjetas dentro del ancho de la sección en un móvil estrecho", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await page.goto("/", { waitUntil: "domcontentloaded" });

  for (const name of [resourcesTitle, projectsTitle, blogTitle]) {
    const block = section(page, name);
    const heading = block.getByRole("heading", { level: 2 });
    const links = block.getByRole("link", { name: /^Ver todo/ });
    const boxes = await Promise.all([heading.boundingBox(), links.boundingBox()]);
    expect(boxes[0]!.x + boxes[0]!.width).toBeLessThanOrEqual(boxes[1]!.x);

    if (name !== projectsTitle) {
      const track = block.getByRole("list", { name, exact: true });
      const bounds = await track.evaluate((element) => ({
        track: element.clientWidth,
        slide: element.firstElementChild!.getBoundingClientRect().width,
      }));
      expect(bounds.slide).toBeLessThan(bounds.track);
      await track.evaluate((element) => {
        element.scrollLeft = 240;
      });
      await expect.poll(() => track.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
    } else {
      const card = block.getByRole("heading", { name: projectTitle, level: 3 }).locator("../..");
      expect((await card.boundingBox())?.width).toBeLessThan(320);
    }
  }
});
