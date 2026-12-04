<!-- 05 — Depoimento, contato e rodapé. Fotos de trabalhos flutuando em profundidade atrás do depoimento (um eco do
     túnel), o rodapé em três colunas e o wordmark de borda a borda subindo por baixo (motion/contato.ts).
     Os textos e as fotos vêm de app/data/contato.ts. -->
<script setup lang="ts">
import { depoimento, ceu, convite, endereco, redes } from '~/data/contato'
import { contato } from '~/motion/contato'

const raiz = ref<HTMLElement>()

// sem redução de movimento: o parallax do céu, o depoimento e o wordmark subindo
useMovimento(ORDEM.SECAO, ({ reduzido }) => { if (!reduzido) contato(raiz.value!) })
</script>

<template>
  <section id="contato" ref="raiz" class="contato" aria-labelledby="contato-titulo">
    <div class="contato__ceu" aria-hidden="true">
      <img
        v-for="(f, i) in ceu" :key="i"
        class="flutua" :src="foto(f.foto)" alt="" loading="lazy"
        :style="{ '--x': f.x, '--y': f.y, '--w': f.w, '--p': f.p }"
      >
    </div>
    <figure v-if="depoimento" class="citacao">
      <blockquote>{{ depoimento.texto }}</blockquote>
      <figcaption v-if="depoimento.autor">{{ depoimento.autor }}</figcaption>
    </figure>
    <footer class="rodape">
      <div class="rodape__colunas">
        <div class="rodape__convite">
          <h2 id="contato-titulo">{{ convite.titulo }}</h2>
          <a class="pilula pilula--tinta" :href="convite.botao.href">{{ convite.botao.rotulo }}</a>
        </div>
        <address class="rodape__endereco">
          <a :href="`mailto:${endereco.email}`">{{ endereco.email }}</a>
          <span>{{ endereco.local }}</span>
        </address>
        <ul class="rodape__redes">
          <li v-for="r in redes" :key="r.nome"><a :href="r.href">{{ r.nome }}</a></li>
        </ul>
      </div>
      <div class="rodape__marca" aria-hidden="true"><div class="rodape__marca-in"><MarcaWordmark /></div></div>
    </footer>
  </section>
</template>

<style>
@layer components {
  .contato { position: relative; overflow: hidden; padding-top: 18vh; }
  .contato__ceu { position: absolute; inset: 0 0 auto 0; height: 80vh; pointer-events: none; }
  .flutua {
    position: absolute; display: block; height: auto;
    width: calc(var(--w) * 1.25vw);
    left: var(--x); top: var(--y);
    /* --p é a profundidade (0 longe, 1 perto): longe, a foto fica desfocada e mais apagada */
    filter: blur(calc((1 - var(--p)) * 6px)); opacity: calc(.45 + var(--p) * .55);
    transform: translate(-50%, 0);
    will-change: transform;
  }
  .citacao { position: relative; z-index: 0; margin: 0 auto; max-width: 15em; text-align: center; font-size: clamp(28px, 2.7vw, calc(46 * var(--u))); }
  .citacao::before {
    content: ""; position: absolute; inset: -40% -14%; z-index: -1;
    background: radial-gradient(closest-side, var(--cor-fundo) 50%, transparent 100%);
  }
  .citacao blockquote { margin: 0; line-height: 1.18; letter-spacing: -0.02em; }
  .citacao figcaption { margin-top: calc(22 * var(--u)); font-size: clamp(15px, 1.2vw, calc(19 * var(--u))); }
  /* frase do negócio no lugar do depoimento (sem figcaption): repõe a altura da assinatura, para o rodapé não subir */
  .citacao:not(:has(figcaption)) blockquote { margin-bottom: calc(calc(22 * var(--u)) + 1.4em * 0.42); }

  .rodape { position: relative; margin-top: 24vh; }
  .rodape__colunas {
    display: grid; grid-template-columns: 1fr 1fr auto; align-items: start; gap: calc(24 * var(--u));
    padding: 0 var(--margem) 5vw;
  }
  .rodape__convite h2 { margin: 0 0 calc(16 * var(--u)); font-size: clamp(18px, 1.45vw, calc(23 * var(--u))); font-weight: 400; }
  .rodape__convite .pilula { --altura: calc(44 * var(--u)); padding: 0 calc(28 * var(--u)); font-size: var(--t-corpo); }
  .rodape__endereco { display: grid; gap: calc(6 * var(--u)); padding-top: calc(14 * var(--u)); font-style: normal; font-size: clamp(15px, 1.2vw, calc(19 * var(--u))); }
  .rodape__redes { margin: 0; padding: 0 4vw 0 0; list-style: none; display: grid; gap: calc(6 * var(--u)); font-size: clamp(15px, 1.2vw, calc(19 * var(--u))); }
  .rodape a:not(.pilula) { background: linear-gradient(currentColor, currentColor) 0 100% / 0 1px no-repeat; transition: background-size .3s var(--ease); }
  @media (hover: hover) { .rodape a:not(.pilula):hover { background-size: 100% 1px; } }

  /* wordmark de borda a borda, cortado pela base da página */
  .rodape__marca { overflow: hidden; padding: 0 var(--margem) calc(10 * var(--u)); }
  .rodape__marca-in { color: var(--cor-tinta); }
  .rodape__marca svg { display: block; width: 100%; height: auto; }

  @media (max-width: 760px) {
    .contato { padding-top: 120px; }
    .contato__ceu { height: 560px; }
    .flutua { width: calc(var(--w) * 2.4vw); }
    .citacao { font-size: 26px; padding: 0 16px; max-width: none; }
    .rodape { margin-top: 140px; }
    .rodape__colunas { grid-template-columns: 1fr 1fr; padding: 0 16px 40px; row-gap: 32px; }
    .rodape__convite { grid-column: 1 / -1; }
    .rodape__endereco { padding-top: 0; font-size: 15px; }
    .rodape__redes { padding: 0; font-size: 15px; justify-items: end; }
    .rodape__marca { padding: 0 16px 8px; }
  }
  /* no toque, cada link do rodapé tem 44 px de altura (a lista fica um pouco mais aberta no celular) */
  @media (pointer: coarse) {
    .rodape__endereco, .rodape__redes { gap: 0; }
    .rodape__endereco a, .rodape__redes a { display: inline-flex; align-items: center; min-height: 44px; }
    .rodape__endereco, .rodape__redes { margin-top: -11px; }
  }
}
</style>
