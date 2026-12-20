import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const viewports = [
  [320, 640],
  [375, 812],
  [390, 844],
  [430, 932],
  [768, 1024],
  [1024, 768],
  [1440, 900],
  [1920, 1080],
] as const;

for (const [width, height] of viewports) {
  test(`layout e captura em ${width} px`, async ({ page }, info) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const heading = page.getByRole("heading", { level: 1 });
    await expect(heading).toHaveCount(1);
    await expect(heading).toBeInViewport({ ratio: 0.98 });
    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);
    await page.screenshot({ path: info.outputPath(`hero-${width}.png`) });
    if (width === 390 || width === 1440) {
      // Percorra a página para carregar as mídias sob demanda antes da captura.
      for (const section of await page.locator("main section:visible").all()) {
        await section.scrollIntoViewIfNeeded();
      }
      // Cada imagem horizontal também precisa entrar no campo de visão.
      const tiles = page.locator("#galeria .tile");
      for (const tile of await tiles.all()) {
        await tile.scrollIntoViewIfNeeded();
        await expect
          .poll(
            () =>
              tile
                .locator("img")
                .evaluate((img) => (img as HTMLImageElement).naturalWidth),
            { timeout: 12000 },
          )
          .toBeGreaterThan(0);
      }
      await tiles.first().scrollIntoViewIfNeeded();
      await page.evaluate(() => window.scrollTo(0, 0));
      await expect
        .poll(() =>
          page.evaluate(
            () =>
              [...document.images].filter(
                (image) =>
                  image.clientWidth && (!image.complete || !image.naturalWidth),
              ).length,
          ),
        )
        .toBe(0);
      await page.screenshot({
        path: info.outputPath(`pagina-${width}.png`),
        fullPage: true,
      });
    }
    expect(errors).toEqual([]);
  });
}

test("a capa muda de cena e conduz às seções", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator("#inicio");
  const initial = await hero.innerText();
  await hero.getByRole("button", { name: "Próxima cena" }).click();
  await expect.poll(() => hero.innerText()).not.toBe(initial);
  await hero.locator('a[href="#sitio"]').first().click();
  await expect(page.locator("#sitio")).toBeInViewport();
  await expect(hero.locator('.poster.active img')).toHaveAttribute('alt', /panorâmica/i);
  await page.locator('.desktop-nav a[href="#visita"]').click();
  await expect(page.locator("#visita")).toBeInViewport();
});

test("o menu móvel devolve o foco e navega até a galeria", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  const open = page.getByRole("button", { name: "Abrir menu" });
  await open.click();
  const gallery = page.locator('a[href="#galeria"]:visible').first();
  await expect(gallery).toBeInViewport();
  await page.keyboard.press("Escape");
  await expect(open).toBeFocused();
  await open.click();
  await gallery.click();
  await expect(page.locator("#galeria")).toBeInViewport();
  await expect(open).toBeVisible();
});

test("o acervo real apresenta o campo e as atividades sem alterar a capa", async ({
  page,
}) => {
  await page.goto("/");
  const field = page.locator("#esportes");
  await expect(field.getByRole("heading")).toContainText("Um campo inteiro");
  await expect(field.locator("img")).toHaveCount(1);
  await expect(field.locator("img")).toHaveAttribute(
    "alt",
    /campo de futebol gramado/i,
  );
  const leisure = page.locator("#mais-lazer");
  for (const activity of [
    "Espaço infantil",
    "Vôlei na grama",
    "Sinuca",
    "Petiscos",
  ]) {
    await expect(
      leisure.getByRole("heading", { name: activity }),
    ).toBeAttached();
  }
  const gallery = page.locator("#galeria");
  await expect(
    gallery.getByText("Galeria de fotos", { exact: true }),
  ).toBeVisible();
  await expect(gallery.locator(".tile img")).toHaveCount(22);
  await expect(gallery.locator(".tile img").first()).toHaveAttribute(
    "src",
    /acervo/,
  );
});

test("a galeria filtra, amplia e aceita setas e Escape", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#galeria");
  const gallery = page.locator("#galeria");
  const items = gallery.getByRole("button", { name: /^Ampliar/i });
  await expect(items.first()).toBeVisible();
  const total = await items.count();
  for (const category of ["Água", "Natureza", "Todas"]) {
    const filter = gallery.getByRole("button", { name: category, exact: true });
    await filter.click();
    await expect(filter).toHaveAttribute("aria-pressed", "true");
    await expect(items.first()).toBeVisible();
    if (category !== "Todas") expect(await items.count()).toBeLessThan(total);
  }
  await expect(items).toHaveCount(total);
  await items.first().click();
  const dialog = page.getByRole("dialog");
  const first = await dialog.innerText();
  await dialog.getByRole("button", { name: "Próxima imagem" }).click();
  await expect.poll(() => dialog.innerText()).not.toBe(first);
  await page.keyboard.press("ArrowLeft");
  await expect.poll(() => dialog.innerText()).toBe(first);
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(items.first()).toBeFocused();
});

test("movimento reduzido e acessibilidade automática", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("html")).not.toHaveCSS("scroll-behavior", "smooth");
  const moving = await page
    .locator("#inicio")
    .evaluate(
      (hero) =>
        hero
          .getAnimations({ subtree: true })
          .filter(
            (animation) =>
              animation.playState === "running" &&
              animation.effect?.getTiming().iterations === Infinity,
          ).length,
    );
  expect(moving).toBe(0);
  const { violations } = await new AxeBuilder({ page }).analyze();
  const failures = violations
    .filter(({ impact }) => impact === "critical" || impact === "serious")
    .map(({ id, nodes }) => ({
      id,
      nodes: nodes.map(({ target, failureSummary }) => ({
        target,
        failureSummary,
      })),
    }));
  expect(failures).toEqual([]);
});

test("metadados, privacidade e canais de contato", async ({ page }) => {
  await page.goto("/");
  const schema = await page
    .locator('script[type="application/ld+json"]')
    .first()
    .textContent();
  expect(JSON.parse(schema!)).toMatchObject({
    name: "Sítio do Marquinhos",
    address: { addressLocality: "Gravataí", addressRegion: "RS" },
  });
  if (!(await page.locator('link[rel="canonical"]').count())) {
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/,
    );
    expect(await (await page.request.get("/robots.txt")).text()).toContain(
      "Disallow: /",
    );
  }
  await expect(page.locator('script[src*="googletagmanager.com"]')).toHaveCount(
    0,
  );
  await expect(
    page.locator('a[href*="instagram.com/sitiodomarquinhosgravatai"]').first(),
  ).toBeAttached();
  const contacts = page.locator('a[href*="wa.me/"]');
  for (const link of await contacts.all()) {
    await expect(link).toHaveAttribute(
      "href",
      /^https:\/\/wa\.me\/55\d{10,11}\?text=\S+$/,
    );
    await expect(link).toHaveAttribute("data-whatsapp-source", /.+/);
    await expect(link).toHaveAttribute(
      "data-contact-intent",
      /^(visit|general|events|groups|tickets)$/,
    );
  }
  await page.goto("/privacidade");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    /privacidade/i,
  );
});

test.describe("galeria móvel", () => {
  test.use({
    hasTouch: true,
    isMobile: true,
    viewport: { width: 390, height: 844 },
  });
  test("um gesto horizontal muda a imagem ampliada", async ({ page }) => {
    await page.goto("/#galeria");
    await page
      .locator("#galeria")
      .getByRole("button", { name: /^Ampliar/i })
      .first()
      .tap();
    const dialog = page.getByRole("dialog");
    const initial = await dialog.innerText();
    const box = await dialog.boundingBox();
    if (!box) throw new Error("Galeria não abriu");
    const session = await page.context().newCDPSession(page);
    const y = box.y + box.height / 2;
    for (const offset of [0.8, 0.6, 0.4, 0.2]) {
      await session.send("Input.dispatchTouchEvent", {
        type: offset === 0.8 ? "touchStart" : "touchMove",
        touchPoints: [{ x: box.x + box.width * offset, y }],
      });
    }
    await session.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    });
    await session.detach();
    await expect.poll(() => dialog.innerText()).not.toBe(initial);
  });
});
