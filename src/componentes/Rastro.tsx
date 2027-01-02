'use client';

import { useEffect, useRef } from 'react';
import { PAPEL } from '@/desenhos/cores';
import { preparar, sorte } from '@/movimento/canvas';
import { acordar, aoMudarMovimento, movimentoReduzido, registrar } from '@/movimento/relogio';

/** Com o mouse parado por este tempo, a malha some. */
const PARADO_MS = 1400;
/** Malha: distância entre pontos e raio em volta do cursor. */
const PASSO = 9;
const RAIO = 88;
/** Limite de faíscas na tela. */
const MAX_FAISCAS = 140;

type Faisca = { x: number; y: number; vx: number; vy: number; v: number; r: number; c: string };

/**
 * Cor das partículas pelo que está embaixo delas: a cor do app em cards e barras
 * (data-rastro-cor), papel no resto.
 */
const corEmbaixo = (el: Element) => el.closest('[data-rastro-cor]')?.getAttribute('data-rastro-cor') ?? PAPEL;

/**
 * Força da malha. Sobre os desenhos, que já reagem, ficam só as faíscas (data-rastro="sem-malha");
 * sobre texto, a malha fica fraca.
 */
const forcaEmbaixo = (el: Element) =>
  el.closest('[data-rastro="sem-malha"]') ? 0 : el.closest('p,h1,h2,h3,a,button,img') ? 0.4 : 1;

/**
 * Partículas finas que só aparecem perto do mouse, no site inteiro. Não recebem clique.
 * No toque, só faíscas, sem malha.
 */
export function Rastro() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    // x, y: centro da malha, que segue o cursor (ax, ay) com atraso. f: força atual; af: força pedida.
    // v: velocidade do mouse, de 0 a 1, que decide quantas faíscas saem.
    const R = { x: 0, y: 0, ax: 0, ay: 0, f: 0, af: 0, v: 0, parou: 0, cor: PAPEL, limpo: true };
    let faiscas: Faisca[] = [];

    const faisca = (x: number, y: number, f: number) => {
      const a = Math.random() * 6.283;
      const q = 10 + Math.random() * 48 * f;
      faiscas.push({
        x: x + (Math.random() - 0.5) * 26,
        y: y + (Math.random() - 0.5) * 20,
        vx: Math.cos(a) * q,
        vy: Math.sin(a) * q - 20 * f,
        v: 1,
        r: 0.35 + Math.random() * 0.85,
        c: R.cor,
      });
    };

    const limpar = () => {
      faiscas = [];
      R.f = R.af = R.v = 0;
      if (!R.limpo) preparar(cv);
      R.limpo = true;
    };

    const mexe = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || movimentoReduzido()) return;
      if (R.f < 0.02 && !faiscas.length) {
        R.x = e.clientX;
        R.y = e.clientY;
      }
      R.v = Math.min(1, R.v + Math.hypot(e.clientX - R.ax, e.clientY - R.ay) / 160);
      R.ax = e.clientX;
      R.ay = e.clientY;
      R.parou = performance.now();
      const el = e.target instanceof Element ? e.target : document.body;
      R.cor = corEmbaixo(el);
      R.af = forcaEmbaixo(el);
      acordar();
    };
    const sai = () => {
      R.af = 0;
    };
    const toca = (e: PointerEvent) => {
      if (movimentoReduzido()) return;
      if (e.target instanceof Element) R.cor = corEmbaixo(e.target);
      for (let n = 0; n < 10; n++) faisca(e.clientX, e.clientY, 1);
      acordar();
    };

    addEventListener('pointermove', mexe);
    addEventListener('pointerdown', toca);
    document.documentElement.addEventListener('pointerleave', sai);

    const desregistrar = registrar((agora, dt) => {
      if (movimentoReduzido()) {
        limpar();
        return false;
      }
      if (agora - R.parou > PARADO_MS) R.af = 0;
      R.f += (R.af - R.f) * 0.09;
      R.x += (R.ax - R.x) * 0.2;
      R.y += (R.ay - R.y) * 0.2;
      if (Math.random() < R.v * 1.1) for (let n = 0; n < 1 + R.v * 1.4; n++) faisca(R.ax, R.ay, R.v);
      R.v *= 0.86;
      faiscas = faiscas.filter((g) => (g.v -= dt * 0.95) > 0).slice(-MAX_FAISCAS);
      if (R.f < 0.01 && !faiscas.length) {
        if (!R.limpo) preparar(cv);
        R.limpo = true;
        return false;
      }
      R.limpo = false;
      const x = preparar(cv);
      if (!x) return false;
      const t = agora / 1000;
      if (R.f > 0.01) {
        x.fillStyle = R.cor;
        x.beginPath();
        for (let j = Math.floor((R.y - RAIO) / PASSO); j <= (R.y + RAIO) / PASSO; j++)
          for (let i = Math.floor((R.x - RAIO) / PASSO); i <= (R.x + RAIO) / PASSO; i++) {
            const X = i * PASSO;
            const Y = j * PASSO;
            const k = 1 - Math.hypot(X - R.x, Y - R.y) / RAIO;
            if (k <= 0) continue;
            // Alguns pontos piscam maiores, trocando de lugar com o tempo.
            const b = sorte(i, j + Math.floor(t * 2.2 + sorte(j, i) * 8));
            const r = k * R.f * (b > 0.72 ? 1.35 : 0.62);
            if (r > 0.12) {
              x.moveTo(X + r, Y);
              x.arc(X, Y, r, 0, 6.283);
            }
          }
        x.fill();
      }
      for (const g of faiscas) {
        g.vx *= 0.97;
        g.vy = g.vy * 0.97 + 22 * dt;
        g.x += g.vx * dt;
        g.y += g.vy * dt;
        x.fillStyle = g.c;
        x.beginPath();
        x.arc(g.x, g.y, g.r * Math.min(1, g.v * 2), 0, 6.283);
        x.fill();
      }
      return true;
    });
    const desligarPreferencia = aoMudarMovimento((reduzido) => {
      if (reduzido) limpar();
    });

    return () => {
      removeEventListener('pointermove', mexe);
      removeEventListener('pointerdown', toca);
      document.documentElement.removeEventListener('pointerleave', sai);
      desregistrar();
      desligarPreferencia();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-8 size-full" />;
}
