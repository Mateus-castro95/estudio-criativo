# Guia do projeto — Margem em Nuxt

Landing page da Margem, um estúdio de design de marcas fictício em Recife: **um portfólio que se atravessa**. A rolagem leva a câmera por um corredor de fotos de trabalhos (Three.js), cada projeto em destaque sai da parede e vira a abertura do case, e o resto é off-white, tipográfico e calmo, com uma ideia de layout por seção. É a base para montar sites de clientes: troca-se o conteúdo de `app/data/`, as fotos e a paleta.

**Stack: Nuxt 4, Vue 3, Tailwind CSS v4**, com Three.js (o túnel), GSAP + ScrollTrigger e Lenis, fonte Geist pelo Fontsource. Versões travadas (não atualize sem conferir tudo de novo): `three@0.186.1`, `gsap@3.15.0`, `lenis@1.3.26`, `@fontsource-variable/geist@5.3.0`.

## `profitize/` é só referência
- `profitize/` é o projeto original do Profitize, em Vite (HTML/CSS/JS puros). **Não é código deste site**: não importe nada de lá, não edite e não rode nada lá dentro sem necessidade. Está fora do Nuxt (`ignore`), do watcher do Vite, do TypeScript (`exclude`), do Tailwind (`@source not` em `main.css`) e do git (`.gitignore`).
- `profitize/src/` é a versão Vite com os ajustes de telas grandes (`--u`, `--u-v`, os quadros do método que crescem): é a referência de comportamento. `profitize/arquivos/conceito/` tem os prints de desktop e celular de cada seção: é o alvo visual.
- As regras de lá que mandam montar em Vite e não reescrever os módulos **não valem aqui**. As de design, movimento e celular valem (abaixo).
- Para comparar lado a lado: `npm run dev` dentro de `profitize/` (porta 5184) e o Nuxt na raiz.

## Arquitetura

```
app/
  app.vue                           título, descrição, prévia do link (Open Graph), favicon e preload
  pages/index.vue                   a ordem das seções (tirar uma seção = apagar a linha dela)
  components/                       uma seção por componente, com o CSS dela
    SiteNav.vue  SecaoTunel.vue  SecaoEstudio.vue  SecaoMetodo.vue  SecaoIndice.vue  SecaoContato.vue
    MarcaWordmark.vue               o wordmark em SVG (nav, hero, rodapé)
    MetodoGrade.vue                 a marca na grade de construção (quadro do método)
  data/                             TODO o conteúdo trocável por cliente (ver "Personalizar")
  motion/                           o movimento (porte dos módulos do Profitize), um arquivo por seção
  composables/useCoreografia.ts     a ordem do movimento e a limpeza
  plugins/gsap.client.ts            registra o ScrollTrigger, só no cliente
  utils/foto.ts                     foto('t01.webp') → caminho com o baseURL
  assets/css/main.css               fonte, Tailwind, tokens, tema do Tailwind, base e .pilula
  assets/css/tokens.css             as cores em papéis, --u, --u-v, os temas noite e mar
public/                             favicon.svg e trabalhos/ (as fotos, em WebP)
nuxt.config.ts                      <head>: título, descrição, o script do ?tema= (TEMAS)
```

| seção | componente | dados | movimento |
|---|---|---|---|
| Nav | `SiteNav.vue` | `site.ts` (`nav`) | `nav.ts` |
| Hero e túnel | `SecaoTunel.vue` | `site.ts`, `casos.ts`, `paredes.ts` | `cena.ts` (Three.js) + `percurso.ts` |
| Estúdio | `SecaoEstudio.vue` | `estudio.ts` | `estudio.ts` |
| Método | `SecaoMetodo.vue` (+ `MetodoGrade.vue`) | `metodo.ts` | `metodo.ts` |
| Índice | `SecaoIndice.vue` | `projetos.ts` | `indice.ts` |
| Depoimento, contato, rodapé | `SecaoContato.vue` | `contato.ts` | `contato.ts` |

### Vue faz a estrutura, o GSAP só anima
- Tudo o que é conteúdo sai do template com `v-for` sobre `app/data/`: as palavras do manifesto, os fios da margem (`<path data-fio>`), o "01 / 04" dos cases, as linhas do índice, a contagem e os filtros (estado reativo), a etapa ativa do método e as classes da nav. **Nenhum módulo de `motion/` cria, apaga ou move elementos**: eles medem, escrevem estilos e animam.
- O túnel lê as fotos dos `<img>` escondidos da seção (`.tunel__paredes img` e `.caso__foto`) e a cor de `--cor-fundo`: trocar foto ou paleta não pede mexer no Three.js.

### A ordem do movimento (`useCoreografia`)
- Cada seção registra o movimento no `setup` com `useMovimento(ORDEM.X, ({ reduzido }) => ...)`. A página chama `useCoreografia()` e, no `onMounted` (com tudo montado), roda: **1. as seções presas** (túnel e método, na ordem da página), **2. as outras seções**, **3. a nav**, **4. o Lenis por último** (nascido antes dos pins, ele guarda a altura antiga e a página trava no meio). Depois, `ScrollTrigger.refresh()` quando a fonte chega.
- Cada movimento roda dentro de um `gsap.context`. Se ele cria algo que o GSAP não conhece (ouvintes de evento, o renderer do Three.js, `style` escrito à mão), **devolve uma função de limpeza**. No `onBeforeUnmount` tudo se desfaz na ordem inversa: `lenis.destroy()` (e o `gsap.ticker.remove`), cada limpeza, cada `ctx.revert()` (tira pins, `pin-spacer`, tweens e estilos). A cena do túnel libera texturas, materiais, geometrias e o renderer, cancela o quadro pedido e solta o contexto WebGL.
- Só no cliente: nada de `window`, `document` ou `matchMedia` fora do `onMounted`/`useMovimento` ou de arquivos `.client`. O HTML é gerado no build (SSR + `nuxt generate`), então o primeiro quadro já vem com conteúdo e estilo.
- `window.__margem` guarda `cena`, `percurso` e `lenis`, para conferir uma posição do túnel pelo console.

### Tailwind e CSS
- `main.css` liga o Tailwind aos tokens (`@theme inline`): **só existem as cores dos papéis** (`bg-fundo`, `text-tinta`, `text-tinta-2`, `border-fio`, `bg-acento`...), o espaçamento anda em `--u` (`p-24` = `calc(24 * var(--u))`: 24 px até 1456 px de largura, cresce acima disso), os textos da escala (`text-ui`, `text-corpo`, `text-frase`, `text-cliente`, `text-micro`) e `px-margem`. Variantes do projeto: `celular:` (≤ 760 px), `estreito:` (≤ 640 px), `toque:` (`pointer: coarse`). O `hover:` do Tailwind v4 já vive em `@media (hover: hover)`.
- O CSS de cada seção fica no `<style>` do componente, dentro de `@layer components` (o mesmo CSS testado da versão Vite: halos e névoas em `::before`, a faixa do índice, o véu da nav, `cqh` do método, `--u-v`, as contas do túnel no celular). Camadas: `base` (preflight) < `components` (seções, `.pilula`) < `utilities` (classes do Tailwind).
- **Uma propriedade num lugar só**: ou classe no template, ou CSS no componente. Se ela muda no celular, as duas versões ficam no mesmo lugar.
- **Nunca use `scale-*`, `translate-*` ou `rotate-*` do Tailwind num elemento que o GSAP anima**: essas classes usam as propriedades `scale`/`translate`/`rotate`, que somam com o `transform` do GSAP.
- Estilo novo de seção: `<style>` com `@layer components { ... }`, em `--u` (`calc(N * var(--u))`) para tamanhos fixos no desktop, ou classes do Tailwind no template. Tamanhos fixos do celular (dentro dos `@media (max-width: …)`) ficam em px.

## Design system (vale sempre)
- **Cores em papéis**, nunca pelo nome, em `app/assets/css/tokens.css`: `--cor-fundo` (o papel do site, o fundo e a neblina do túnel, os véus), `--cor-tinta` (texto, wordmark, fios fortes, pílula de ação), `--cor-tinta-2` (secundário), `--cor-apagada` (etapas que não chegaram), `--cor-fio` (fios finos), `--cor-pilula` (pílulas claras), `--cor-acento` (a linha do índice sob o cursor, o hover da pílula escura), `--cor-sobre-acento`, `--cor-marca` (a marca desenhada no método), `--cor-papel`, `--cor-guia`, `--cor-quadro`, `--cor-sombra` e `--cor-equipe-1` a `6`. Três paletas: `margem` (padrão), `noite`, `mar` (`?tema=noite`, `?tema=mar`). Nenhuma cor solta no CSS nem em classe; transparência é `color-mix(in srgb, var(--cor-fundo) 82%, transparent)`.
- **Trocar a paleta**: os valores em `tokens.css` **e** a `--cor-fundo` de cada tema em `TEMAS` no `nuxt.config.ts` (a cor da primeira pintura e da barra do navegador). O túnel segue sozinho.
- **Contraste**: texto em `--cor-tinta` (ou `--cor-tinta-2`) sobre `--cor-fundo` e `--cor-pilula`; sobre o acento, `--cor-sobre-acento`. A pílula de ação inverte. A cor do site vem das fotos: o acento é um detalhe por seção, nunca um fundo grande.
- **Tipo**: Geist variável, 400 e 500. UI 13 px, corpo 15 px, frase do hero `clamp(24px, 2.9vw, 52px)`, títulos 44 a 92 px com tracking negativo, nome do cliente até 150 px com −0,045em (todos em `--u` acima de 1456 px).
- **Wordmark**: só o SVG de `MarcaWordmark.vue` (traço em `currentColor`). Nunca redesenhe com fonte.
- **Forma**: pílulas de 32 px, raio total, 13 px 500 (`.pilula`; preta com `.pilula--tinta`; a altura muda por `--altura`, nunca por `height`); fios de 1 px; margem lateral `--margem` (`clamp(16px, 2.6vw, 40px)`), 16 px no celular; sem sombra (só a foto que segue o cursor no índice), sem cards, sem ícones de banco, sem gradiente decorativo.
- **A régua**: cada seção tem uma ideia de layout e um gesto (o túnel, a página com notas na margem, a tira de filme, o índice com a foto que segue o cursor, o céu de fotos). Seção que virou grade de cards ainda não está pronta. Todo botão novo usa `.pilula`.

## Regras de movimento (valem sempre)
- Lenis no relógio do GSAP; um laço só para a rolagem suave e o ScrollTrigger. As seções presas nascem antes do Lenis.
- O túnel é uma linha do tempo só, com `scrub`, em unidades relativas; a seção fica presa por um número de telas proporcional à duração dela (11 telas com 4 cases). Distâncias que dependem da tela (onde a câmera para para a foto cobrir a tela, o fim do pin) são funções, com `invalidateOnRefresh`: nunca distância fixa.
- O túnel precisa ser leve: planos simples, uma textura por foto, desenho só quando algo muda, densidade de pixels até 2, nada de pós-processamento.
- A foto do case cobre a tela sem mostrar borda nem fundo: enquanto ela está aberta, o resto do túnel recua e o cursor quase não mexe a câmera.
- Entradas curtas e suaves (`power2`/`power3`): textos sobem, fios se desenham, bolinhas com um pequeno salto. Nada de efeito de digitação nem brilho. Nada de vídeo: o túnel é feito de fotos.
- `prefers-reduced-motion`: sem Lenis, sem cursor, sem suavização da câmera, sem as entradas e sem o parallax do céu de fotos; os fios já aparecem desenhados. O túnel e o método continuam presos e andam com a rolagem da pessoa.

## Celular: regras que não se quebram
- **Nunca rolar para o lado.** Se algo vazar, conserte a origem; o `overflow-x: clip` do `html` e do `body` é só a rede de segurança (`clip`, não `hidden`).
- O túnel tem composição própria com a tela em pé: fov maior, túnel esticado na vertical, a foto do case inteira na largura e o texto logo abaixo dela (o `@media (max-width: 640px)` de `SecaoTunel.vue`). O wordmark do hero vai de margem a margem e a altura dele entra na conta da posição de "Role para entrar" (proporção 0,214).
- O Estúdio vira texto e lista (a margem embaixo, sem fios); o Índice mostra miniaturas no lugar da foto que segue o cursor; o Método mantém a tira presa, com a frase da etapa embaixo da régua.
- Hover só com mouse (`@media (hover: hover)`, ou `hover:` do Tailwind). A câmera que segue o cursor e a foto do índice só existem com ponteiro fino.
- Alvos de toque de 44 px: no toque, as pílulas crescem para 44 px de área sem mudar o desenho (o fundo passa para um `::before`), o wordmark da nav e os links do rodapé também. Texto de leitura de no mínimo 12 px.

## Personalizar (por cliente)
Quase toda troca é editar `app/data/` (cada arquivo explica o formato no topo), pôr fotos em `public/trabalhos/` e mudar a paleta:

| o quê | onde |
|---|---|
| frase do hero, "Recife · 41 projetos desde 2016", "Quatro de 41.", links da nav | `data/site.ts` |
| cases do túnel (qualquer quantidade, 2 a 6; a rolagem e o "0N / 0N" acompanham) | `data/casos.ts` (foto paisagem 3:2, 1500 px ou mais; `href: null` tira o "Abrir o case") |
| fotos das paredes do túnel (12 ou mais) | `data/paredes.ts` |
| manifesto, palavras-foto, notas da margem, equipe | `data/estudio.ts` |
| quadros e etapas do método | `data/metodo.ts`; o desenho da grade em `MetodoGrade.vue` |
| projetos do índice, filtros, total | `data/projetos.ts` |
| depoimento, céu de fotos, convite, e-mail, endereço, redes | `data/contato.ts` |
| wordmark | `MarcaWordmark.vue` (SVG em `currentColor`; outra proporção pede ajustar as larguras na nav, no hero e a conta de `.tunel__dica` no celular) |
| cores | `tokens.css` + `TEMAS` no `nuxt.config.ts` |
| título, descrição e a imagem da prévia do link | `data/site.ts` (`seo`), aplicados em `app.vue`. A imagem fica em `public/` (1200 × 630, JPG; na demo, `og-hero.jpg`, um print do hero). Ela só aparece no WhatsApp, Instagram e afins com o domínio no build: `NUXT_PUBLIC_SITE_URL=https://dominio npx nuxt generate` (ou `siteUrl` no `nuxt.config.ts`). O preload da primeira foto de case segue `data/casos.ts` sozinho |
| favicon | `public/favicon.svg` |

- Caminho de foto nos dados é só o nome do arquivo; o template usa `foto(nome)`, que põe o `baseURL` (o favicon e o preload da primeira foto de case, em `app.vue`, também). Para publicar numa subpasta: `NUXT_APP_BASE_URL=/pasta/ npx nuxt generate`. Nunca escreva um caminho começando com `/` direto no template ou no JS.
- **Fato nunca se inventa**: número de projetos, ano de fundação, equipe, cidades, clientes, depoimento, e-mail, endereço e redes que o cliente não deu ficam `[preencher]` (nunca no wordmark nem na frase do hero). Depoimento só com nome real e autorização.
- As fotos da demo são de um estúdio inventado, geradas por IA: **nunca publicar como trabalho de cliente**. Foto nova passa por `profitize/arquivos/fonte/cortar.mjs` (WebP no tamanho certo); depois, atualize `data/paredes.ts` à mão (o script reescreve a lista do HTML do Profitize, não a deste projeto).
- Os links da demo (`#torra-alta`, `mailto:ola@margem.studio`, redes com `#`) são de mentira: troque pelos do cliente.
- Seção nova no mesmo estilo: um componente `SecaoNome.vue`, dados em `data/nome.ts`, movimento com `useMovimento(ORDEM.SECAO, ...)`, uma ideia de layout própria, nunca grade de cards.

## Como checar
1. `npx nuxt generate` sem erro (os avisos `css.devSourcemap` e `cache-driver` são do próprio Nuxt/Nitro). `npx nuxt preview` serve o resultado (`.output/public`).
2. Recarregar: o primeiro quadro já é a página com estilo; a frase no centro, o wordmark embaixo, as fotos aparecem no túnel. Console sem erros nem avisos de hidratação.
3. Hero em 1456 × 840 e 390 × 844: a frase legível, sem foto atrás; "Role para entrar" e a cidade legíveis.
4. Túnel: as fotos passam pelas bordas e somem antes da lente; antes de cada case a foto está na parede e vai ao centro; parada, cobre a tela inteira, mesmo mexendo o mouse; texto legível; a câmera atravessa; "Quatro de 41." no fim, centralizado.
5. Estúdio: cada nota ligada por um fio ao fim de uma linha, sem cortar palavras; no celular, lista com um ponto antes de cada nota.
6. Método: a régua enche e marca a etapa ativa, com a frase; a tira desliza só o que passa da largura (em tela larga, os quadros enchem a largura, cada foto sobre a sua etapa); no celular, a frase começa na borda da régua.
7. Índice: com mouse, a linha terracota de ponta a ponta e a foto seguindo o cursor; os filtros escondem linhas e atualizam a contagem.
8. Contato: as fotos flutuam em camadas; o wordmark do rodapé vai de margem a margem e o "g" mostra a cauda.
9. A nav some descendo e volta subindo, sem cobrir títulos, filtros ou notas.
10. `?tema=noite` e `?tema=mar`: a paleta troca em toda a página, inclusive o fundo e a neblina do túnel.
11. Redução de movimento ligada: nada se move sozinho e a página continua inteira e navegável.
12. 390 px: `document.documentElement.scrollWidth` igual à largura da tela. 2560 px: textos, pílulas e espaços crescem junto com o wordmark e as fotos.
13. Comparar com a versão Vite (`profitize/`, porta 5184) e com os prints de `profitize/arquivos/conceito/`.
