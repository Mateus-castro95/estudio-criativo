<!-- Nav fixa: o wordmark pequeno e três pílulas. Some ao rolar para baixo e volta ao subir, com o véu (motion/nav.ts). -->
<script setup lang="ts">
import { nav as links } from '~/data/site'
import { nav } from '~/motion/nav'

const raiz = ref<HTMLElement>()
const escondida = ref(false)
const solta = ref(false)

useMovimento(ORDEM.NAV, () => nav(raiz.value!, (e) => {
  if (e.escondida !== undefined) escondida.value = e.escondida
  if (e.solta !== undefined) solta.value = e.solta
}))
</script>

<template>
  <header
    ref="raiz"
    class="nav fixed inset-x-0 top-0 z-20 flex items-center justify-between px-margem py-24 pointer-events-none *:pointer-events-auto estreito:p-16"
    :class="{ 'nav--escondida': escondida, 'nav--solta': solta }"
  >
    <a class="nav__marca block w-104 text-tinta estreito:w-78" href="#topo" aria-label="margem, início"><MarcaWordmark class="block w-full h-auto" /></a>
    <nav class="flex gap-8 estreito:gap-4" aria-label="Principal">
      <a
        v-for="l in links" :key="l.href"
        class="pilula estreito:[--altura:30px] estreito:px-11 estreito:text-[12px]"
        :href="l.href"
      >{{ l.rotulo }}</a>
    </nav>
  </header>
</template>

<style>
@layer components {
  .nav { transition: transform .5s var(--ease); }
  /* o véu: aparece quando a nav volta no meio da página */
  .nav::before {
    content: ""; position: absolute; inset: 0 0 -28px 0; z-index: -1;
    background: linear-gradient(color-mix(in srgb, var(--cor-fundo) 94%, transparent) 55%, transparent);
    opacity: 0; transition: opacity .4s var(--ease);
  }
  .nav--solta::before { opacity: 1; }
  .nav--escondida { transform: translateY(-110%); }
  @media (prefers-reduced-motion: reduce) { .nav, .nav::before { transition: none; } }
  /* no toque, o wordmark da nav ganha 44 px de altura de área de toque sem sair do lugar */
  @media (pointer: coarse) { .nav__marca { padding-block: 14px; margin-block: -14px; } }
}
</style>
