// Mídia editorial de campanha. Só use "photo" para acervo real e licenciado.
export type Media = {
  src: string;
  alt: string;
  kind: "poster" | "photo";
  position?: string;
  mobileSrc?: string;
};
export type GalleryItem = Media & {
  category: string;
  title: string;
  orientation: "landscape" | "portrait";
};
export type Location = { address: string; route: string; embed?: string };
export type Review = {
  text: string;
  author: string;
  source: string;
  date: string;
};
export type Feature = { title: string; description: string; image: Media };

// Fotografias e frames reais do acervo de dezembro de 2026.
const photo = (file: string, alt: string, position = "50% 50%"): Media => ({
  kind: "photo",
  src: `/images/acervo/${file}.webp`,
  alt,
  position,
});

const galleryPhoto = (
  file: string,
  title: string,
  category: string,
  alt: string,
  orientation: GalleryItem["orientation"] = "landscape",
  position = "50% 50%",
): GalleryItem => ({
  ...photo(file, alt, position),
  title,
  category,
  orientation,
});

const water: Media = {
  kind: "photo",
  src: "/file_000000008830820ea145ea09e3192452.webp",
  alt: "Piscinas e tobogãs do Sítio do Marquinhos em um dia de lazer.",
  position: "50% 50%",
};
const picnic: Media = {
  kind: "photo",
  src: "/file_00000000a6c0820ea736fd95c6aa86da.webp",
  alt: "Área coberta de churrasqueiras com mesas e bancos ao lado do gramado.",
  position: "50% 50%",
};

export const site = {
  name: "Sítio do Marquinhos",
  city: "Gravataí",
  state: "RS",
  description:
    "Parque aquático em Gravataí, RS, com piscinas, tobogãs, churrasqueiras e lazer para toda a família. Consulte ingressos e planeje sua visita pelo WhatsApp.",
  instagram: "https://www.instagram.com/sitiodomarquinhosgravatai/",
  facebook: "https://www.facebook.com/SitiodoMarquinhos1/",
  mapsSearch:
    "https://www.google.com/maps/search/?api=1&query=S%C3%ADtio%20do%20Marquinhos%20Gravata%C3%AD&query_place_id=ChIJeyMSynpyGZUR235sJVzD1o4",
  phone: "+55 51 99966-8727",
  streetAddress: "Rua Hélio Dávila, 81 - Neópolis",
  postalCode: "94010-301",
  location: {
    address: "Rua Hélio Dávila, 81 — Neópolis, Gravataí, RS, CEP 94010-301.",
    route:
      "https://www.google.com/maps/dir/?api=1&destination=Rua%20H%C3%A9lio%20D%C3%A1vila%2C%2081%2C%20Ne%C3%B3polis%2C%20Gravata%C3%AD%20RS&destination_place_id=ChIJeyMSynpyGZUR235sJVzD1o4",
  } as Location,
  hours: "Todos os dias, das 8h às 19h",
  parking: "Estacionamento gratuito",
  tickets: null as string | null,
  payment: null as string | null,
  pools: "Piscinas para adultos e crianças",
  slides: "Tobogãs e escorregadores aquáticos completam a diversão.",
  barbecue: "Churrasqueiras",
  nature: null as Feature | null,
  sports: {
    title: "Um campo inteiro para a diversão.",
    description:
      "Reúna os amigos para uma partida de futebol no campo gramado do Sítio, cercado de verde. Uma pausa das piscinas para aproveitar o dia ao ar livre.",
    image: photo(
      "campo-futebol-gramado-gravatai-linhas",
      "Campo de futebol gramado com traves e árvores no Sítio do Marquinhos.",
    ),
  } as Feature,
  leisure: [
    {
      title: "Espaço infantil",
      description:
        "Brinquedos, piscina de bolinhas e cama elástica para os pequenos.",
      image: photo(
        "infantil-01-espaco-kids",
        "Espaço infantil coberto com piscina de bolinhas e cama elástica.",
      ),
    },
    {
      title: "Vôlei na grama",
      description: "Uma partida ao ar livre com a família e os amigos.",
      image: photo(
        "lazer-04-quadra-de-volei-na-grama",
        "Quadra de vôlei delimitada no gramado, junto às árvores.",
      ),
    },
    {
      title: "Sinuca",
      description: "Um momento de lazer também longe da piscina.",
      image: photo(
        "lazer-05-sala-de-sinuca",
        "Sala coberta com mesas de sinuca.",
        "50% 67%",
      ),
    },
    {
      title: "Petiscos",
      description: "Uma pausa saborosa entre um mergulho e outro.",
      image: photo(
        "gastronomia-01-porcao-de-petiscos",
        "Porção de petiscos servida com limão e acompanhamentos.",
        "50% 61%",
      ),
    },
  ] as Feature[],
  events: { details: null as string | null },
  reviews: [] as Review[],
  hero: [
    {
      kind: "photo",
      src: "/images/hero/file_00000000151c820eaf7a5fab837543d5.webp",
      alt: "Vista aérea das piscinas e tobogãs do Sítio do Marquinhos.",
      position: "50% 50%",
    },
    {
      kind: "photo",
      src: "/images/hero/file_000000000efc820eb51f3a3ec7a8d893.webp",
      alt: "Vista aérea panorâmica do Sítio do Marquinhos em Gravataí.",
      position: "50% 65%",
    },
    {
      kind: "photo",
      src: "/images/hero/file_000000000628820eb6a6e6b7c3423a63.webp",
      alt: "Vista aérea frontal da área de lazer do Sítio do Marquinhos.",
      position: "45% 50%",
    },
  ] as [Media, ...Media[]],
  welcome: {
    kind: "photo",
    src: "/file_00000000be40820eac68c4bae065b50b.webp",
    alt: "Lojinha do Sítio do Marquinhos com boias coloridas, acessórios para piscina e freezer de sorvetes.",
    position: "50% 40%",
  } as Media,
  dive: water,
  lunch: picnic,
  invitation: photo(
    "aerea-02-piscinas-vista-diagonal",
    "Vista aérea diagonal das três piscinas do parque.",
    "50% 50%",
  ),
  gallery: [
    galleryPhoto(
      "aerea-01-tres-piscinas-vista-superior",
      "As piscinas vistas do alto",
      "Água",
      "Vista aérea superior das três piscinas e da área dos tobogãs.",
    ),
    galleryPhoto(
      "piscinas-01-agua-azul-e-tobogas",
      "Um convite ao mergulho",
      "Água",
      "Água azul da piscina com tobogãs ao fundo.",
      "portrait",
    ),
    galleryPhoto(
      "churrasqueiras-01-espaco-coberto-mesas-e-bancos",
      "Churrasco com a turma",
      "Churrasco",
      "Fileira de mesas e bancos na área coberta de churrasqueiras.",
    ),
    galleryPhoto(
      "churrasqueiras-03-area-verde-com-mesas",
      "Sombra e natureza",
      "Natureza",
      "Mesas de piquenique em meio a árvores e bambus.",
      "portrait",
      "50% 65%",
    ),
    galleryPhoto(
      "piscinas-02-toboga-espiral",
      "Tobogã em espiral",
      "Água",
      "Tobogã azul em espiral visto de dentro da piscina.",
      "portrait",
    ),
    galleryPhoto(
      "infantil-02-piscina-de-bolinhas-e-cama-elastica",
      "Diversão dos pequenos",
      "Lazer",
      "Piscina de bolinhas colorida e cama elástica no espaço infantil.",
    ),
    galleryPhoto(
      "piscinas-12-complexo-aquatico-vista-elevada",
      "Piscinas e escorregadores",
      "Água",
      "Vista elevada das piscinas e dos escorregadores.",
      "portrait",
    ),
    galleryPhoto(
      "estrutura-01-lojinha-boias-e-acessorios",
      "Lojinha do sítio",
      "Estrutura",
      "Boias coloridas, acessórios e freezer de sorvetes na lojinha.",
    ),
    galleryPhoto(
      "churrasqueiras-04-mesas-em-meio-aos-bambus",
      "Piquenique entre os bambus",
      "Natureza",
      "Mesa e bancos de madeira em uma área arborizada.",
      "portrait",
    ),
    galleryPhoto(
      "piscinas-06-toboga-largo",
      "Tobogã largo",
      "Água",
      "Tobogã largo azul desembocando na piscina.",
      "portrait",
    ),
    galleryPhoto(
      "aerea-04-area-de-churrasqueiras-cobertas",
      "Área de churrasqueiras",
      "Churrasco",
      "Vista aérea dos espaços cobertos de churrasco e do gramado central.",
    ),
    galleryPhoto(
      "piscinas-07-cascata-de-agua",
      "Cascata do tobogã",
      "Água",
      "Água caindo do tobogã na piscina.",
      "portrait",
    ),
    galleryPhoto(
      "estrutura-02-espaco-rustico-de-convivencia-organizado",
      "Espaço de convivência",
      "Estrutura",
      "Ambiente coberto com decoração rústica, mesas e bancos.",
    ),
    galleryPhoto(
      "churrasqueiras-02-corredor-de-mesas-cobertas",
      "Mesas cobertas",
      "Churrasco",
      "Corredor coberto com mesas, bancos e churrasqueiras.",
      "portrait",
    ),
    galleryPhoto(
      "piscinas-04-tobogas-vista-da-agua",
      "Escorregadores aquáticos",
      "Água",
      "Escorregadores e rampas azuis vistos da piscina.",
      "portrait",
    ),
    galleryPhoto(
      "churrasqueiras-05-piquenique-na-sombra",
      "Um descanso na sombra",
      "Natureza",
      "Mesa de piquenique sombreada diante do gramado.",
      "portrait",
    ),
    galleryPhoto(
      "lazer-06-mesa-de-sinuca",
      "Mesa de sinuca",
      "Lazer",
      "Mesa de sinuca com luz natural e vista para a área da piscina.",
      "portrait",
    ),
    galleryPhoto(
      "piscinas-09-vista-do-alto-do-toboga",
      "Vista do alto do tobogã",
      "Água",
      "Vista das piscinas através da cortina de água do tobogã.",
      "portrait",
    ),
    galleryPhoto(
      "estrutura-03-palco-show-ao-vivo",
      "Palco para show ao vivo",
      "Estrutura",
      "Palco com equipamentos de som, decoração rústica e bandeira do Rio Grande do Sul.",
    ),
    galleryPhoto(
      "piscinas-11-mergulho-e-respingos",
      "Diversão na água",
      "Água",
      "Respingos de água na piscina após um mergulho.",
      "portrait",
    ),
    galleryPhoto(
      "churrasqueiras-07-espacos-na-natureza",
      "Churrasqueiras ao ar livre",
      "Churrasco",
      "Churrasqueiras e mesas distribuídas entre árvores e gramado.",
      "portrait",
    ),
    galleryPhoto(
      "piscinas-08-reflexos-ao-entardecer",
      "Fim de tarde",
      "Água",
      "Reflexos do sol na água da piscina ao entardecer.",
      "portrait",
    ),
  ] as GalleryItem[],
  validation: {
    checked: "2026-12-12",
    officialProfile: ["hours", "parking", "pools", "barbecue"],
    pending: [
      "temporada",
      "whatsapp",
      "tickets",
      "payment",
      "nature",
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
