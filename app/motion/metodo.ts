// Método: a tira de quadros desliza presa ao scroll; o quadro do meio é a etapa ativa da régua.
// Qualquer número de quadros (app/data/metodo.ts), um por etapa da régua, na mesma ordem.
//
// Porte do src/motion/metodo.js do Profitize. A etapa ativa agora é estado do componente (aoMudarEtapa), e o --i de
// cada etapa sai do template.
import { gsap } from 'gsap'

export function metodo(secao: HTMLElement, aoMudarEtapa: (i: number) => void) {
  const janela = secao.querySelector<HTMLElement>('.metodo__janela')
  const tira = secao.querySelector<HTMLElement>('.metodo__tira')
  const quadros = tira ? ([...tira.children] as HTMLElement[]) : []
  if (!janela || !quadros.length) return
  const fio = secao.querySelector('.regua__fio i')
  let ativa = -1

  // x da tira para o quadro k (contínuo) ficar no centro da janela
  const xPara = (k: number) => {
    const w = quadros[0]!.offsetWidth
    const jw = janela.offsetWidth
    const min = jw - w * quadros.length
    // a tira inteira cabe na janela (poucos quadros): fica parada, alinhada à esquerda como o título
    if (min >= 0) return 0
    return Math.max(min, Math.min(0, jw / 2 - (k + 0.5) * w))
  }

  function aplicar(p: number) {
    const k = p * (quadros.length - 1)
    gsap.set(tira, { x: xPara(k) })
    if (fio) gsap.set(fio, { scaleX: p })
    quadros.forEach((q, i) => {
      const d = Math.min(1, Math.abs(i - k))
      q.style.opacity = String(1 - d * 0.28)
    })
    const a = Math.round(k)
    if (a !== ativa) {
      ativa = a
      aoMudarEtapa(a)
    }
  }
  aplicar(0)

  gsap.timeline({
    scrollTrigger: {
      trigger: secao, pin: true, start: 'top top',
      end: () => '+=' + Math.round(window.innerHeight * 2.6),
      scrub: true, invalidateOnRefresh: true,
      onUpdate: (st) => aplicar(st.progress),
      onRefresh: (st) => aplicar(st.progress),
    },
  })
  // os quadros ganharam opacity inline (fora do GSAP): o revert do contexto não os conhece
  return () => quadros.forEach((q) => q.style.removeProperty('opacity'))
}
