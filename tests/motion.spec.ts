import { expect, test, type Locator } from "@playwright/test";

async function expectStill(hero: Locator, duration: number) {
  const unchanged = await hero.evaluate((element, ms) => {
    return new Promise<boolean>((resolve) => {
      const observer = new MutationObserver(() => finish(false));
      const timer = setTimeout(() => finish(true), ms);
      function finish(result: boolean) {
        observer.disconnect();
        clearTimeout(timer);
        resolve(result);
      }
      observer.observe(element, { attributeFilter: ["data-scene"] });
    });
  }, duration);
  expect(unchanged, "A cena mudou durante a pausa").toBe(true);
}

test("a capa avança sozinha em até dez segundos", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator("#inicio");
  await expect(hero).toHaveAttribute("data-scene", "1");
  await expect(hero).toHaveAttribute("data-scene", "2", { timeout: 10_000 });
});

test("a pausa interrompe a troca automática até a retomada", async ({
  page,
}) => {
  await page.goto("/");
  const hero = page.locator("#inicio");
  await hero.getByRole("button", { name: "Pausar animações" }).click();
  const resume = hero.getByRole("button", { name: "Retomar animações" });
  await expect(resume).toBeVisible();
  await expect(hero).toHaveAttribute("data-scene", "1");
  await expectStill(hero, 10_000);
  await resume.click();
  await expect(hero).toHaveAttribute("data-scene", "2", { timeout: 10_000 });
});

test("com movimento reduzido a cena só muda por escolha do visitante", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const hero = page.locator("#inicio");
  await expect(hero).toHaveAttribute("data-scene", "1");
  await expectStill(hero, 8_500);
  await hero.getByRole("button", { name: "Próxima cena" }).click();
  await expect(hero).toHaveAttribute("data-scene", "2");
});
