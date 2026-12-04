<!-- 03 — Método: como uma marca nasce aqui (seção presa). Uma tira de filme com a mesma marca em quatro estados,
     quadros 3:4, e embaixo a régua com as etapas. A rolagem desliza a tira o tanto que ela passa da tela e marca a
     etapa ativa (motion/metodo.ts). Os quadros e as etapas vêm de app/data/metodo.ts, um por etapa, na mesma ordem. -->
<script setup lang="ts">
import { titulo, quadros, etapas } from '~/data/metodo'
import { metodo } from '~/motion/metodo'

const raiz = ref<HTMLElement>()
const ativa = ref(-1)

useMovimento(ORDEM.PRESA, () => metodo(raiz.value!, (i) => { ativa.value = i }))
</script>

<template>
  <section ref="raiz" class="metodo relative" aria-labelledby="metodo-titulo">
    <div class="metodo__palco">
      <h2 id="metodo-titulo" class="metodo__titulo">{{ titulo }}</h2>
      <div class="metodo__janela">
        <ol class="metodo__tira">
          <li v-for="(q, i) in quadros" :key="i" class="quadro" :class="{ 'quadro--grade': 'grade' in q }">
            <MetodoGrade v-if="'grade' in q" :aria-label="q.alt" />
            <img v-else :src="foto(q.foto)" :alt="q.alt" loading="lazy">
          </li>
        </ol>
      </div>
      <!-- a régua: uma etapa por quadro; a frase aparece quando o quadro dela passa pelo meio -->
      <div class="regua relative">
        <div class="regua__fio"><i /></div>
        <ol class="regua__etapas">
          <li v-for="(e, i) in etapas" :key="i" class="etapa" :class="{ ativa: ativa === i }" :style="{ '--i': i }">
            <span class="etapa__nome">{{ e.nome }}</span><span class="etapa__frase">{{ e.frase }}</span>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<style>
@layer components {
  /* os espaços verticais andam em --u-v (limitado também pela altura): numa tela larga e baixa eles não crescem com a
     largura e não roubam a altura das fotos */
  .metodo__palco {
    height: 100vh; height: 100svh;
    display: grid; grid-template-rows: auto 1fr auto; gap: calc(28 * var(--u-v));
    padding: calc(112 * var(--u-v)) var(--margem) calc(56 * var(--u-v));
    overflow: hidden;
  }
  .metodo__titulo { margin: 0; font-size: clamp(32px, 3.3vw, calc(56 * var(--u-v))); font-weight: 400; letter-spacing: -0.03em; }
  /* container de tamanho: os quadros leem a altura da janela (cqh) para ter 3:4 */
  .metodo__janela { position: relative; min-height: 0; container-type: size; }
  .metodo__tira {
    position: absolute; inset: 0 auto 0 0;
    display: flex; gap: 0; margin: 0; padding: 0; list-style: none;
    min-width: 100%;
    will-change: transform;
  }
  /* cada quadro nasce 3:4 na altura da janela. Se a tira passa da largura (notebook, celular), ela desliza.
     Se sobra largura (tela larga e baixa), os quadros crescem por igual até encher a janela: cada foto fica em cima
     da sua etapa da régua (as colunas da régua também dividem a largura por igual) e a tira fica parada. */
  .quadro { height: 100%; width: calc(100cqh * 3 / 4); flex: 1 0 auto; overflow: hidden; background: var(--cor-quadro); }
  .quadro img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .quadro--grade { display: grid; place-items: center; background: var(--cor-papel); }
  .grade { height: 92%; width: auto; }
  .grade__guias * { fill: none; stroke: var(--cor-guia); stroke-width: 0.8; }
  .grade__forma path { fill: var(--cor-marca); }

  .regua__fio { height: 1px; background: var(--cor-fio); }
  .regua__fio i { display: block; height: 1px; background: var(--cor-tinta); transform-origin: 0 50%; transform: scaleX(0); }
  .regua__etapas {
    display: grid; grid-auto-flow: column; grid-auto-columns: 1fr;
    margin: 0; padding: 0; list-style: none;
  }
  .etapa { position: relative; padding-top: calc(16 * var(--u-v)); }
  .etapa::before { content: ""; position: absolute; left: 0; top: -6px; width: 1px; height: 12px; background: var(--cor-fio); transition: background .3s, height .3s, top .3s; }
  .etapa:last-child { text-align: right; }
  .etapa:last-child::before { left: auto; right: 0; }
  .etapa__nome { display: block; font-size: clamp(15px, 1.25vw, calc(19 * var(--u-v))); color: var(--cor-apagada); transition: color .3s; }
  .etapa__frase { display: block; margin-top: calc(6 * var(--u-v)); font-size: calc(14 * var(--u-v)); max-width: 30ch; opacity: 0; transform: translateY(6px); transition: opacity .35s var(--ease), transform .35s var(--ease); }
  .etapa:last-child .etapa__frase { margin-left: auto; }
  .etapa.ativa .etapa__nome { color: var(--cor-tinta); }
  .etapa.ativa::before { background: var(--cor-tinta); height: 16px; top: -8px; }
  .etapa.ativa .etapa__frase { opacity: 1; transform: none; }

  @media (max-width: 760px) {
    .metodo__palco { padding: 88px 16px 32px; gap: 20px; }
    .metodo__titulo { font-size: 30px; max-width: 12ch; }
    .etapa__nome { font-size: 13px; }
    /* a frase ocupa a régua inteira: cada etapa a puxa de volta para a borda esquerda (--i é a posição da etapa) */
    .etapa__frase { position: absolute; left: calc(-100% * var(--i, 0)); top: 42px; width: calc(100vw - 32px); max-width: none; }
    .regua { padding-bottom: 48px; }
    .regua__etapas li:last-child .etapa__frase { left: auto; right: 0; text-align: right; }
  }
}
</style>
