// O Método: a tira de quadros (3:4) e a régua, um quadro por etapa, na mesma ordem. 3 a 5 etapas ficam bem; com
// poucos quadros a tira cabe na tela e fica parada (a régua continua andando).
// Um quadro é uma foto (arquivo em public/trabalhos/, vertical) ou { grade: true }: a marca desenhada na grade de
// construção, em SVG (app/components/MetodoGrade.vue; a cor é a --cor-marca).

export type Quadro = { foto: string; alt: string } | { grade: true; alt: string }

export const titulo = 'Como uma marca nasce aqui'

export const quadros: Quadro[] = [
  { foto: 'metodo-rascunho.webp', alt: 'Rascunho a lápis da marca em papel manteiga' },
  { grade: true, alt: 'A marca da Torra Alta na grade de construção' },
  { foto: 'metodo-sistema.webp', alt: 'Prancha do sistema da marca: cores, padrões e etiquetas' },
  { foto: 'metodo-rua.webp', alt: 'Embalagem de café com a marca, numa prateleira de concreto' },
]

export const etapas = [
  { nome: '01 Escuta', frase: 'Antes de desenhar, três semanas ouvindo quem faz.' },
  { nome: '02 Rascunho', frase: 'Lápis até uma forma aguentar sozinha.' },
  { nome: '03 Sistema', frase: 'Cor, letra e regra para a marca andar sem a gente.' },
  { nome: '04 Rua', frase: 'Prateleira, fachada, sacola: onde a marca trabalha.' },
]
