<!-- A página da Margem: a ordem das seções. Tirar uma seção é apagar a linha dela (o movimento dela some junto);
     mudar a ordem é mover as linhas (o túnel foi feito para abrir a página). Confira os links href="#..." que
     apontavam para uma seção tirada (a nav usa #indice, #estudio, #contato e #topo; o fim do túnel, #indice).
     useCoreografia() roda o movimento das seções na ordem certa (ver composables/useCoreografia.ts). -->
<script setup lang="ts">
useCoreografia()
</script>

<template>
  <div>
    <!-- o início da página (o link do wordmark): fora do túnel, que fica preso e mudaria o ponto de chegada -->
    <span id="topo" aria-hidden="true" />
    <SiteNav />
    <main>
      <SecaoTunel />
      <SecaoEstudio />
      <SecaoMetodo />
      <SecaoIndice />
      <SecaoContato />
    </main>
  </div>
</template>
