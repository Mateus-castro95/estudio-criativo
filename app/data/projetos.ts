// O Índice: os filtros e um projeto por linha. categoria liga o projeto a um filtro ('todos' mostra tudo).
// foto: arquivo em public/trabalhos/ (pequena na linha no celular, grande seguindo o cursor no computador, em
// retrato 4:5 cortado no meio: o assunto no meio da foto).

export const titulo = 'Todos os projetos'

// "15 de 41 projetos": o 15 é a contagem das linhas visíveis; o 41 é o total do estúdio (um fato)
export const totalDoEstudio = 41

export const filtros = [
  { id: 'todos', rotulo: 'Todos' },
  { id: 'identidade', rotulo: 'Identidade' },
  { id: 'embalagem', rotulo: 'Embalagem' },
  { id: 'editorial', rotulo: 'Editorial' },
  { id: 'digital', rotulo: 'Digital' },
]

export interface Projeto {
  ano: string
  cliente: string
  disciplina: string
  cidade: string
  categoria: string
  foto: string
}

export const projetos: Projeto[] = [
  { ano: '2025', cliente: 'Preamar', disciplina: 'Produto digital', cidade: 'Recife', categoria: 'digital', foto: 'preamar.webp' },
  { ano: '2025', cliente: 'Prato Raso', disciplina: 'Produto digital', cidade: 'João Pessoa', categoria: 'digital', foto: 't18.webp' },
  { ano: '2024', cliente: 'Torra Alta', disciplina: 'Identidade e embalagem', cidade: 'Garanhuns', categoria: 'embalagem', foto: 'torra-alta.webp' },
  { ano: '2024', cliente: 'Engenho Vau', disciplina: 'Rótulo', cidade: 'Pombos', categoria: 'embalagem', foto: 't10.webp' },
  { ano: '2024', cliente: 'Jandaíra', disciplina: 'Embalagem', cidade: 'Mossoró', categoria: 'embalagem', foto: 't20.webp' },
  { ano: '2023', cliente: 'Sól', disciplina: 'Identidade visual', cidade: 'Olinda', categoria: 'identidade', foto: 'sol.webp' },
  { ano: '2023', cliente: 'Cine Ladeira', disciplina: 'Festival', cidade: 'Olinda', categoria: 'identidade', foto: 't28.webp' },
  { ano: '2023', cliente: 'Âmbar Botica', disciplina: 'Embalagem', cidade: 'Natal', categoria: 'embalagem', foto: 't05.webp' },
  { ano: '2022', cliente: 'Restinga', disciplina: 'Design editorial', cidade: 'Recife', categoria: 'editorial', foto: 'restinga.webp' },
  { ano: '2022', cliente: 'Taipa', disciplina: 'Identidade', cidade: 'Caruaru', categoria: 'identidade', foto: 't06.webp' },
  { ano: '2022', cliente: 'Quadrante', disciplina: 'Revista', cidade: 'Recife', categoria: 'editorial', foto: 't23.webp' },
  { ano: '2021', cliente: 'Sururu', disciplina: 'Restaurante', cidade: 'Maceió', categoria: 'identidade', foto: 't07.webp' },
  { ano: '2021', cliente: 'Feira Aurora', disciplina: 'Sinalização', cidade: 'Recife', categoria: 'identidade', foto: 't21.webp' },
  { ano: '2020', cliente: 'Maré Mansa', disciplina: 'Cartaz e programa', cidade: 'Recife', categoria: 'editorial', foto: 't17.webp' },
  { ano: '2019', cliente: 'Casa Cajá', disciplina: 'Identidade', cidade: 'Fortaleza', categoria: 'identidade', foto: 't25.webp' },
]
