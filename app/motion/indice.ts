// Índice: linhas entrando em sequência, as linhas reaparecendo ao filtrar e a foto do projeto seguindo o cursor.
// Os filtros e a contagem são estado do SecaoIndice.vue (o v-for esconde as linhas); este módulo só anima. A foto de
// cada linha é a <img class="linha__mini">, a mesma que aparece pequena no celular.
//
// Porte do src/motion/indice.js do Profitize.
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function indice(secao: HTMLElement, { reduzido }: { reduzido: boolean }) {
  const linhas = [...secao.querySelectorAll<HTMLElement>('.linha')]
  const foto = secao.querySelector<HTMLElement>('.indice__foto')
  const img = foto?.querySelector('img')
  const lista = secao.querySelector<HTMLElement>('.indice__lista')
  const desfazer: (() => void)[] = []
  const ouvir = <K extends keyof HTMLElementEventMap>(el: HTMLElement, tipo: K, fn: (e: HTMLElementEventMap[K]) => void) => {
    el.addEventListener(tipo, fn)
    desfazer.push(() => el.removeEventListener(tipo, fn))
  }

  if (!reduzido && lista && linhas.length) {
    gsap.from(linhas, {
      opacity: 0, y: 24, duration: 0.6, ease: 'power2.out', stagger: 0.04,
      scrollTrigger: { trigger: lista, start: 'top 82%' },
    })
  }

  if (matchMedia('(pointer: fine)').matches && lista && img && foto) {
    const vaiX = gsap.quickTo(foto, 'x', { duration: reduzido ? 0 : 0.55, ease: 'power3.out' })
    const vaiY = gsap.quickTo(foto, 'y', { duration: reduzido ? 0 : 0.55, ease: 'power3.out' })
    let primeira = true
    ouvir(lista, 'pointermove', (e) => {
      if (primeira) { gsap.set(foto, { x: e.clientX + 140, y: e.clientY }); primeira = false }
      vaiX(e.clientX + 140); vaiY(e.clientY)
    })
    linhas.forEach((l) => ouvir(l, 'pointerenter', () => {
      // a foto da linha: a miniatura dela (o src já vem com o baseURL certo)
      const src = l.querySelector<HTMLImageElement>('.linha__mini')?.src
      if (!src) return
      if (img.src !== src) img.src = src
      gsap.to(foto, { opacity: 1, scale: 1, rotation: gsap.utils.random(-5, 5), duration: 0.4, ease: 'power3.out', overwrite: 'auto' })
    }))
    ouvir(lista, 'pointerleave', () => {
      gsap.to(foto, { opacity: 0, scale: 0.9, duration: 0.3, ease: 'power2.in', overwrite: 'auto' })
      primeira = true
    })
  }

  return {
    // depois de o filtro mudar (e o Vue já ter escondido as linhas): as visíveis entram de novo e as posições da
    // página são refeitas
    aoFiltrar() {
      const visiveis = linhas.filter((l) => !l.classList.contains('escondida'))
      if (!reduzido) gsap.fromTo(visiveis, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.03, ease: 'power2.out' })
      ScrollTrigger.refresh()
    },
    destruir() { for (const f of desfazer) f() },
  }
}
