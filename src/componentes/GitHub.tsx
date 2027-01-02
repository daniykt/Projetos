import { GITHUB, type Nivel, semanas } from '@/dados/github';
import { Secao } from './Secao';

const VERDE: Record<Nivel, string> = {
  0: 'bg-git-0',
  1: 'bg-git-1',
  2: 'bg-git-2',
  3: 'bg-git-3',
  4: 'bg-git-4',
};

export function GitHub() {
  const total = new Intl.NumberFormat('pt-BR').format(GITHUB.total);
  return (
    <Secao titulo="No GitHub" className="mt-[clamp(72px,12vh,120px)] min-[861px]:mt-[clamp(96px,15vh,150px)]">
      {/*
        direction: rtl faz a rolagem começar no fim do ano (dezembro) sem JavaScript.
        A grade volta para ltr por dentro, então meses e dias seguem na ordem normal.
        Atenção: com rtl, scrollLeft vale 0 no fim (direita) e fica negativo ao rolar para janeiro.
        A grade tem min-width: max-content para caber inteira na própria caixa: com rtl,
        o que transborda para a direita não pode ser alcançado pela rolagem.
      */}
      <div
        role="region"
        tabIndex={0}
        aria-label={`Gráfico de contribuições no GitHub em ${GITHUB.ano}, com ${total} no total. O ritmo cresce bastante em novembro e dezembro.`}
        className="-m-[6px] overflow-x-auto p-[6px_6px_8px] [direction:rtl] [scrollbar-width:thin]"
      >
        <div
          aria-hidden="true"
          className="grid min-w-max auto-cols-[minmax(13px,1fr)] grid-flow-col grid-rows-[20px_repeat(7,1fr)] gap-1 [direction:ltr]"
        >
          {semanas().map((s) => (
            <Semana key={s.dias[0].i} mes={s.mes} dias={s.dias} />
          ))}
        </div>
      </div>
      <p className="mt-4 flex min-h-[27px] justify-between gap-4 text-apoio max-[641px]:min-h-[54px] max-[641px]:flex-col max-[641px]:gap-0">
        <span>
          <b className="font-semibold text-texto">{total}</b> contribuições em {GITHUB.ano}
        </span>
      </p>
    </Secao>
  );
}

function Semana({ mes, dias }: ReturnType<typeof semanas>[number]) {
  return (
    <>
      {/* Largura zero: o nome do mês passa por cima das colunas seguintes sem alargar a sua. */}
      <span className="w-0 text-[13px] leading-none whitespace-nowrap text-apoio">{mes}</span>
      {dias.map((d) => (
        <span
          key={d.i}
          className={`aspect-square rounded-full ${d.nivel === null ? '' : VERDE[d.nivel]}`}
        />
      ))}
    </>
  );
}
