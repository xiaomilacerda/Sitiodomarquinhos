# Sítio do Marquinhos

Site em português para planejar um dia em família em Gravataí, RS. A direção de arte **Verão inesquecível** usa ilustrações originais, água em movimento e cores de campanha. A versão de revisão não contém fotos das instalações. Consulte as [pendências de publicação](docs/PENDENCIAS.md).

![Cartaz da campanha de verão do Sítio do Marquinhos](public/social.png)

## Começar

Use Node.js 24 e npm. O projeto aceita Node a partir de 22.14. No terminal, execute os comandos abaixo. A branch main contém a versão para publicação.

```sh
git clone --branch main https://github.com/xiaomilacerda/Sitiodomarquinhos.git
cd Sitiodomarquinhos
npm ci
cp .env.example .env.local
npm run dev
```

Abra [localhost:3000](http://localhost:3000). Em desenvolvimento, uma legenda pequena indica onde entram as fotos. A prévia de produção mantém as ilustrações sem as etiquetas de edição.

## Estrutura

- **Next.js App Router, React, TypeScript e Tailwind CSS.** A página e a maior parte das seções são renderizadas no servidor. A tipografia Plus Jakarta Sans usa Next Font com arquivo local instalado pelo Fontsource.
- **Interface.** `src/components/layout` contém a navegação e o rodapé. `sections` reúne capa, experiências, galeria e visita. `ui` concentra mídia, marca, consentimento e contato. As folhas de estilo ficam em `src/styles`.
- **Movimento.** A capa alterna três cartazes a cada sete segundos. O elemento canvas anima reflexos sobre a água, com uma boia em camada independente e ondulações ao toque ou ao mover o ponteiro. O controle de pausa fica junto às setas. A animação automática para quando a capa sai de vista ou a aba fica oculta. O módulo `animations/Motion.tsx` carrega GSAP e ScrollTrigger ao se aproximar das experiências. A rolagem é nativa. A galeria usa encaixe horizontal, teclado, botão de ampliação e gestos em `src/hooks/useSwipe.ts`. O site respeita a preferência de movimento reduzido e oferece pausa no rodapé.
- **Rotas.** A página principal é `/`. O aviso de privacidade fica em `/privacidade`. Metadados, dados estruturados e decisões de indexação estão em `src/lib/seo.ts` e nos arquivos de rota do Next em `src/app`.

## Configuração

Use `.env.local` no ambiente de trabalho e as variáveis do projeto na hospedagem. Deixe vazios os valores ainda desconhecidos. Reinicie o servidor ou gere um novo build a cada alteração. Tudo que começa com `NEXT_PUBLIC_` é público.

| Variável | Uso |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Origem HTTPS definitiva sem caminho, porta local ou parâmetros. Define canonical, compartilhamento e sitemap. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Número brasileiro confirmado com 55, DDD e telefone. |
| `NEXT_PUBLIC_GA_ID` | Identificador do fluxo web GA4 iniciado por G-. Só carrega o script após consentimento. |
| `GOOGLE_SITE_VERIFICATION` | Valor do atributo content da meta de verificação da propriedade de prefixo de URL. |
| `ALLOW_INDEXING` | Fora da Vercel, use true apenas no build público autorizado e com domínio válido. Na Vercel, a decisão usa VERCEL_ENV. |

Sem URL válida ou em desenvolvimento e previews, a página envia noindex e o robots bloqueia rastreamento. A produção na Vercel requer que VERCEL_ENV esteja disponível no build. Na ausência de NEXT_PUBLIC_SITE_URL, o build de produção usa VERCEL_PROJECT_PRODUCTION_URL. Sem uma origem válida, o sitemap não anuncia URLs.

### Informações comerciais e fotos

Edite [site.ts](src/config/site.ts). Os campos `hours`, `parking`, `pools` e `barbecue` vêm do perfil do Sítio. Inclua somente texto verificado em `tickets`, `payment`, `events.details` e `slides`. Confirme a atribuição da fonte se o horário mudar. Verifique também o texto editorial e a descrição para SEO.

- Em `location`, informe o endereço completo, a URL da rota e a URL de incorporação do mapa nos campos `address`, `route` e `embed`. Teste o portão correto antes de ativar. Enquanto o valor for nulo, há uma pesquisa no Maps e um convite para confirmar o acesso.
- Em `nature` e `sports`, use objetos com `title`, `description` e `image`. Para depoimentos, preencha `reviews` com `text`, `author`, `source` e `date` após verificar permissão. Listas vazias não exibem avaliações.
- Para ajustar as imagens, siga o [guia de mídia](docs/MEDIA_GUIDE.md). A [pesquisa](docs/RESEARCH.md) registra referências e fontes. Atualize a data e os campos de `validation` quando houver alteração.

### Contato e análise

O componente `Contact` usa `whatsappLink` de [contact.ts](src/lib/contact.ts). O número passa por validação sintática. A titularidade exige conferência humana. Os cinco assuntos são ingressos, eventos, visita, grupos e dúvida geral. A conversa é aberta para revisão do visitante. O site não envia a mensagem automaticamente. Sem número válido, o Instagram recebe os links de consulta e o botão flutuante fica oculto.

Antes de ativar GA4, revise o aviso de privacidade e desative a medição otimizada do fluxo web, inclusive cliques de saída, para evitar captura automática de links completos. Confira a coleta no DebugView após aceitar os cookies. O evento `whatsapp_click` contém somente os parâmetros próprios `source_section` e `contact_intent`. Cadastre ambos como dimensões de evento. Não registre texto de mensagens, telefone ou dados do visitante. A permissão pode ser revista no rodapé e na página de privacidade. Verifique também o cenário de recusa.

## Qualidade

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install --with-deps chromium
npm test
npm start
```

O Playwright inicia o build na porta 3100 durante a suíte. Para uma instância já ativa, defina `PLAYWRIGHT_BASE_URL`. No Linux local, o runner usa o Chromium do sistema se disponível. O GitHub Actions executa instalação limpa, lint, tipos, build e testes. O artefato playwright guarda capturas e rastros de falhas por sete dias. Veja o [relatório de testes](docs/TEST_REPORT.md).

Para repetir a auditoria após iniciar a aplicação, execute em outro terminal com o Chrome disponível.

```sh
npx lighthouse@13.8.0 http://localhost:3000 --chrome-flags="--headless" --output=html --output-path=./lighthouse.html
```

## Implantação após aprovação

1. Valide a [lista de pendências](docs/PENDENCIAS.md) e revise o pull request. Mantenha o acesso de revisão restrito. Não importe o projeto em uma configuração que publique automaticamente a branch principal antes de obter autorização.
2. Após autorização, integre a branch em main. Na Vercel, use Add New → Project, selecione o repositório do GitHub e a raiz do projeto. Use o preset Next.js, Node 24, instalação com npm ci, build com npm run build e a saída padrão. Escolha main para produção.
3. Insira as variáveis separadamente por ambiente. Use o domínio definitivo em produção e mantenha análise real desativada em testes. Ative a exposição das variáveis de sistema da Vercel para disponibilizar VERCEL_ENV. Com o destino aprovado, execute o deploy.
4. Em Settings → Domains, adicione o domínio e o alias desejado. No provedor de DNS, copie os registros indicados pela Vercel, sem alterar os registros de e-mail. Aguarde validação e certificado TLS. Redirecione aliases para a origem canônica e confira a versão com HTTPS.
5. Confirme a página, as imagens sociais, os contatos em celular, o aviso de privacidade, o mapa e os caminhos /robots.txt e /sitemap.xml. Verifique index, follow e o domínio canônico na versão pública.
6. No Google Search Console, adicione a propriedade de domínio via DNS ou o prefixo HTTPS via meta tag. Faça novo build caso o código de verificação mude. Verifique a propriedade, envie o sitemap e inspecione a URL inicial. Repita a auditoria em rede móvel e acompanhe Core Web Vitals com dados reais.
