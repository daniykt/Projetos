// Contribuições reais de github.com/daniykt, lidas em 31/12/2026. Um valor por dia, a partir de 28/12/2025.

/** Nível de verde do dia, de 0 (vazio) a 4. */
export type Nivel = 0 | 1 | 2 | 3 | 4;

export type Contribuicoes = {
  /** Primeiro dia da grade (um domingo), em AAAA-MM-DD. */
  inicio: string;
  /** Ano mostrado no gráfico. Dias de outros anos ficam vazios. */
  ano: number;
  total: number;
  /** Contribuições por dia, a partir de `inicio`. */
  dias: readonly number[];
  /** Um dígito de 0 a 4 por dia, na mesma ordem de `dias`. */
  niveis: string;
};

export const GITHUB: Contribuicoes = {
  inicio: '2025-12-28',
  ano: 2026,
  total: 2307,
  dias: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,7,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,0,0,0,0,0,0,0,0,0,1,1,0,0,0,4,0,1,1,2,2,5,0,1,0,0,6,5,3,5,13,2,1,0,0,2,2,0,7,5,0,5,0,0,3,5,14,1,6,2,4,2,5,11,13,5,7,6,12,13,4,11,3,6,16,6,5,1,7,3,10,3,0,10,20,9,12,11,8,31,17,0,19,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,2,0,0,0,0,0,0,0,0,0,0,0,0,32,8,6,0,15,21,0,0,1,0,31,0,35,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,0,0,0,0,0,0,0,0,27,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,18,24,17,0,0,0,17,0,0,0,0,0,14,0,0,0,0,0,0,15,1,13,2,0,0,7,7,4,0,0,10,0,4,7,6,0,0,0,0,0,0,0,0,6,13,0,0,21,11,0,1,13,0,0,3,5,2,2,0,11,0,0,43,20,8,31,11,1,29,23,1,2,25,29,22,11,1,1,2,1,0,9,23,0,127,0,16,0,11,0,0,0,11,30,62,24,26,27,44,29,20,32,0,21,8,31,17,0,0,0,0,0,0,0,0,0,48,33,60,0,118,34,150,62,49,50,5,26],
  niveis:
    '000000000000000000000000000000000000000010000000000000000000000000100000000011000101111101001111111001101101001111111111111111111121111111012111122020000000000000100001000000000000311012001020300000000000000000010000000002000000000000000000122200020000010000001111001110010111000000001100210110011110100321211221122211111012040201000124222322302122000000000434043444412',
};

const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'] as const;

export type Dia = {
  /** Índice em `dias`. */
  i: number;
  /** Vazio quando o dia é de outro ano. */
  nivel: Nivel | null;
};

export type Semana = {
  /** Nome do mês quando a semana abre um mês novo do ano. */
  mes: (typeof MESES)[number] | null;
  dias: Dia[];
};

const MESES_POR_EXTENSO = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
] as const;

/** Data do dia `i`, em UTC: servidor e navegador chegam ao mesmo texto em qualquer fuso. */
function data(dados: Contribuicoes, i: number): Date {
  const [ano, mes, dia] = dados.inicio.split('-').map(Number);
  return new Date(Date.UTC(ano, mes - 1, dia + i));
}

/** "5 de março: 12 contribuições", "1 de janeiro: nenhuma contribuição". */
export function textoDia(i: number, dados: Contribuicoes = GITHUB): string {
  const d = data(dados, i);
  const n = dados.dias[i];
  return `${d.getUTCDate()} de ${MESES_POR_EXTENSO[d.getUTCMonth()]}: ${n || 'nenhuma'} ${n > 1 ? 'contribuições' : 'contribuição'}`;
}

/** Primeiro e último dia do ano mostrado, como índices em `dias`. */
export function limites(dados: Contribuicoes = GITHUB): { ini: number; fim: number } {
  let ini = -1;
  let fim = -1;
  for (let i = 0; i < dados.dias.length; i++) {
    if (data(dados, i).getUTCFullYear() !== dados.ano) continue;
    if (ini < 0) ini = i;
    fim = i;
  }
  return { ini, fim };
}

function nivel(digito: string): Nivel {
  const n = Number(digito);
  if (n === 0 || n === 1 || n === 2 || n === 3 || n === 4) return n;
  throw new Error(`Nível inválido no gráfico do GitHub: "${digito}"`);
}

/** Agrupa os dias em semanas de domingo a sábado. O mês entra na semana cujo sábado já é dele. */
export function semanas(dados: Contribuicoes = GITHUB): Semana[] {
  if (dados.niveis.length !== dados.dias.length) {
    throw new Error('O gráfico do GitHub tem dias e níveis em número diferente.');
  }
  const lista: Semana[] = [];
  let mesAtual = -1;

  for (let i = 0; i < dados.dias.length; i += 7) {
    const sabado = data(dados, i + 6);
    const novo = sabado.getUTCMonth() !== mesAtual && sabado.getUTCFullYear() === dados.ano;
    mesAtual = sabado.getUTCMonth();
    const dias: Dia[] = [];
    for (let j = i; j < Math.min(i + 7, dados.dias.length); j++) {
      dias.push({ i: j, nivel: data(dados, j).getUTCFullYear() === dados.ano ? nivel(dados.niveis[j]) : null });
    }
    lista.push({ mes: novo ? MESES[mesAtual] : null, dias });
  }
  return lista;
}
