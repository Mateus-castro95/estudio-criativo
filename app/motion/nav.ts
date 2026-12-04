// Nav: some ao rolar para baixo (não cobre títulos nem filtros) e volta ao rolar para cima,
// com um véu na cor do fundo atrás quando reaparece no meio da página.
//
// Porte do src/motion/nav.js do Profitize: em vez de trocar as classes direto, avisa o SiteNav.vue (aoMudar).
export function nav(el: HTMLElement, aoMudar: (estado: { escondida?: boolean; solta?: boolean }) => void) {
  let ultimo = window.scrollY
  const limite = () => window.innerHeight * 0.5
  function aoRolar() {
    const y = window.scrollY
    const d = y - ultimo
    if (Math.abs(d) < 4) return
    aoMudar({ escondida: d > 0 && y > limite(), solta: y > limite() })
    ultimo = y
  }
  // foco pelo teclado traz a nav de volta
  const aoFocar = () => aoMudar({ escondida: false })
  window.addEventListener('scroll', aoRolar, { passive: true })
  el.addEventListener('focusin', aoFocar)
  return () => {
    window.removeEventListener('scroll', aoRolar)
    el.removeEventListener('focusin', aoFocar)
  }
}
