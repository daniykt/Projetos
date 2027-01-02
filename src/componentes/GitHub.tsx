import { GITHUB, type Nivel, semanas } from '@/dados/github';
import { GraficoGitHub } from './GraficoGitHub';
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
        A rolagem (em GraficoGitHub) usa direction: rtl para começar no fim do ano (dezembro) sem esperar o JavaScript.
        A grade volta para ltr por dentro, então meses e dias seguem na ordem normal.
        Atenção: com rtl, scrollLeft vale 0 no fim (direita) e fica negativo ao rolar para janeiro.
        A grade tem min-width: max-content para caber inteira na própria caixa: com rtl,
        o que transborda para a direita não pode ser alcançado pela rolagem.
      */}
      <GraficoGitHub
        rotulo={`Gráfico de contribuições no GitHub em ${GITHUB.ano}, com ${total} no total. O ritmo cresce bastante em novembro e dezembro.`}
        legenda={
          <span>
            <b className="font-semibold text-texto">{total}</b> contribuições em {GITHUB.ano}
          </span>
        }
      >
        <div
          aria-hidden="true"
          // Sobre a grade, que já reage ao mouse, as partículas ficam só nas faíscas.
          data-rastro="sem-malha"
          className="grid min-w-max auto-cols-[minmax(13px,1fr)] grid-flow-col grid-rows-[20px_repeat(7,1fr)] gap-1 [direction:ltr]"
        >
          {semanas().map((s) => (
            <Semana key={s.dias[0].i} mes={s.mes} dias={s.dias} />
          ))}
        </div>
      </GraficoGitHub>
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
          data-i={d.i}
          data-fora={d.nivel === null ? '' : undefined}
          // data-atual: o dia escolhido pelo teclado.
          className={`aspect-square rounded-full data-atual:outline-2 data-atual:outline-offset-1 data-atual:outline-texto data-atual:outline-solid ${
            d.nivel === null ? '' : VERDE[d.nivel]
          }`}
        />
      ))}
    </>
  );
}
