// Os cases em destaque, na ordem do túnel. Cada um sai da parede, cobre a tela e vira a abertura do case.
// foto: arquivo em public/trabalhos/ (paisagem 3:2, 1500 px de largura ou mais; outra proporção é cortada no meio).
// Qualquer quantidade (2 a 6 ficam bem): o túnel fica mais longo ou mais curto e o "01 / 04" se refaz sozinho.
// Lembre de reescrever o "Quatro de 41." em site.ts. O nome do cliente aparece enorme: até ~14 caracteres.

export interface Caso {
  cliente: string
  ano: string
  disciplina: string
  cidade: string
  resumo: string
  foto: string
  alt: string
  // "Abrir o case": a página do trabalho. Sem página, deixe null e o botão some.
  href: string | null
}

export const casos: Caso[] = [
  {
    cliente: 'Torra Alta',
    ano: '2024',
    disciplina: 'Identidade e embalagem',
    cidade: 'Garanhuns',
    resumo: 'Café de altitude do Agreste. Uma marca que empilha a serra em três meias-luas.',
    foto: 'torra-alta.webp',
    alt: 'Sacos de café da Torra Alta num parapeito de concreto',
    href: '#torra-alta',
  },
  {
    cliente: 'Sól',
    ano: '2023',
    disciplina: 'Identidade visual',
    cidade: 'Olinda',
    resumo: 'Cerâmica feita a quatro mãos. O nome em relevo, sem tinta, como a argila pede.',
    foto: 'sol.webp',
    alt: 'Caixa com o nome Sól em relevo e dois copos de cerâmica',
    href: '#sol',
  },
  {
    cliente: 'Restinga',
    ano: '2022',
    disciplina: 'Design editorial',
    cidade: 'Recife',
    resumo: 'Editora de livros de natureza. Capas em tecido verde e um galho de traço só.',
    foto: 'restinga.webp',
    alt: 'Livros verdes em tecido da editora Restinga numa prateleira',
    href: '#restinga',
  },
  {
    cliente: 'Preamar',
    ano: '2025',
    disciplina: 'Produto digital',
    cidade: 'Recife',
    resumo: 'Tábua de marés para quem surfa cedo. A curva da maré virou a interface.',
    foto: 'preamar.webp',
    alt: 'Celular com o app de marés Preamar e um cartão com a marca',
    href: '#preamar',
  },
]
