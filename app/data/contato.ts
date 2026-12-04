// Depoimento, céu de fotos, contato e rodapé.

// Depoimento só com nome real e autorização. Sem depoimento ainda: deixe só o texto (uma frase do negócio, sem aspas)
// e autor: null; a altura da assinatura é reposta pelo CSS. Ou depoimento: null para tirar a citação.
export const depoimento: { texto: string; autor: string | null } | null = {
  texto: 'Eles passaram três semanas só ouvindo. A marca saiu em dez dias e nunca mais mexemos.',
  autor: 'Lúcia Amaral, Torra Alta',
}

// Trabalhos flutuando atrás do depoimento, como um eco do túnel. x e y: o lugar, em % da área; w: a largura;
// p: a profundidade, de 0 (longe) a 1 (perto): perto fica maior, nítida e anda mais com a rolagem.
export const ceu = [
  { foto: 't03.webp', x: '9%', y: '16%', w: 14, p: 0.95 },
  { foto: 't04.webp', x: '88%', y: '26%', w: 13, p: 1 },
  { foto: 't11.webp', x: '71%', y: '4%', w: 8, p: 0.7 },
  { foto: 't06.webp', x: '69%', y: '58%', w: 7.5, p: 0.6 },
  { foto: 't14.webp', x: '78%', y: '42%', w: 6.5, p: 0.5 },
  { foto: 't13.webp', x: '23%', y: '6%', w: 6, p: 0.4 },
  { foto: 't25.webp', x: '25%', y: '52%', w: 5.5, p: 0.4 },
  { foto: 't15.webp', x: '39%', y: '8%', w: 4.5, p: 0.3 },
  { foto: 't27.webp', x: '58%', y: '12%', w: 4.5, p: 0.3 },
  { foto: 't09.webp', x: '13%', y: '64%', w: 5, p: 0.35 },
  { foto: 't21.webp', x: '97%', y: '6%', w: 6, p: 0.5 },
  { foto: 't19.webp', x: '36%', y: '66%', w: 3.5, p: 0.25 },
  { foto: 't24.webp', x: '60%', y: '70%', w: 4, p: 0.3 },
  { foto: 't02.webp', x: '3%', y: '48%', w: 6, p: 0.55 },
]

// e-mail, WhatsApp (https://wa.me/55...) ou página de contato
export const convite = {
  titulo: 'Tem uma marca para desenhar?',
  botao: { rotulo: 'Escrever para o estúdio', href: 'mailto:ola@margem.studio' },
}

export const endereco = {
  email: 'ola@margem.studio',
  local: 'Rua da Harmonia, Recife',
}

// redes que a pessoa não tem saem; as que ficam ganham o link de verdade (na demo, '#')
export const redes = [
  { nome: 'Instagram', href: '#' },
  { nome: 'Behance', href: '#' },
  { nome: 'LinkedIn', href: '#' },
]
