import { site, type Media } from "./site";

export type Guide = {
  path: string;
  label: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  image: Media;
  sections: { heading: string; paragraphs: string[]; image?: Media; directions?: boolean }[];
};

export const guides: Guide[] = [
  {
    path: "/parque-aquatico",
    label: "Piscinas e tobogãs",
    title: "Piscinas e tobogãs em Gravataí, RS | Sítio do Marquinhos",
    description:
      "Conheça as piscinas para adultos e crianças, os tobogãs e as atrações do Sítio do Marquinhos, parque aquático em Gravataí, perto de Porto Alegre.",
    heading: "Parque aquático em Gravataí para toda a família",
    intro:
      "O Sítio do Marquinhos reúne piscinas, tobogãs, áreas de lazer e natureza no bairro Neópolis, em Gravataí. É uma opção de passeio de um dia para famílias e grupos de amigos da região metropolitana de Porto Alegre.",
    image: {
      kind: "photo",
      src: "/images/acervo/aerea-01-tres-piscinas-vista-superior.webp",
      alt: "Vista aérea das três piscinas e escorregadores do parque aquático Sítio do Marquinhos em Gravataí",
    },
    sections: [
      {
        heading: "Piscinas para adultos e crianças",
        paragraphs: [
          "A área aquática conta com piscinas para públicos de diferentes idades e escorregadores que fazem parte da diversão. Na vista aérea, você pode comparar a posição das três piscinas e combinar um ponto de encontro com a família antes de sair de casa.",
          "Planeje a visita de acordo com o perfil da sua família. Crianças devem permanecer sob a supervisão de um adulto responsável. Confirme com a equipe as regras de utilização das piscinas e atrações e as condições de funcionamento no dia escolhido.",
        ],
        image: {
          kind: "photo",
          src: "/images/acervo/piscinas-04-tobogas-vista-da-agua.webp",
          alt: "Tobogãs e escorregadores azuis vistos da piscina do parque",
        },
      },
      {
        heading: "Tobogãs, esporte e lazer fora da água",
        paragraphs: [
          "Entre os mergulhos, aproveite o campo de futebol gramado, a quadra de vôlei na grama e a sala de sinuca. Os pequenos contam também com um espaço infantil coberto, com brinquedos, piscina de bolinhas e cama elástica.",
          "O espaço de convivência e as áreas de churrasco permitem organizar um passeio com pessoas que preferem descansar ou conversar enquanto outras se divertem nas piscinas. Consulte a equipe sobre as atividades disponíveis no dia.",
        ],
        image: site.sports.image,
      },
      {
        heading: "Organize seu dia de lazer",
        paragraphs: [
          "O horário divulgado é das 8h às 19h, todos os dias. Antes de sair, confirme a abertura, o valor dos ingressos e as orientações de acesso. Leve roupas de banho, toalha, protetor solar e os itens pessoais necessários para passar o dia.",
          "O parque fica na Rua Hélio Dávila, 81, bairro Neópolis, Gravataí, RS. O atendimento para compra de ingresso e dúvidas é realizado pelo WhatsApp oficial.",
        ],
      },
    ],
  },
  {
    path: "/churrasqueiras",
    label: "Churrasqueiras e lazer",
    title: "Churrasqueiras em Gravataí, RS | Sítio do Marquinhos",
    description:
      "Conheça as churrasqueiras cobertas, mesas, bancos, gramado e piscinas do Sítio do Marquinhos. Planeje seu churrasco em família em Gravataí, RS.",
    heading: "Churrasqueiras e lazer em Gravataí",
    intro:
      "Quer reunir a família ou os amigos para um churrasco e aproveitar as piscinas no mesmo dia? No Sítio do Marquinhos, áreas cobertas e espaços arborizados fazem parte da estrutura de lazer.",
    image: {
      kind: "photo",
      src: "/images/acervo/churrasqueiras-01-espaco-coberto-mesas-e-bancos.webp",
      alt: "Área coberta com churrasqueiras, mesas e bancos no Sítio do Marquinhos",
    },
    sections: [
      {
        heading: "Espaços cobertos para seu churrasco",
        paragraphs: [
          "As churrasqueiras ficam distribuídas por áreas cobertas com mesas e bancos e pontos ao ar livre junto à vegetação. Assim, seu grupo pode organizar o almoço e compartilhar um momento de descanso em meio à natureza.",
          "Antes da visita, consulte o atendimento para saber se é necessário reservar uma churrasqueira, quais utensílios é permitido levar e quais são as condições para utilização do espaço. Informe quantas pessoas vão participar e a data desejada.",
        ],
        image: {
          kind: "photo",
          src: "/images/acervo/aerea-04-area-de-churrasqueiras-cobertas.webp",
          alt: "Vista aérea das áreas cobertas de churrasco e do gramado",
        },
      },
      {
        heading: "Diversão para toda a turma",
        paragraphs: [
          "O passeio não precisa terminar depois do almoço. Há piscinas e tobogãs para aproveitar a água, campo de futebol gramado, vôlei e sala de sinuca. Quem prefere ficar longe da piscina pode desfrutar das áreas de convivência.",
          "Para grupos com crianças, o espaço infantil oferece opções de brincadeira. Mantenha os pequenos acompanhados por responsáveis e verifique as regras de cada atração.",
        ],
        image: {
          kind: "photo",
          src: "/images/acervo/churrasqueiras-04-mesas-em-meio-aos-bambus.webp",
          alt: "Mesa de churrasco e piquenique cercada de bambus",
        },
      },
      {
        heading: "Encontros e confraternizações",
        paragraphs: [
          "Se você está planejando uma reunião de amigos, encontro familiar ou confraternização, fale com a equipe para consultar disponibilidade, condições e orçamento. O Sítio também dispõe de espaço de convivência e palco para shows ao vivo; confirme a programação e as condições antes de contratar.",
          "O Sítio fica em Neópolis, Gravataí, e divulga estacionamento gratuito. Consulte os ingressos e organize sua chegada com antecedência, especialmente em datas de maior movimento.",
        ],
      },
    ],
  },
  {
    path: "/ingressos",
    label: "Ingressos e como chegar",
    title: "Ingressos e como chegar | Sítio do Marquinhos Gravataí",
    description:
      "Consulte ingressos pelo WhatsApp do Sítio do Marquinhos, confira o endereço em Neópolis, Gravataí, horário de funcionamento e dicas para a visita.",
    heading: "Ingressos, horários e como chegar",
    intro:
      "Planeje um dia no Sítio do Marquinhos, em Gravataí. O atendimento oficial de ingressos é feito pelo WhatsApp, onde a equipe pode confirmar valores, condições e disponibilidade para a data da sua visita.",
    image: {
      kind: "photo",
      src: "/images/acervo/hero-01-piscinas-parque-aquatico-sitio-do-marquinhos.webp",
      alt: "Vista panorâmica da estrutura de lazer do Sítio do Marquinhos",
    },
    sections: [
      {
        heading: "Como comprar o ingresso",
        paragraphs: [
          "Use o botão de compra para abrir uma conversa com o WhatsApp oficial do parque. Informe a data planejada, o número de adultos e crianças e, se for o caso, que deseja utilizar uma churrasqueira.",
          "Os valores, regras para crianças e formas de pagamento devem ser confirmados diretamente com a equipe. Aguarde a confirmação da equipe antes de considerar a visita reservada.",
        ],
      },
      {
        heading: "Horário de funcionamento e endereço",
        paragraphs: [
          site.hours +
            ". Confirme a abertura no dia escolhido, principalmente em caso de alteração do clima, feriados ou programação especial.",
          site.location.address +
            " Há estacionamento gratuito no local.",
        ],
      },
      {
        heading: "Como chegar de Porto Alegre ou Cachoeirinha",
        directions: true,
        paragraphs: [
          "No Google Maps, selecione seu ponto de partida e confira se o destino é o Sítio do Marquinhos, em Neópolis, Gravataí. Se a turma vier em carros separados, compartilhe o mesmo destino com todos e confira o trânsito antes de sair.",
        ],
      },
      {
        heading: "O que levar e como aproveitar a visita",
        paragraphs: [
          "Para aproveitar as piscinas, separe roupas adequadas para banho, toalhas, protetor solar e os itens pessoais de sua família. Consulte previamente as orientações do parque sobre alimentação, bebidas e utilização das churrasqueiras.",
          "Conheça as piscinas, os tobogãs e os espaços de lazer nas fotografias reais do site. Caso pretenda organizar um churrasco ou confraternização, informe à equipe para receber as condições adequadas ao seu grupo.",
        ],
        image: {
          kind: "photo",
          src: "/images/acervo/churrasqueiras-03-area-verde-com-mesas.webp",
          alt: "Área verde com mesas e bancos para descanso no parque",
        },
      },
    ],
  },
];

export const guideByPath = (path: string) => {
  const guide = guides.find((item) => item.path === path);
  if (!guide) throw new Error("Guia não encontrado");
  return guide;
};
