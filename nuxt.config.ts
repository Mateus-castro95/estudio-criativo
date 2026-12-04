// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

// A --cor-fundo de cada tema: o fundo da primeira pintura e a cor do navegador no celular.
// Ao trocar a paleta em app/assets/css/tokens.css, troque aqui também (o tema padrão é "margem").
const TEMAS = { margem: '#f2f0eb', noite: '#151513', mar: '#e6ecee' }

// Primeira pintura: nunca a página crua. O tema (?tema=) e a cor de fundo ligam aqui, inline no <head>, antes de
// qualquer arquivo (o mesmo script do index.html do Profitize).
const scriptDoTema = `(function () {
  var d = document.documentElement;
  var temas = ${JSON.stringify(TEMAS)};
  var t = new URLSearchParams(location.search).get('tema');
  if (!temas[t]) t = 'margem';
  if (t !== 'margem') d.dataset.tema = t;
  d.style.backgroundColor = temas[t];
  // a cor do navegador no celular: a meta theme-color nasce aqui (o unhead poria uma meta estática depois do script)
  var m = document.createElement('meta');
  m.name = 'theme-color';
  m.content = temas[t];
  document.head.appendChild(m);
})();`

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  // profitize/ é só referência: fora do Nuxt, do watcher, do TypeScript (ver typescript abaixo) e do Tailwind
  // (@source not em main.css)
  ignore: ['profitize/**', '**/profitize/**'],

  css: ['~/assets/css/main.css'],

  runtimeConfig: {
    public: {
      // O endereço do site publicado (ex.: https://margem.studio), sem barra no fim. As prévias de link (WhatsApp,
      // Instagram, LinkedIn, Facebook) só mostram a imagem com endereço completo. Defina no build:
      // NUXT_PUBLIC_SITE_URL=https://seu-dominio npx nuxt generate (ou troque o valor aqui).
      siteUrl: '',
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'pt-BR' },
      // título, descrição e a imagem da prévia do link: app/data/site.ts (seo), aplicados em app.vue
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      ],
      style: [{ innerHTML: 'body { margin: 0; }', tagPriority: 'critical' }],
      script: [{ innerHTML: scriptDoTema, tagPriority: 'critical' }],
    },
  },

  typescript: {
    tsConfig: { exclude: ['../profitize'] },
    nodeTsConfig: { exclude: ['../profitize'] },
    sharedTsConfig: { exclude: ['../profitize'] },
  },

  vite: {
    plugins: [tailwindcss()],
    server: { watch: { ignored: ['**/profitize/**'] } },
    // o Three.js sozinho passa de 500 kB: o aviso de tamanho só vem acima de 800 kB
    build: { chunkSizeWarningLimit: 800 },
  },
})
