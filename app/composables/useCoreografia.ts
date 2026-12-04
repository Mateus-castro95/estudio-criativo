// A ordem do movimento (o src/main.js do Profitize, em Vue).
//
// Cada seção registra o seu movimento no setup, com useMovimento(ordem, iniciar). A página (pages/index.vue) chama
// useCoreografia() e, quando tudo já está montado, roda a fila nesta ordem:
//   1. PRESA   as seções presas, na ordem da página: o túnel (cena em Three.js + percurso) e o método
//   2. SECAO   as animações das outras seções
//   3. NAV     a nav
//   4. o Lenis por último: nascido antes dos pins, ele guarda a altura antiga e a página trava no meio
// Cada iniciar roda dentro de um gsap.context, e pode devolver uma função de limpeza (ouvintes, Three.js). Ao
// desmontar, tudo se desfaz na ordem inversa: o Lenis, depois cada contexto (revert() tira pins, tweens e estilos).
// Uma seção que sai da página simplesmente não registra nada.
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { InjectionKey } from 'vue'
import { criarSuave } from '~/motion/suave'

export const ORDEM = { PRESA: 1, SECAO: 2, NAV: 3 } as const

export interface Contexto { reduzido: boolean }
type Iniciar = (ctx: Contexto) => void | (() => void)
interface Passo { ordem: number; iniciar: Iniciar }

const CHAVE: InjectionKey<Passo[]> = Symbol('coreografia')

export function useMovimento(ordem: number, iniciar: Iniciar) {
  const fila = inject(CHAVE, null)
  if (!fila) throw new Error('useMovimento: a seção precisa estar dentro de uma página com useCoreografia()')
  fila.push({ ordem, iniciar })
}

export function useCoreografia() {
  const fila: Passo[] = []
  provide(CHAVE, fila)
  const desfazer: (() => void)[] = []

  onMounted(() => {
    const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches
    // sort estável: dentro da mesma ordem, vale a ordem da página
    for (const passo of [...fila].sort((a, b) => a.ordem - b.ordem)) {
      let limpar: void | (() => void)
      const ctx = gsap.context(() => { limpar = passo.iniciar({ reduzido }) })
      desfazer.push(() => { limpar?.(); ctx.revert() })
    }
    const suave = reduzido ? null : criarSuave()
    if (suave) desfazer.push(suave.destruir)
    exporNoConsole({ lenis: suave?.lenis ?? null })

    let vivo = true
    desfazer.push(() => { vivo = false })
    document.fonts?.ready.then(() => { if (vivo) ScrollTrigger.refresh() })
  })

  onBeforeUnmount(() => {
    while (desfazer.length) desfazer.pop()!()
  })
}

// window.__margem guarda o percurso, a cena e o Lenis, para conferir uma posição do túnel pelo console
// (ex.: __margem.percurso.labels, __margem.lenis.scrollTo(...)), como no Profitize.
export function exporNoConsole(dados: Record<string, unknown>) {
  const w = window as unknown as { __margem?: Record<string, unknown> }
  w.__margem = { ...w.__margem, ...dados }
}
