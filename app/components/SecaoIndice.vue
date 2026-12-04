<!-- 04 — Índice: todos os projetos. Filtros de verdade (estado deste componente), uma tabela tipográfica de linhas e,
     com o mouse, a foto do projeto seguindo o cursor (motion/indice.ts). Os projetos e os filtros vêm de
     app/data/projetos.ts. -->
<script setup lang="ts">
import { titulo, totalDoEstudio, filtros, projetos } from '~/data/projetos'
import { indice } from '~/motion/indice'

const raiz = ref<HTMLElement>()
const filtro = ref('todos')
const mostra = (categoria: string) => filtro.value === 'todos' || categoria === filtro.value
const visiveis = computed(() => projetos.filter((p) => mostra(p.categoria)).length)

let aoFiltrar: (() => void) | undefined
async function filtrar(id: string) {
  filtro.value = id
  await nextTick()
  aoFiltrar?.()
}

useMovimento(ORDEM.SECAO, ({ reduzido }) => {
  const m = indice(raiz.value!, { reduzido })
  aoFiltrar = m.aoFiltrar
  return () => { aoFiltrar = undefined; m.destruir() }
})
</script>

<template>
  <section id="indice" ref="raiz" class="indice" aria-labelledby="indice-titulo">
    <header class="indice__topo">
      <h2 id="indice-titulo" class="indice__titulo">{{ titulo }}</h2>
      <div class="indice__filtros" role="group" aria-label="Filtrar por disciplina">
        <button
          v-for="f in filtros" :key="f.id"
          class="pilula" :class="{ 'pilula--tinta': filtro === f.id }"
          :aria-pressed="filtro === f.id"
          @click="filtrar(f.id)"
        >{{ f.rotulo }}</button>
      </div>
    </header>
    <!-- Uma linha por projeto. A foto aparece pequena na linha no celular e grande, seguindo o cursor, no computador. -->
    <ul class="indice__lista">
      <li
        v-for="p in projetos" :key="p.cliente"
        class="linha" :class="{ escondida: !mostra(p.categoria) }" :data-cat="p.categoria" tabindex="0"
      >
        <span class="linha__ano">{{ p.ano }}</span>
        <span class="linha__cliente">{{ p.cliente }}</span>
        <span class="linha__disciplina">{{ p.disciplina }}</span>
        <span class="linha__cidade">{{ p.cidade }}</span>
        <img class="linha__mini" :src="foto(p.foto)" alt="" loading="lazy">
      </li>
    </ul>
    <p class="indice__conta"><span>{{ visiveis }}</span> de {{ totalDoEstudio }} projetos</p>
    <figure class="indice__foto" aria-hidden="true"><img alt=""></figure>
  </section>
</template>

<style>
@layer components {
  .indice { position: relative; padding: calc(120 * var(--u)) var(--margem) calc(40 * var(--u)); }
  .indice__topo { display: flex; align-items: flex-end; justify-content: space-between; gap: calc(24 * var(--u)); margin-bottom: calc(40 * var(--u)); }
  .indice__titulo { margin: 0; font-size: clamp(44px, 5.4vw, calc(92 * var(--u))); font-weight: 400; letter-spacing: -0.045em; line-height: 1; }
  .indice__filtros { display: flex; flex-wrap: wrap; gap: calc(8 * var(--u)); padding-bottom: calc(8 * var(--u)); }
  .indice__filtros button { cursor: pointer; font-family: inherit; }

  .indice__lista { margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--cor-fio); }
  .linha {
    position: relative;
    display: grid; grid-template-columns: 9% 37% 1fr 15%; align-items: center;
    min-height: clamp(64px, 6vw, calc(92 * var(--u))); padding: 0 calc(14 * var(--u));
    border-bottom: 1px solid var(--cor-fio);
    cursor: pointer; outline: none;
  }
  /* a faixa terracota de borda a borda da página (passa da margem) */
  .linha::before {
    content: ""; position: absolute; inset: -1px calc(-1 * var(--margem)); z-index: -1;
    background: var(--cor-acento); transform: scaleY(0); transition: transform .35s var(--ease);
  }
  .linha > span { position: relative; transition: color .25s; }
  .linha__ano { font-size: clamp(15px, 1.25vw, calc(19 * var(--u))); font-variant-numeric: tabular-nums; }
  .linha__cliente { font-size: clamp(26px, 2.9vw, calc(46 * var(--u))); letter-spacing: -0.03em; }
  .linha__disciplina, .linha__cidade { font-size: clamp(15px, 1.25vw, calc(19 * var(--u))); }
  .linha:focus-visible::before { transform: scaleY(1); }
  .linha:focus-visible > span { color: var(--cor-sobre-acento); }
  @media (hover: hover) {
    .linha:hover::before { transform: scaleY(1); }
    .linha:hover > span { color: var(--cor-sobre-acento); }
  }
  .linha.escondida { display: none; }
  .linha__mini { display: none; }

  .indice__conta { margin: calc(14 * var(--u)) 0 0; text-align: right; font-size: var(--t-ui); color: var(--cor-tinta-2); }

  .indice__foto {
    position: fixed; left: 0; top: 0; z-index: 15; margin: 0;
    width: clamp(220px, 19vw, calc(320 * var(--u))); aspect-ratio: 4 / 5;
    pointer-events: none; opacity: 0; transform: translate(-50%, -50%) scale(.9);
    box-shadow: 0 30px 60px -30px var(--cor-sombra);
  }
  .indice__foto img { width: 100%; height: 100%; object-fit: cover; display: block; }

  @media (max-width: 760px) {
    .indice { padding: 96px 16px 32px; }
    .indice__topo { flex-direction: column; align-items: flex-start; margin-bottom: 28px; }
    .indice__titulo { font-size: 44px; }
    .indice__filtros { gap: 6px; }
    .indice__filtros .pilula { --altura: 30px; padding: 0 12px; font-size: 12px; }
    .linha { grid-template-columns: 52px 1fr 64px; grid-template-rows: auto auto; min-height: 0; padding: 14px 0; column-gap: 10px; }
    .linha::before { display: none; }
    .linha__ano { grid-row: 1 / 3; align-self: start; padding-top: 6px; font-size: 13px; }
    .linha__cliente { font-size: 26px; }
    .linha__disciplina { grid-column: 2; font-size: 13px; color: var(--cor-tinta-2); }
    .linha__cidade { display: none; }
    .linha__mini { display: block; grid-column: 3; grid-row: 1 / 3; width: 64px; height: 64px; object-fit: cover; border-radius: 4px; }
    .indice__foto { display: none; }
  }

  /* foco pelo teclado nas linhas (o fundo terracota do hover não existe no estreito) */
  .linha:focus-visible { outline: 2px solid var(--cor-tinta); outline-offset: -2px; }
}
</style>
