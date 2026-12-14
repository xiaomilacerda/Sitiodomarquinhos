// Mídia editorial de campanha. Só use "photo" para acervo real e licenciado.
export type Media = {
  src: string;
  alt: string;
  kind: "poster" | "photo";
  position?: string;
  mobileSrc?: string;
};
export type GalleryItem = Media & { category: string; title: string };
export type Location = { address: string; route: string; embed: string };
export type Review = {
  text: string;
  author: string;
  source: string;
  date: string;
};
export type Feature = { title: string; description: string; image: Media };

const summer: Media = {
  kind: "poster",
  src: "/images/hero/cartaz-0.webp",
  alt: "Ilustração de um sol dourado sobre a água azul entre palmeiras.",
  position: "74% 50%",
};
const green: Media = {
  kind: "poster",
  src: "/images/hero/cartaz-1.webp",
  alt: "Ilustração de um tucano de bico amarelo entre folhagens.",
  position: "79% 50%",
};
const dusk: Media = {
  kind: "poster",
  src: "/images/hero/cartaz-2.webp",
  alt: "Ilustração do entardecer em tons de coral e dourado.",
  position: "74% 50%",
};
const water: Media = {
  kind: "photo",
  src: "/file_000000008830820ea145ea09e3192452.png",
  alt: "Piscinas e tobogãs do Sítio do Marquinhos em um dia de lazer.",
  position: "50% 50%",
};
const picnic: Media = {
  kind: "photo",
  src: "/file_00000000a6c0820ea736fd95c6aa86da.png",
  alt: "Área coberta de churrasqueiras com mesas e bancos ao lado do gramado.",
  position: "50% 50%",
};

export const site = {
  name: "Sítio do Marquinhos",
  city: "Gravataí",
  state: "RS",
  description:
    "Piscinas para adultos e crianças, churrasqueiras e lazer em família em Gravataí, na região metropolitana de Porto Alegre. Planeje sua visita ao Sítio do Marquinhos.",
  instagram: "https://www.instagram.com/sitiodomarquinhosgravatai/",
  facebook: "https://www.facebook.com/SitiodoMarquinhos1/",
  mapsSearch:
    "https://www.google.com/maps/search/?api=1&query=S%C3%ADtio%20do%20Marquinhos%2C%20Gravata%C3%AD%2C%20RS",
  location: null as Location | null,
  hours: "Todos os dias, das 8h às 19h",
  parking: "Estacionamento gratuito",
  tickets: null as string | null,
  payment: null as string | null,
  pools: "Piscinas para adultos e crianças",
  slides: null as string | null,
  barbecue: "Churrasqueiras",
  nature: null as Feature | null,
  sports: null as Feature | null,
  events: { details: null as string | null },
  reviews: [] as Review[],
  hero: [
    { kind: "photo", src: "/images/hero/file_00000000151c820eaf7a5fab837543d5.png", alt: "Vista aérea das piscinas e tobogãs do Sítio do Marquinhos.", position: "50% 50%" },
    { kind: "photo", src: "/images/hero/file_000000000efc820eb51f3a3ec7a8d893.png", alt: "Vista aérea panorâmica do Sítio do Marquinhos em Gravataí.", position: "50% 65%" },
    { kind: "photo", src: "/images/hero/file_000000000628820eb6a6e6b7c3423a63.png", alt: "Vista aérea frontal da área de lazer do Sítio do Marquinhos.", position: "45% 50%" },
  ] as [Media, ...Media[]],
  welcome: {
    kind: "photo",
    src: "/file_00000000be40820eac68c4bae065b50b.png",
    alt: "Lojinha do Sítio do Marquinhos com boias coloridas, acessórios para piscina e freezer de sorvetes.",
    position: "50% 40%",
  } as Media,
  dive: water,
  lunch: picnic,
  invitation: dusk,
  gallery: [
    { ...water, category: "Água", title: "Primeiro mergulho" },
    { ...green, category: "Natureza", title: "Entre as folhas" },
    { ...picnic, category: "Encontros", title: "Hora do churrasco" },
    { ...summer, category: "Água", title: "Reflexos de verão" },
    { ...dusk, category: "Natureza", title: "Fim de tarde" },
  ] as GalleryItem[],
  validation: {
    checked: "2026-12-12",
    officialProfile: ["hours", "parking", "pools", "barbecue"],
    pending: [
      "temporada",
      "whatsapp",
      "location",
      "tickets",
      "payment",
      "slides",
      "nature",
      "sports",
      "events",
      "reviews",
      "media",
    ],
  },
};
export const navigation = [
  ["inicio", "Início"],
  ["sitio", "O Sítio"],
  ["experiencias", "Experiências"],
  ["galeria", "Galeria"],
  ["visita", "Ingressos"],
  ["localizacao", "Como chegar"],
];
