// Textos soltos da página: o hero, o fim do túnel e a nav. Fato nunca se inventa: "41 projetos desde 2016" e
// "Quatro de 41." são números do estúdio (ver CLAUDE.md, Personalizar).

export const hero = {
  // a frase do centro, em duas linhas de até ~30 caracteres cada (no celular, mais que isso quebra em três)
  frase: ['Marcas que ainda fazem sentido', 'daqui a dez anos.'],
  dica: 'Role para entrar',
  local: 'Recife · 41 projetos desde 2016',
}

// o fim do túnel, depois do último case
export const fimDoTunel = {
  frase: 'Quatro de 41.',
  botao: { rotulo: 'Ver todos os projetos', href: '#indice' },
}

export const nav = [
  { rotulo: 'Projetos', href: '#indice' },
  { rotulo: 'Estúdio', href: '#estudio' },
  { rotulo: 'Contato', href: '#contato' },
]

// A página nos buscadores e na prévia do link (WhatsApp, Instagram, LinkedIn, Facebook, X).
// imagem: arquivo em public/, 1200 × 630, JPG (o formato que todas as redes aceitam). Na demo, um print do hero.
// O endereço completo da imagem precisa do domínio do site: NUXT_PUBLIC_SITE_URL no build (ver nuxt.config.ts).
export const seo = {
  titulo: 'Margem · estúdio de marcas em Recife',
  descricao: 'Estúdio de design de marcas em Recife. 41 projetos desde 2016.',
  nomeDoSite: 'Margem',
  imagem: { arquivo: 'og-hero.jpg', largura: 1200, altura: 630, alt: 'Margem: marcas que ainda fazem sentido daqui a dez anos' },
}
