// Conteúdo aprovado, cores e estágio de cada projeto.

export const ESTAGIOS = ['No papel', 'Em construção', 'Em uso', 'Lançado'] as const;

export type Estagio = (typeof ESTAGIOS)[number];

export type Cores = {
  /** Topo do degradê do card e do pôster. */
  escuro: string;
  /** Base do degradê. */
  medio: string;
  /** Cor do app: nome, pontos, barra e partículas. */
  cor: string;
  /** Destaque dentro do desenho. */
  destaque: string;
};

export type App = {
  id: 'devir' | 'lastro' | 'seiva' | 'sepia' | 'entrelinha';
  nome: string;
  estagio: Estagio;
  texto: string;
  /** Versão publicada, só para app em uso ou lançado. */
  versao?: string;
  /** Versão em que o código abre. */
  abertura: string;
  cores: Cores;
};

export const APPS: readonly App[] = [
  {
    id: 'devir',
    nome: 'Devir',
    estagio: 'Em uso',
    texto:
      'Um planner semanal para o computador. A semana em colunas, e um lugar para o que ainda não tem dia.',
    versao: 'v0.1.0',
    abertura: 'v1.0',
    cores: { escuro: '#1b1a17', medio: '#2b2823', cor: '#ece3d3', destaque: '#e2765a' },
  },
  {
    id: 'lastro',
    nome: 'Lastro',
    estagio: 'No papel',
    texto: 'Um app para cuidar do dinheiro, com os dados guardados no seu computador.',
    abertura: 'v1.0',
    // Ouro: o lastro que garante o dinheiro.
    cores: { escuro: '#231903', medio: '#7d570c', cor: '#f3bd3f', destaque: '#fff0c2' },
  },
  {
    id: 'seiva',
    nome: 'Seiva',
    estagio: 'No papel',
    texto: 'Projetos, metas e hobbies no mesmo lugar. Um hobby pode crescer e virar projeto.',
    abertura: 'v1.0',
    // Verde: o que cresce.
    cores: { escuro: '#0b2214', medio: '#2a6b40', cor: '#86d692', destaque: '#ecf7b4' },
  },
  {
    id: 'sepia',
    nome: 'Sépia',
    estagio: 'No papel',
    texto:
      'Um diário dos filmes, séries, animes, jogos, livros, mangás e HQs que passaram por mim.',
    abertura: 'v1.0',
    // Sépia: a foto antiga.
    cores: { escuro: '#28140a', medio: '#69391e', cor: '#eba676', destaque: '#fbe2c4' },
  },
  {
    id: 'entrelinha',
    nome: 'Entrelinha',
    estagio: 'No papel',
    texto: 'Revisa a interface de um site e mostra o trecho, a regra e a fonte de cada problema.',
    abertura: 'v1.0',
    // Azul da seleção e marca-texto.
    cores: { escuro: '#0d1535', medio: '#2d439a', cor: '#9db0ff', destaque: '#ffe45c' },
  },
];

/** Linha de situação: "Em uso · v0.1.0 · Código aberto na v1.0". */
export function situacao(app: App): string {
  return [app.estagio, app.versao, `Código aberto na ${app.abertura}`]
    .filter(Boolean)
    .join(' · ');
}
