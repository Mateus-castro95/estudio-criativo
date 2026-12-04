<!-- O <head> que depende do baseURL (o resto está em nuxt.config.ts → app.head): o favicon e o preload da foto do
     primeiro case (o túnel a pede logo de saída; segue sozinho o primeiro item de data/casos.ts). -->
<script setup lang="ts">
import { joinURL } from 'ufo'
import { casos } from '~/data/casos'

useHead({
  link: [
    { rel: 'icon', href: joinURL(useRuntimeConfig().app.baseURL, 'favicon.svg'), type: 'image/svg+xml' },
    ...(casos[0] ? [{ rel: 'preload' as const, as: 'image' as const, href: foto(casos[0].foto) }] : []),
  ],
})
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtPage />
</template>
