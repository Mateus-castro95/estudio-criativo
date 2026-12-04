// Estúdio: palavras do manifesto sobem em sequência; os fios da margem se desenham ligando nota e palavra.
// Cada nota da margem (data-nota="N") ganha um fio (o <path data-fio="N">) até a palavra com data-ancora="N" do
// manifesto. No celular (até 760 px) as notas viram uma lista embaixo do texto, sem fios.
//
// Porte do src/motion/estudio.js do Profitize. No original, o JS quebrava o texto em <span> e criava os <path>;
// aqui o SecaoEstudio.vue já monta as palavras e os fios a partir de app/data/estudio.ts, e este módulo só mede e anima.
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function estudio(secao: HTMLElement, { reduzido }: { reduzido: boolean }) {
  const manifesto = secao.querySelector<HTMLElement>('.estudio__manifesto')
  const margem = secao.querySelector<HTMLElement>('.estudio__margem')
  const svg = secao.querySelector<SVGSVGElement>('.estudio__fios')
  const desktop = matchMedia('(min-width: 761px)')
  // trios nota → palavra → fio, na ordem das notas
  const pares = [...secao.querySelectorAll<HTMLElement>('.nota')]
    .map((nota) => ({
      nota,
      ancora: secao.querySelector<HTMLElement>(`[data-ancora="${nota.dataset.nota}"]`),
      fio: svg?.querySelector<SVGPathElement>(`[data-fio="${nota.dataset.nota}"]`) ?? null,
    }))
    .filter((p): p is { nota: HTMLElement; ancora: HTMLElement; fio: SVGPathElement } => !!(p.ancora && p.fio && margem))
  const notas = pares.map((p) => p.nota)
  const ancoras = pares.map((p) => p.ancora)
  const fios = pares.map((p) => p.fio)
  if (!manifesto) return

  // as palavras (e as âncoras e as palavras-foto) são os filhos do manifesto: para medir o fim de cada linha e animar
  const palavras = [...manifesto.children] as HTMLElement[]
  const itens = palavras

  // fim da linha onde está a palavra-âncora: o fio sai dali e não corta o texto
  function fimDaLinha(a: HTMLElement) {
    const t = a.getBoundingClientRect()
    let dir = t.right
    for (const it of itens) {
      const r = it.getBoundingClientRect()
      if (Math.abs(r.top + r.height / 2 - (t.top + t.height / 2)) < t.height * 0.4) dir = Math.max(dir, r.right)
    }
    return dir
  }

  // posiciona cada nota na altura da sua palavra e desenha a curva entre elas
  function medir() {
    if (!desktop.matches || !pares.length || !margem) return
    const base = secao.getBoundingClientRect()
    const m = margem.getBoundingClientRect()
    ancoras.forEach((a, i) => {
      const r = a.getBoundingClientRect()
      const y1 = r.top - base.top + r.height * 0.55
      const x1 = fimDaLinha(a) - base.left + 18
      const y2 = y1 - r.height * 0.2
      notas[i]!.style.top = `${y2 - (m.top - base.top)}px`
      const x2 = m.left - base.left + m.width * 0.09 - 14
      const meio = x1 + (x2 - x1) * 0.5
      fios[i]!.setAttribute('d', `M${x1} ${y1}C${meio} ${y1 + 26} ${meio} ${y2} ${x2} ${y2}`)
      const len = fios[i]!.getTotalLength()
      fios[i]!.style.strokeDasharray = String(len)
      fios[i]!.dataset.len = String(len)
    })
  }
  let vivo = true
  medir()
  if (pares.length) ScrollTrigger.addEventListener('refreshInit', medir)
  document.fonts?.ready.then(() => { if (vivo) { medir(); ScrollTrigger.refresh() } })
  const destruir = () => {
    vivo = false
    ScrollTrigger.removeEventListener('refreshInit', medir)
  }

  if (reduzido) return destruir
  gsap.from(palavras, {
    yPercent: 45, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.022,
    scrollTrigger: { trigger: manifesto, start: 'top 78%' },
  })
  fios.forEach((f, i) => {
    gsap.fromTo(f, { strokeDashoffset: () => +(f.dataset.len ?? 0) || 400 }, {
      strokeDashoffset: 0, ease: 'none',
      scrollTrigger: { trigger: ancoras[i], start: 'top 80%', end: 'top 45%', scrub: true, invalidateOnRefresh: true },
    })
    gsap.from(notas[i]!, {
      opacity: 0, x: -10, duration: 0.5, ease: 'power2.out',
      scrollTrigger: { trigger: ancoras[i], start: 'top 50%', toggleActions: 'play none none reverse' },
    })
  })
  const equipe = secao.querySelector('.estudio__equipe')
  if (equipe) gsap.from(equipe.querySelectorAll('li'), {
    scale: 0, duration: 0.5, ease: 'back.out(2)', stagger: 0.06,
    scrollTrigger: { trigger: equipe, start: 'top 90%' },
  })
  return destruir
}
