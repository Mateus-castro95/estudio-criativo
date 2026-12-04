# Margem — estúdio criativo em Nuxt

Landing page de portfólio para um estúdio de marcas: a rolagem atravessa um túnel 3D de trabalhos (Three.js), cada projeto em destaque sai da parede e vira a abertura do case. Nuxt 4, Vue 3, Tailwind CSS v4, GSAP (ScrollTrigger) e Lenis.

## Rodar

```bash
npm install
npm run dev        # desenvolvimento
npx nuxt generate  # site estático em .output/public
```

Numa subpasta da hospedagem: `NUXT_APP_BASE_URL=/pasta/ npx nuxt generate`.

## Trocar o conteúdo por cliente

Textos, cases, projetos, etapas e contato ficam em `app/data/`; as fotos em `public/trabalhos/`; as cores em `app/assets/css/tokens.css`. As regras do projeto (design, movimento, celular e como conferir) estão no [CLAUDE.md](CLAUDE.md).

As fotos da demo são de um estúdio fictício, geradas por IA: troque pelas fotos reais dos trabalhos antes de publicar.
