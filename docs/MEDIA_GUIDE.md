# Guia de captação e substituição

## Situação do acervo

Não recebemos fotografias, vídeos ou termos de autorização do Sítio. Os cartazes gráficos desta versão são composições temáticas originais desenhadas em código. O sol, a água, a boia, a vegetação, o tucano e a churrasqueira são motivos de campanha. Eles não documentam equipamentos, paisagem, fauna ou dependências do estabelecimento. A galeria identifica as ilustrações e o modo de desenvolvimento indica os espaços a trocar.

As fotos e filmagens de todas as linhas abaixo **aguardam autorização**. Não baixe fotos dos perfis públicos ou de visitantes para preencher as vagas.

| Destino | Pasta pública | Arquivo de trabalho recomendado | Composição |
| --- | --- | --- | --- |
| Capa, até três cenas | images/hero | 2880 × 1620, 16:9. Versão vertical 1440 × 1800, 4:5 | Plano aberto com ação no terço direito. No celular, reservar a parte superior para a transição com o texto e manter a ação central. |
| Boas-vindas | images/natureza | 1800 × 1800, 1:1 | Plano médio de chegada ou encontro, margem para o arco e o selo no canto inferior direito. |
| Piscinas | images/piscinas | 3000 × 1500, 2:1. Recorte móvel 1440 × 1440 | Água em primeiro plano, reflexos, bordas reais e contexto à direita. Deixar o lado esquerdo limpo para a chamada. |
| Churrasqueiras | images/churrasqueiras | 1800 × 1800, 1:1 | Brasa e preparo da refeição. Concentrar o assunto no centro do recorte oval. |
| Áreas verdes e esportes | images/natureza, images/esportes | 2000 × 1800, 10:9 | Captar apenas ambientes e modalidades verificados com o responsável. Registrar circulação, sombra e convivência sem prometer serviços. |
| Eventos | images/eventos | 2400 × 1600, 3:2 | Após confirmação, registrar um encontro autorizado. A faixa de orçamento hoje é tipográfica. É possível usar a imagem na galeria. |
| Galeria | images/galeria | 2400 × 1600 ou 1600 × 2000 | Alternar planos abertos e detalhes. A miniatura corta as bordas, a ampliação mostra a imagem completa. |
| Convite final | images/hero | 2880 × 1440, 2:1 | Luz de fim de tarde, contraste e pessoas no lado direito. |
| Compartilhamento | social.png | 1200 × 630 | Marca e ideia principal no centro seguro. Exportar separadamente após a troca da arte. |
| Vídeo opcional | videos | 1920 × 1080, 16:9 | Clipe curto e silencioso, sem áudio obrigatório. O site atual usa somente pôsteres estáticos com animação em CSS. |

## Antes da captação

1. Confirmar a lista de ambientes, o dia e as áreas interditadas com a equipe. Escolher o início da manhã ou o fim da tarde, com luz lateral. Testar polarizador para controlar reflexos sem apagar a textura da água.
2. Registrar fotógrafo, titular, licença para internet, campanhas e recortes, créditos, vigência e prova de consentimento de cada pessoa identificável. Exigir autorização específica do responsável para menores. Evitar rostos de visitantes incidentais. Guardar os termos em local privado.
3. Para drone, verificar operador, permissão do proprietário, restrições do espaço aéreo e regras aplicáveis da ANAC, DECEA e Anatel. Não sobrevoar banhistas nem aproximar o equipamento das pessoas. Se não houver condições seguras, usar câmera em posição elevada autorizada.
4. Não alterar a dimensão real dos ambientes. Evitar enquadramentos que deem a entender a existência de equipamentos externos ou condições comerciais não confirmadas.

## Como aplicar uma foto

Exporte uma cópia em WebP ou AVIF, sRGB, sem coordenadas ou metadados pessoais. Busque menos de 450 KB para a capa e 250 KB por foto secundária. Preserve os originais fora do Git. Use nomes em minúsculas sem espaços e um novo nome a cada atualização.

Em `src/config/site.ts`, crie um objeto do tipo `Media`. O exemplo mostra apenas o formato, com caminhos que dependem do acervo.

```ts
const capa: Media = {
  kind: "photo",
  src: "/images/hero/capa-autorizada.webp",
  mobileSrc: "/images/hero/capa-vertical.webp",
  position: "68% 50%",
  alt: "Substituir por uma descrição objetiva do que aparece na foto.",
};
```

- Troque a lista `hero` por uma ou mais fotos. A boia animada pertence só ao primeiro cartaz original. Reflexos decorativos somem com o tipo `photo`.
- Atualize `welcome`, `dive`, `lunch`, `invitation` e `gallery`. Na galeria, use caminhos únicos e acrescente `category` e `title`. Troque o conjunto de uma vez para evitar misturar cartazes e fotos. Os testes esperam as categorias Água e Natureza.
- O recorte móvel opcional entra até 640 px. Nas imagens horizontais, mantenha contraste por trás dos botões. Para mudar o enquadramento, revise `position` e os estilos de `.scene`, `.water` e `.poster`. Confira se nenhum rosto some em 320, 390, 768, 1024 e 1920 px.
- Abra a página em desenvolvimento e revise o texto alternativo, o crédito contratual, o contraste e o carregamento. Remova os cartazes sem uso da distribuição final depois de aprovar as fotos. Atualize a lista de pendências e repita os testes e o Lighthouse.
