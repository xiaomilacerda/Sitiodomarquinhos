const messages = {
  tickets:
    "Olá, vim pelo site, gostaria de comprar um ingresso",
  barbecue: "Olá! Vim pelo site do Sítio do Marquinhos. Gostaria de consultar a disponibilidade de churrasqueiras e os valores dos ingressos para o meu grupo.",
  events:
    "Olá, Marquinhos! Conheci o Sítio pelo site e gostaria de receber informações e um orçamento para realizar uma confraternização.",
  visit:
    "Olá, Marquinhos! Vim pelo site e quero planejar uma visita ao Sítio. Quais são os dias e horários de funcionamento?",
  groups:
    "Olá, Marquinhos! Conheci o Sítio pelo site. Quais são as orientações para organizar uma visita em grupo?",
  general:
    "Olá, Marquinhos! Conheci o Sítio pelo site e gostaria de tirar uma dúvida.",
};

export type ContactIntent = keyof typeof messages;

export function whatsappLink(
  intent: ContactIntent,
  number = "5551999668727",
): string | null {
  const digits = number
    .trim()
    .replace(/[\s().-]/g, "")
    .replace(/^\+/, "");
  // DDD brasileiro válido, seguido de número fixo ou celular.
  if (
    !/^55(?:1[1-9]|2[12478]|3[1-578]|4[1-9]|5[1345]|6[1-9]|7[134579]|8[1-9]|9[1-9])(?:[2-5]\d{7}|9\d{8})$/.test(
      digits,
    )
  ) {
    return null;
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(messages[intent])}`;
}

export const whatsappAvailable = whatsappLink("general") !== null;
