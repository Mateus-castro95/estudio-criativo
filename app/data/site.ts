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
