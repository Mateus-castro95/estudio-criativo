// O Estúdio: o manifesto, as notas da margem e a equipe.
//
// O manifesto é uma lista de pedaços, na ordem do texto:
//   { texto }                   palavras comuns (sobem uma a uma ao entrar)
//   { ancora: N, texto }        a palavra que recebe o fio da nota N da margem (toda nota precisa da sua palavra)
//   { foto, posicao, palavra }  uma foto pequena dentro da linha no lugar da palavra (que fica para o leitor de tela);
//                               posicao é o recorte (object-position)
// colado: true tira o espaço antes do pedaço (para pontuação logo depois de uma foto ou âncora).
// Não termine a frase numa palavra-foto, senão o ponto final pode cair sozinho na linha de baixo.

export type Pedaco =
  | { texto: string; colado?: boolean }
  | { ancora: number; texto: string; colado?: boolean }
  | { foto: string; posicao: string; palavra: string; colado?: boolean }

export const rotulo = 'Estúdio'

export const manifesto: Pedaco[] = [
  { texto: 'Somos seis' },
  { ancora: 0, texto: 'pessoas' },
  { texto: 'numa casa no Poço da Panela.' },
  { ancora: 1, texto: 'Desenhamos' },
  { texto: 'marcas para quem faz coisas com as' },
  { foto: 'sol.webp', posicao: '82% 70%', palavra: 'mãos' },
  { ancora: 2, texto: ':', colado: true },
  { texto: 'café,' },
  { foto: 't24.webp', posicao: '50% 55%', palavra: 'cerâmica' },
  { texto: ', livro, cadeira, festa.', colado: true },
]

// as notas da margem, na ordem das âncoras: a nota 0 liga na palavra { ancora: 0 }, e assim por diante (1 a 4 notas)
export const notas: string[] = ['desde 2016', '41 projetos', '9 cidades do Nordeste']

// uma bolinha por pessoa; as cores vêm de --cor-equipe-1 a 6 (tokens.css) e repetem a partir da sétima
export const equipe = { pessoas: 6, rotulo: 'A equipe: seis pessoas' }
