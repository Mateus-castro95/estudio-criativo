<!-- 02 — Estúdio: manifesto com marginália. Página de livro: o texto grande à esquerda e a margem estreita à direita,
     com notas ligadas por fios curvos a palavras do texto (motion/estudio.ts). Os textos vêm de app/data/estudio.ts. -->
<script setup lang="ts">
import { rotulo, manifesto, notas, equipe } from '~/data/estudio'
import { estudio } from '~/motion/estudio'

const raiz = ref<HTMLElement>()

// o manifesto em peças: cada palavra num <span> (sobem uma a uma), as âncoras e as palavras-foto inteiras
type Peca =
  | { tipo: 'palavra'; texto: string; espaco: boolean }
  | { tipo: 'ancora'; n: number; texto: string; espaco: boolean }
  | { tipo: 'foto'; foto: string; posicao: string; palavra: string; espaco: boolean }
const pecas: Peca[] = manifesto.flatMap((p, i): Peca[] => {
  const espaco = i > 0 && !p.colado
  if ('foto' in p) return [{ tipo: 'foto', foto: p.foto, posicao: p.posicao, palavra: p.palavra, espaco }]
  if ('ancora' in p) return [{ tipo: 'ancora', n: p.ancora, texto: p.texto, espaco }]
  return p.texto.split(/\s+/).filter(Boolean).map((texto, j) => ({ tipo: 'palavra', texto, espaco: j > 0 || espaco }))
})

useMovimento(ORDEM.SECAO, ({ reduzido }) => estudio(raiz.value!, { reduzido }))
</script>

<template>
  <section id="estudio" ref="raiz" class="estudio" aria-labelledby="estudio-titulo">
    <div class="estudio__texto">
      <p id="estudio-titulo" class="mt-0 mb-28 text-ui text-tinta-2">{{ rotulo }}</p>
      <p class="estudio__manifesto"><template v-for="(p, i) in pecas" :key="i">{{ p.espaco ? ' ' : '' }}<span v-if="p.tipo === 'palavra'" class="palavra">{{ p.texto }}</span><span v-else-if="p.tipo === 'ancora'" :data-ancora="p.n">{{ p.texto }}</span><span v-else class="palavra-foto"><img :src="foto(p.foto)" alt="" :style="{ objectPosition: p.posicao }" loading="lazy"><span class="so-leitor">{{ p.palavra }}</span></span></template></p>
      <!-- uma bolinha por pessoa da equipe; as cores vêm de --cor-equipe-1 a 6 (tokens.css) -->
      <ul class="estudio__equipe" :aria-label="equipe.rotulo">
        <li v-for="n in equipe.pessoas" :key="n" />
      </ul>
    </div>
    <!-- as notas da margem: a nota data-nota="N" se liga por um fio à palavra data-ancora="N" do manifesto -->
    <aside class="estudio__margem" aria-label="Notas">
      <p v-for="(nota, i) in notas" :key="i" class="nota" :data-nota="i">{{ nota }}</p>
    </aside>
    <svg class="estudio__fios" aria-hidden="true"><path v-for="(_, i) in notas" :key="i" :data-fio="i" /></svg>
  </section>
</template>

<style>
@layer components {
  .estudio {
    position: relative;
    display: grid; grid-template-columns: minmax(0, 1fr) 27%;
    min-height: 100vh; min-height: 100svh;
    padding: calc(120 * var(--u)) 0 calc(72 * var(--u)) var(--margem);
  }
  .estudio__texto { padding-right: 4vw; }
  .estudio__manifesto {
    margin: 0;
    font-size: clamp(40px, 5.5vw, calc(92 * var(--u))); line-height: 1.08; letter-spacing: -0.035em;
  }
  .palavra-foto {
    display: inline-block; vertical-align: -0.1em;
    width: 2.5em; height: 0.82em; border-radius: 0.12em; overflow: hidden;
    background: var(--cor-fio);
  }
  .palavra-foto img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .estudio__equipe { display: flex; gap: calc(14 * var(--u)); margin: calc(56 * var(--u)) 0 0; padding: 0; list-style: none; }
  .estudio__equipe li { width: calc(24 * var(--u)); height: calc(24 * var(--u)); border-radius: 50%; background: var(--cor-equipe-1); }
  .estudio__equipe li:nth-child(6n + 2) { background: var(--cor-equipe-2); }
  .estudio__equipe li:nth-child(6n + 3) { background: var(--cor-equipe-3); }
  .estudio__equipe li:nth-child(6n + 4) { background: var(--cor-equipe-4); }
  .estudio__equipe li:nth-child(6n + 5) { background: var(--cor-equipe-5); }
  .estudio__equipe li:nth-child(6n + 6) { background: var(--cor-equipe-6); }

  .estudio__margem { position: relative; border-left: 1px solid var(--cor-tinta); margin-top: calc(-32 * var(--u)); }
  .nota {
    position: absolute; left: 0; margin: 0; padding-left: 9%;
    font-size: clamp(14px, 1.3vw, calc(19 * var(--u))); white-space: nowrap;
    transform: translateY(-50%);
  }
  .nota::before {
    content: ""; position: absolute; left: calc(9% - calc(14 * var(--u))); top: 50%;
    width: calc(5 * var(--u)); height: calc(5 * var(--u)); border-radius: 50%; background: var(--cor-tinta); transform: translateY(-50%);
  }
  .estudio__fios { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; overflow: visible; }
  .estudio__fios path { fill: none; stroke: var(--cor-tinta); stroke-width: 1; }

  @media (max-width: 760px) {
    .estudio { grid-template-columns: 1fr; padding: 96px 16px 64px; min-height: 0; }
    .estudio__texto { padding-right: 0; }
    .estudio__manifesto { font-size: 38px; line-height: 1.1; }
    .estudio__margem {
      border-left: 0; border-top: 1px solid var(--cor-tinta); margin: 40px 0 0; padding-top: 20px;
      display: grid; gap: 10px;
    }
    /* relative (não static): o ponto de cada nota se posiciona nela; com static, sem a animação, os três pontos
       caíam juntos no meio da margem */
    .nota { position: relative; transform: none; padding-left: 16px; font-size: 16px; top: auto !important; }
    .nota::before { left: 0; }
    .estudio__fios { display: none; }
    .estudio__equipe { margin-top: 36px; gap: 10px; }
    .estudio__equipe li { width: 20px; height: 20px; }
  }
}
</style>
