'use client';

import { useEffect, useRef } from 'react';
import type { App, Cores } from '@/dados/apps';
import { FORMA } from '@/desenhos/formas';
import { limita } from '@/movimento/canvas';
import { acordar, aoMudarMovimento, movimentoReduzido, registrar } from '@/movimento/relogio';
import { type Area, Reticula } from '@/movimento/reticula';

const celular = () => innerWidth < 561;

/**
 * Onde fica o desenho no card. No celular (card compacto), à direita do nome, com 86 a 150 px.
 * No computador, entre o nome e o texto, sem nunca chegar ao texto.
 */
const areaCard: Area = (w, h) => {
  if (celular()) {
    const d = limita(w - 212, 86, 150);
    return { x: w - 18 - d, y: 18 + (d < 120 ? (118 - d * 0.8) / 2 : 0), w: d, h: d < 120 ? d * 0.8 : 118 };
  }
  return { x: 24, y: 104, w: w - 48, h: Math.min(w - 48, h - 104 - (w < 306 ? 210 : 172)) };
};

const passoCard = () => (celular() ? 3.4 : 5.2);

type Props = { id: App['id']; cores: Pick<Cores, 'cor' | 'destaque'> };

/** Desenho em pontos de um card. Reage ao mouse; no celular, só ao toque. */
export function DesenhoCard({ id, cores }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { cor, destaque } = cores;

  useEffect(() => {
    const cv = ref.current;
    const card = cv?.parentElement;
    if (!cv || !card) return;
    const r = new Reticula(cv, FORMA[id], { cor, destaque }, areaCard, passoCard());
    let naTela = false;

    const parado = () => {
      r.repousar();
      r.pintar(1);
    };
    const remontar = () => {
      r.passo = passoCard();
      r.montar();
      if (movimentoReduzido()) parado();
      else r.pintar(performance.now() / 1000);
    };

    // Primeira medida na hora; as seguintes esperam o fim do redimensionamento.
    let primeira = true;
    let espera = 0;
    const tamanho = new ResizeObserver(() => {
      if (primeira) {
        primeira = false;
        remontar();
        return;
      }
      clearTimeout(espera);
      espera = window.setTimeout(remontar, 120);
    });
    tamanho.observe(cv);

    const olho = new IntersectionObserver(
      ([e]) => {
        naTela = e.isIntersecting;
        if (naTela) acordar();
      },
      { threshold: 0.15 },
    );
    olho.observe(cv);

    const desouvir = r.ouvir(card, acordar);
    const desregistrar = registrar((agora, _dt, conta) => {
      if (!naTela || movimentoReduzido()) return false;
      // Parado, o desenho só respira: um quadro a cada quatro basta.
      if (r.agitada || conta % 4 === 0) r.pintar(agora / 1000, agora);
      return true;
    });
    const desligarPreferencia = aoMudarMovimento((reduzido) => {
      if (reduzido) parado();
    });

    return () => {
      clearTimeout(espera);
      tamanho.disconnect();
      olho.disconnect();
      desouvir();
      desregistrar();
      desligarPreferencia();
    };
  }, [id, cor, destaque]);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 -z-1 size-full" />;
}
