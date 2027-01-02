'use client';

import { useEffect, useRef } from 'react';
import type { App, Cores } from '@/dados/apps';
import { ARTE } from '@/desenhos/barras';
import { FUNDO } from '@/desenhos/cores';
import { limita, preparar, solta } from '@/movimento/canvas';
import { acordar, aoMudarMovimento, movimentoReduzido, registrar } from '@/movimento/relogio';

/** Tempo para a barra encher até o estágio. */
const ENCHER_MS = 1300;

type Props = {
  id: App['id'];
  cores: Cores;
  /** Estágio de 1 (no papel) a 4 (lançado): a barra acende até ele. */
  passo: number;
  /** Altura reservada pela estrutura, para a página não mudar quando o desenho entra. */
  className: string;
};

/**
 * Barra de um app: o desenho inteiro apagado, aceso até o estágio. Enche ao entrar na tela
 * e de novo quando o mouse entra na linha.
 */
export function DesenhoBarra({ id, cores, passo, className }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { escuro, medio, cor, destaque } = cores;

  useEffect(() => {
    const cv = ref.current;
    const linha = cv?.parentElement;
    if (!cv || !linha) return;
    const arte = ARTE[id];
    const c: Cores = { escuro, medio, cor, destaque };
    // k: quanto da barra está aceso, de 0 a 1. t0: início do enchimento, 0 quando parada.
    const b = { k: movimentoReduzido() ? 1 : 0, t0: 0 };
    let naTela = false;

    const pintar = () => {
      const x = preparar(cv);
      if (!x) return;
      const w = cv.clientWidth;
      const h = cv.clientHeight;
      const f = ((w * passo) / 4) * b.k;
      x.globalAlpha = 0.13;
      arte(x, w, h, c);
      x.globalAlpha = 1;
      x.save();
      x.beginPath();
      x.rect(0, 0, f, h);
      x.clip();
      x.fillStyle = FUNDO;
      x.fillRect(0, 0, w, h);
      arte(x, w, h, c);
      x.restore();
      if (b.k > 0.02) {
        x.fillStyle = cor;
        x.fillRect(f - 1, 0, 2, h);
      }
    };
    const encher = () => {
      if (movimentoReduzido()) return;
      b.t0 = performance.now();
      b.k = 0;
      acordar();
    };

    const tamanho = new ResizeObserver(pintar);
    tamanho.observe(cv);

    const olho = new IntersectionObserver(
      ([e]) => {
        naTela = e.isIntersecting;
        if (!naTela) return;
        if (b.k === 0 && !b.t0) encher();
        else pintar();
      },
      { threshold: 0.15 },
    );
    olho.observe(cv);

    const entra = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && b.k === 1) encher();
    };
    linha.addEventListener('pointerenter', entra);

    const desregistrar = registrar((agora) => {
      if (!b.t0) return false;
      const k = limita((agora - b.t0) / ENCHER_MS);
      b.k = solta(k);
      if (k === 1) {
        b.t0 = 0;
        b.k = 1;
      }
      if (naTela) pintar();
      return b.t0 !== 0;
    });
    const desligarPreferencia = aoMudarMovimento((reduzido) => {
      if (!reduzido) return;
      b.t0 = 0;
      b.k = 1;
      pintar();
    });

    return () => {
      tamanho.disconnect();
      olho.disconnect();
      linha.removeEventListener('pointerenter', entra);
      desregistrar();
      desligarPreferencia();
    };
  }, [id, escuro, medio, cor, destaque, passo]);

  return <canvas ref={ref} aria-hidden="true" className={`w-full ${className}`} />;
}
