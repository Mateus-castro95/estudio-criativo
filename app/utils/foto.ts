import { joinURL } from 'ufo'

// Caminho de uma foto de public/trabalhos/, já com o baseURL do site. Os dados (app/data/) guardam só o nome do
// arquivo; assim o site funciona na raiz do domínio ou numa subpasta (NUXT_APP_BASE_URL=/margem/ no build).
export function foto(nome: string) {
  return joinURL(useRuntimeConfig().app.baseURL, 'trabalhos', nome)
}
