// Lenis ligado ao ticker do GSAP. Criar depois dos pins (ou chamar lenis.resize()),
// senão o Lenis guarda o limite de rolagem antigo e a página trava no meio.
// anchors: true faz os links internos (href="#...") rolarem pelo Lenis.
//
// Porte do src/motion/suave.js do Profitize, com destruir().
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function criarSuave() {
  const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.9, anchors: true })
  lenis.on('scroll', ScrollTrigger.update)
  const raf = (t: number) => lenis.raf(t * 1000)
  gsap.ticker.add(raf)
  gsap.ticker.lagSmoothing(0)
  const aoRefresh = () => lenis.resize()
  ScrollTrigger.addEventListener('refresh', aoRefresh)
  return {
    lenis,
    destruir() {
      ScrollTrigger.removeEventListener('refresh', aoRefresh)
      gsap.ticker.remove(raf)
      gsap.ticker.lagSmoothing(500, 33)
      lenis.destroy()
    },
  }
}
