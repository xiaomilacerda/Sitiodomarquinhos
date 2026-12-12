# Relatório de validação

## Versão animada

Em 12 de dezembro de 2026, o código de `a2be53c` passou no ESLint, TypeScript e build de produção. O Playwright concluiu **19 de 19 testes** em 48 segundos, incluindo as oito larguras da matriz abaixo. Três testes adicionais verificam o avanço automático, a pausa com retomada e o modo de movimento reduzido. A capa passa à próxima cena após sete segundos em primeiro plano. Também foi conferida a visibilidade dos controles em 320 × 640.

No build local com VERCEL_ENV de produção e VERCEL_PROJECT_PRODUCTION_URL igual a sitiodomarquin.vercel.app, o canonical e o sitemap apontaram para o domínio público. As pontuações de Lighthouse e as imagens da seção seguinte registram a primeira versão e antecedem as novas animações.

## Validação anterior

12 de dezembro de 2026 · Aplicação em `d074261` · Branch `feat/premium-website`

[Desktop](preview/capa-1440.webp) · [Celular](preview/capa-390.webp) · [Página completa em desktop](preview/pagina-1440.webp) · [Página completa em celular](preview/pagina-390.webp)

## Execução

Ambiente Linux, Node 24.22.3, Next.js 16.5.1 e Chromium 156.0.8078.79. Testes locais contra o build otimizado, com variáveis comerciais e GA4 ausentes. O [GitHub Actions do pull request](https://github.com/xiaomilacerda/Sitiodomarquinhos/actions/runs/49015042392) também concluiu o fluxo com sucesso.

| Verificação | Resultado |
| --- | --- |
| Instalação limpa com npm ci | Concluída. Há aviso de fim de suporte do ESLint 9, dependência de desenvolvimento. |
| npm audit --omit=dev | Nenhuma vulnerabilidade relatada no momento da consulta |
| npm run lint e npm run typecheck | Aprovados |
| npm run build | Concluído. Página principal, privacidade, ícone, robots e sitemap pré-renderizados |
| npm test | 16 de 16 testes aprovados localmente em 31,4 s |
| Axe em movimento reduzido | Nenhuma violação classificada como grave ou crítica na página inicial testada |
| Privacidade e GA4 | Teste isolado com script interceptado. Recusa, aceitação, revogação e evento de conversão validados sem conexão com conta real |
| Efeitos em movimento | O ponteiro produziu a ondulação. ScrollTrigger expandiu a máscara de 13% a 0%. Funcionaram a galeria horizontal, a abertura das informações e a pausa com retomada no rodapé |
| JavaScript desativado | Título disponível e link principal para a seção de visita funcional |

### Navegação e telas

Foram inspecionadas capturas de 320 × 640, 375 × 812, 390 × 844, 430 × 932, 768 × 1024, 1024 × 768, 1440 × 900 e 1920 × 1080. A suíte confirmou título único, visibilidade e ausência de estouro da largura. Em 390 e 1440 px, percorreu a galeria e verificou o carregamento das imagens antes da captura completa. As imagens de revisão foram comprimidas em WebP e a página longa de desktop foi reduzida para 1152 px.

Os testes incluem navegação pela capa, menu móvel, foco de retorno, Escape, filtros, setas do teclado, gesto de arrastar no modal e movimento reduzido. A validação dos cinco assuntos de WhatsApp usou dados de teste para conferir codificação e rejeição de números inválidos. Nenhuma mensagem foi enviada.

Na revisão inicial, foram corrigidos o contorno da boia, a legibilidade sobre o sol, o espaçamento do título, o nome acessível da marca e a verificação das imagens horizontais sob demanda. O carregamento do GSAP foi adiado para a aproximação das experiências.

## Lighthouse móvel

Lighthouse 13.8.0 em loopback, simulação móvel padrão, uma execução final por configuração. Valores de laboratório sujeitos a variação por cache, rede e CPU.

| Configuração | Desempenho | Acessibilidade | Boas práticas | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Prévia protegida contra indexação | 95 | 100 | 100 | 66 | 2,4 s | 0 | 190 ms |
| Cópia local com configuração de produção | 90 | 100 | 100 | 100 | 2,8 s | 0 | 270 ms |

Na prévia, o único item de SEO reprovado foi o bloqueio intencional de rastreamento. Na cópia isolada, executada em 127.0.0.1 com origem reservada https://sitio.test, foram conferidos o canonical, a verificação do Google, as duas rotas no sitemap e o robots permissivo. A configuração de produção não foi ativada na prévia.

O primeiro ensaio de desempenho, durante testes simultâneos e antes do ajuste no carregamento, marcou 69 e LCP de 3,0 s. O LCP da simulação final de produção ainda ficou 0,3 s acima da meta. Avaliar o tempo de geração da primeira imagem sem cache, usar a versão móvel otimizada do acervo aprovado e repetir as medições no domínio real.

**Limites.** INP de campo ainda não foi medido. TBT é uma medida de laboratório distinta. As capturas e o Axe não substituem testes com pessoas, leitor de tela, aparelhos reais e Safari. Não foram validados um WhatsApp real, um endereço de chegada, dados de Analytics ao vivo, propriedade de domínio, publicação na Vercel ou licenças do futuro acervo.
