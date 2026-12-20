import { expect, test } from "@playwright/test";
import { whatsappLink } from "../src/lib/contact";

test("recusa números ausentes, incompletos ou com caracteres indevidos", () => {
  for (const phone of [
    "",
    " ",
    "123",
    "55519999999999",
    "5551999999999?text=x",
  ]) {
    expect(whatsappLink("visit", phone)).toBeNull();
  }
});

test("normaliza o número e preserva cada mensagem após a codificação", () => {
  const messages = new Set<string>();
  for (const intent of [
    "tickets",
    "barbecue",
    "events",
    "visit",
    "groups",
    "general",
  ] as const) {
    const link = whatsappLink(intent, "+55 (51) 99999-9999");
    expect(link).toMatch(/^https:\/\/wa\.me\/5551999999999\?text=\S+$/);
    const message = new URL(link!).searchParams.get("text")!;
    expect(message).toBeTruthy();
    messages.add(message);
    if (intent === "tickets") {
      expect(message).toBe(
        "Olá, vim pelo site, gostaria de comprar um ingresso",
      );
    }
    if (intent === "events") {
      expect(message).toBe(
        "Olá, Marquinhos! Conheci o Sítio pelo site e gostaria de receber informações e um orçamento para realizar uma confraternização.",
      );
    }
  }
  expect(messages.size).toBe(6);
});

test("os guias encaminham cada consulta ao WhatsApp oficial", async ({page}) => {
 for (const path of ["/churrasqueiras","/parque-aquatico","/ingressos"]) {
  await page.goto(path);
  const link=page.locator('[data-whatsapp-source="guia-introducao"]');
  await expect(link).toHaveAttribute("href", whatsappLink(path==="/churrasqueiras"?"barbecue":"tickets")!);
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("script[src*='facebook.net'],script[src*='googletagmanager.com']")).toHaveCount(0);
 }
});
