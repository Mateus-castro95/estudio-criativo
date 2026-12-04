// Contato: trabalhos flutuando em camadas (os mais perto andam mais) e o wordmark subindo por baixo.
// Cada foto flutuante diz a profundidade em --p no próprio style (vem de app/data/contato.ts): de 0 (longe) a 1 (perto).
//
// Porte do src/motion/contato.js do Profitize.
import { gsap } from 'gsap'

export function contato(secao: HTMLElement) {
  for (const el of secao.querySelectorAll<HTMLElement>('.flutua')) {
    const p = parseFloat(el.style.getPropertyValue('--p')) || 0.5
    gsap.fromTo(el, { y: 160 * p }, {
      y: -160 * p, ease: 'none',
      scrollTrigger: { trigger: secao, start: 'top bottom', end: 'bottom bottom', scrub: true },
    })
  }
  const rodape = secao.querySelector('.rodape')
  const marca = secao.querySelector('.rodape__marca-in')
  if (rodape && marca) gsap.from(marca, {
    yPercent: 55, ease: 'none',
    scrollTrigger: { trigger: rodape, start: 'top bottom', end: 'bottom bottom', scrub: true },
  })
  const citacao = secao.querySelector('.citacao')
  if (citacao) gsap.from(citacao.querySelectorAll(':scope > *'), {
    opacity: 0, y: 24, duration: 0.9, ease: 'power3.out', stagger: 0.15,
    scrollTrigger: { trigger: citacao, start: 'top 75%' },
  })
}
