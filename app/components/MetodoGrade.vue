<!-- A marca da Torra Alta na grade de construção (o quadro do meio da tira do Método). As guias em --cor-guia, a
     forma em --cor-marca. Para outro cliente: troque o desenho pela marca dele, ou por um desenho do ofício
     (uma planta, um molde). -->
<template>
  <svg class="grade" viewBox="0 0 400 560">
    <g class="grade__guias">
      <line x1="200" y1="20" x2="200" y2="540" /><line x1="20" y1="150" x2="380" y2="150" />
      <line x1="20" y1="250" x2="380" y2="250" /><line x1="20" y1="370" x2="380" y2="370" />
      <line x1="80" y1="20" x2="80" y2="540" /><line x1="320" y1="20" x2="320" y2="540" />
      <circle cx="200" cy="150" r="72" /><circle cx="200" cy="250" r="96" /><circle cx="200" cy="370" r="120" />
      <circle cx="200" cy="250" r="190" />
    </g>
    <g class="grade__forma">
      <path d="M128 150h144a72 72 0 0 1-144 0z" /><path d="M104 250h192a96 96 0 0 1-192 0z" /><path d="M80 370h240a120 120 0 0 1-240 0z" />
    </g>
  </svg>
</template>
