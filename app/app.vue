<!-- O <head> que depende do baseURL e dos dados (o resto está em nuxt.config.ts → app.head):
     - título, descrição e a prévia do link (Open Graph e X), de data/site.ts (seo);
     - o favicon e o preload da foto do primeiro case (o túnel a pede logo de saída; segue data/casos.ts). -->
<script setup lang="ts">
import { joinURL } from 'ufo'
import { casos } from '~/data/casos'
import { seo } from '~/data/site'

const { app, public: publico } = useRuntimeConfig()
// endereço completo (as redes exigem): o domínio de NUXT_PUBLIC_SITE_URL + o baseURL + o arquivo
const completo = (caminho: string) => joinURL(publico.siteUrl as string, caminho)
const imagem = completo(joinURL(app.baseURL, seo.imagem.arquivo))

useSeoMeta({
  title: seo.titulo,
  description: seo.descricao,
  ogType: 'website',
  ogLocale: 'pt_BR',
  ogSiteName: seo.nomeDoSite,
  ogTitle: seo.titulo,
  ogDescription: seo.descricao,
  ogUrl: publico.siteUrl ? completo(app.baseURL) : undefined,
  ogImage: imagem,
  ogImageType: 'image/jpeg',
  ogImageWidth: seo.imagem.largura,
  ogImageHeight: seo.imagem.altura,
  ogImageAlt: seo.imagem.alt,
  twitterCard: 'summary_large_image',
  twitterTitle: seo.titulo,
  twitterDescription: seo.descricao,
  twitterImage: imagem,
  twitterImageAlt: seo.imagem.alt,
})

useHead({
  link: [
    { rel: 'icon', href: joinURL(app.baseURL, 'favicon.svg'), type: 'image/svg+xml' },
    ...(casos[0] ? [{ rel: 'preload' as const, as: 'image' as const, href: foto(casos[0].foto) }] : []),
  ],
})
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtPage />
</template>
