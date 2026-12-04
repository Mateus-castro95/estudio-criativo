// GSAP e ScrollTrigger: registrados uma vez, só no navegador (no servidor não há rolagem nem window).
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default defineNuxtPlugin(() => {
  gsap.registerPlugin(ScrollTrigger)
})
