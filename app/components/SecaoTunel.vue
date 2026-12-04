<!-- 01 — Hero e túnel de trabalhos (a peça principal). A seção tem a altura da tela e fica presa pela rolagem.
     Tudo vem de app/data/: a frase e o fim do túnel (site.ts), os cases (casos.ts) e as fotos das paredes
     (paredes.ts). O túnel em Three.js (motion/cena.ts) lê as fotos destes <img>; o percurso (motion/percurso.ts)
     prende a seção e conduz a câmera. -->
<script setup lang="ts">
import { hero, fimDoTunel } from '~/data/site'
import { casos } from '~/data/casos'
import { paredes } from '~/data/paredes'
import { criarCena } from '~/motion/cena'
import { criarPercurso } from '~/motion/percurso'

const raiz = ref<HTMLElement>()
const pad = (n: number) => String(n).padStart(2, '0')

useMovimento(ORDEM.PRESA, ({ reduzido }) => {
  const secao = raiz.value!
  const cena = criarCena(secao, { reduzido })
  const percurso = criarPercurso(secao, cena)
  exporNoConsole({ cena, percurso })
  return () => cena.destruir()
})
</script>

<template>
  <section ref="raiz" class="tunel relative h-svh overflow-hidden bg-fundo" aria-label="Projetos do estúdio">
    <canvas class="tunel__cena absolute inset-0 block size-full" aria-hidden="true" />

    <div class="tunel__hero absolute inset-0 pointer-events-none">
      <h1 class="tunel__frase">
        <template v-for="(linha, i) in hero.frase" :key="i"><br v-if="i">{{ linha }}</template>
      </h1>
      <div class="tunel__marca" aria-hidden="true"><MarcaWordmark /></div>
      <p class="tunel__dica">{{ hero.dica }}</p>
      <p class="tunel__local">{{ hero.local }}</p>
    </div>

    <!-- Os cases em destaque, na ordem do túnel: cada um sai da parede, cobre a tela e vira a abertura do case.
         A foto é a textura do túnel (o <img> fica escondido). -->
    <div id="projetos" class="tunel__casos absolute inset-0 pointer-events-none">
      <article v-for="(c, i) in casos" :key="c.cliente" class="caso">
        <img class="caso__foto" :src="foto(c.foto)" :alt="c.alt" hidden>
        <p class="caso__num">{{ pad(i + 1) }} / {{ pad(casos.length) }}</p>
        <div class="caso__texto">
          <p class="caso__meta"><span>{{ c.ano }}</span><span>{{ c.disciplina }}</span><span>{{ c.cidade }}</span></p>
          <h2 class="caso__cliente">{{ c.cliente }}</h2>
          <p class="caso__resumo">{{ c.resumo }}</p>
        </div>
        <a v-if="c.href" class="pilula pilula--tinta caso__abrir" :href="c.href">Abrir o case <span aria-hidden="true">→</span></a>
      </article>
    </div>

    <div class="tunel__fundo">
      <p class="m-0 text-frase">{{ fimDoTunel.frase }}</p>
      <a class="pilula pilula--tinta" :href="fimDoTunel.botao.href">{{ fimDoTunel.botao.rotulo }}</a>
    </div>

    <div class="tunel__progresso" aria-hidden="true"><i /></div>

    <!-- As fotos das paredes do túnel: não aparecem na página, o túnel as espalha em 3D -->
    <div class="tunel__paredes" hidden>
      <img v-for="p in paredes" :key="p" :src="foto(p)" alt="">
    </div>
  </section>
</template>

<style>
@layer components {
  /* hero por cima do túnel */
  .tunel__frase::before {
    content: ""; position: absolute; inset: -60% -18%; z-index: -1;
    background: radial-gradient(closest-side, var(--cor-fundo) 45%, transparent 100%);
  }
  .tunel__frase {
    position: absolute; z-index: 0; left: 50%; top: 50%;
    transform: translate(-50%, -50%);
    margin: 0; width: max-content; max-width: calc(100vw - 32px);
    font-size: var(--t-frase); font-weight: 400; line-height: 1.12; letter-spacing: -0.012em;
    text-align: center;
  }
  .tunel__marca {
    position: absolute; left: var(--margem); bottom: calc(var(--margem) - 0.4vw);
    width: 49vw; color: var(--cor-tinta);
  }
  .tunel__marca svg { display: block; width: 100%; height: auto; }
  /* "Role para entrar" e a cidade, na altura da base do wordmark, com fundo sutil: as fotos que passam perto não
     atrapalham a leitura */
  .tunel__dica, .tunel__local {
    position: absolute; bottom: calc(var(--margem) + 2.6vw); margin: 0;
    font-size: var(--t-ui);
    padding: calc(5 * var(--u)) calc(11 * var(--u)); margin-bottom: calc(-5 * var(--u)); border-radius: var(--raio-pilula);
    background: color-mix(in srgb, var(--cor-fundo) 82%, transparent);
    -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px);
  }
  .tunel__dica { left: calc(53vw - calc(11 * var(--u))); }
  .tunel__local { right: calc(var(--margem) - calc(11 * var(--u))); }

  /* abertura dos cases */
  .caso { position: absolute; inset: 0; visibility: hidden; opacity: 0; }
  /* névoa clara embaixo para o texto ler sobre qualquer foto */
  .caso::before {
    content: ""; position: absolute; inset: auto 0 0 0; height: 52%;
    background: linear-gradient(to top, color-mix(in srgb, var(--cor-fundo) 92%, transparent), color-mix(in srgb, var(--cor-fundo) 55%, transparent) 45%, transparent);
  }
  .caso__num {
    position: absolute; top: calc(88 * var(--u)); left: var(--margem); margin: 0;
    font-size: var(--t-ui); font-variant-numeric: tabular-nums;
  }
  .caso__texto { position: absolute; left: var(--margem); bottom: var(--margem); max-width: 46vw; }
  .caso__meta { display: flex; gap: calc(20 * var(--u)); margin: 0 0 calc(10 * var(--u)); font-size: var(--t-ui); }
  .caso__cliente {
    margin: 0; font-size: var(--t-cliente); font-weight: 500; line-height: .9; letter-spacing: -0.045em;
  }
  .caso__resumo { margin: calc(18 * var(--u)) 0 0; max-width: 34ch; font-size: var(--t-corpo); line-height: 1.45; }
  /* .caso na frente: ganha da .pilula, que no toque vira position: relative */
  .caso .caso__abrir { position: absolute; right: var(--margem); bottom: var(--margem); pointer-events: auto; }
  .caso__cliente, .caso__meta span, .caso__resumo { display: block; }
  .caso__meta span { display: inline-block; }

  /* fim do túnel */
  .tunel__fundo {
    position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%);
    display: grid; justify-items: center; gap: calc(20 * var(--u));
    visibility: hidden; opacity: 0;
  }

  .tunel__progresso {
    position: absolute; left: var(--margem); right: var(--margem); bottom: calc(10 * var(--u)); height: 1px;
    background: var(--cor-fio); opacity: 0;
  }
  /* a barra enche com o GSAP (transform: scaleX). Nunca as classes scale-*, translate-* ou rotate-* do Tailwind
     num elemento animado pelo GSAP: elas usam as propriedades scale/translate/rotate, que somam com o transform */
  .tunel__progresso i { display: block; height: 100%; width: 100%; background: var(--cor-tinta); transform-origin: 0 50%; transform: scaleX(0); }

  /* celular: composição própria com a tela em pé. A altura do wordmark (proporção 0,214) entra na conta da posição
     de "Role para entrar" */
  @media (max-width: 640px) {
    .tunel__frase { top: 44%; font-size: 23px; line-height: 1.15; }
    .tunel__marca { width: calc(100vw - 32px); left: 16px; bottom: 20px; }
    .tunel__dica, .tunel__local { bottom: calc(20px + (100vw - 32px) * 0.214 + 18px); font-size: 12px; }
    .tunel__dica { left: 5px; }
    .tunel__local { right: 5px; }

    /* no celular a foto fica inteira no meio e o texto entra embaixo dela */
    .caso__num { top: calc(50% - 33vw - 34px); left: 16px; }
    .caso__texto { left: 16px; right: 16px; top: calc(50% + 33vw + 18px); bottom: auto; max-width: none; }
    .caso__meta { gap: 12px; font-size: 12px; flex-wrap: wrap; }
    .caso__cliente { font-size: 52px; }
    .caso__resumo { margin-top: 12px; font-size: 14px; }
    .caso .caso__abrir { left: 16px; right: auto; bottom: 24px; }
    .caso::before { display: none; }
  }
}
</style>
