// Retícula: um desenho vira pontos, e os pontos reagem ao mouse e ao toque.
import type { Cores } from '@/dados/apps';
import type { Forma } from '@/desenhos/formas';
import { preparar, sorte } from './canvas';

export type Retangulo = { x: number; y: number; w: number; h: number };
/** Onde o desenho fica dentro do canvas, pela largura e altura dele. */
export type Area = (w: number, h: number) => Retangulo;

type Ponto = { x: number; y: number; r: number; destaque: boolean; s: number; ox: number; oy: number };

/** Raio, em px, em que os pontos sentem o mouse. */
const RAIO = 95;
/** No toque, os pontos saltam e voltam ao lugar depois deste tempo. */
const TOQUE_MS = 500;

export class Reticula {
  passo: number;
  /** Força da reação, de 0 a 1. Sobe até `alvo` aos poucos. */
  private forca = 0;
  private alvo = 0;
  private mx = -999;
  private my = -999;
  private soltarEm = 0;
  private pts: Ponto[] | null = null;

  constructor(
    private readonly cv: HTMLCanvasElement,
    private readonly forma: Forma,
    private readonly cores: Pick<Cores, 'cor' | 'destaque'>,
    private readonly area: Area,
    passo: number,
  ) {
    this.passo = passo;
  }

  /** Está reagindo ao mouse ou voltando ao lugar: pede quadro a quadro. */
  get agitada(): boolean {
    return this.alvo > 0 || this.forca > 0.02;
  }

  /** Lê o desenho em tons de cinza e guarda um ponto por célula. */
  montar() {
    const w = this.cv.clientWidth;
    const h = this.cv.clientHeight;
    this.pts = null;
    if (!w || !h) return;
    const p = this.passo;
    const R = this.area(w, h);
    const nx = Math.max(8, Math.round(R.w / p));
    const ny = Math.max(8, Math.round(R.h / p));
    const k = 3;
    const o = document.createElement('canvas');
    o.width = nx * k;
    o.height = ny * k;
    const g = o.getContext('2d', { willReadFrequently: true });
    if (!g) return;
    g.scale((nx * k) / 100, (ny * k) / 100);
    this.forma(g);
    const q = g.getImageData(0, 0, nx * k, ny * k).data;
    const pts: Ponto[] = [];
    for (let j = 0; j < ny; j++)
      for (let i = 0; i < nx; i++) {
        let v = 0;
        let e = 0;
        for (let b = 0; b < k; b++)
          for (let a = 0; a < k; a++) {
            const c = ((j * k + b) * nx * k + i * k + a) * 4;
            v += q[c] * (q[c + 3] / 255);
            // Vermelho puro no desenho: recebe a cor de destaque.
            if (q[c] > q[c + 1] + 90) e++;
          }
        v /= k * k * 255;
        if (v > 0.05)
          pts.push({
            x: R.x + ((i + 0.5) * R.w) / nx,
            y: R.y + ((j + 0.5) * R.h) / ny,
            r: Math.sqrt(v) * p * 0.56,
            destaque: e > (k * k) / 2,
            s: sorte(i, j),
            ox: 0,
            oy: 0,
          });
      }
    this.pts = pts;
  }

  /** Desenha um quadro. `t` em segundos faz os pontos respirarem. */
  pintar(t: number, agora = 0) {
    const x = preparar(this.cv);
    if (!x) return;
    if (!this.pts) this.montar();
    if (!this.pts) return;
    if (this.soltarEm && agora > this.soltarEm) {
      this.soltarEm = 0;
      this.alvo = 0;
    }
    this.forca += (this.alvo - this.forca) * 0.14;
    const { mx, my, forca: f } = this;
    const listas: [number[], number[]] = [[], []];
    for (const p of this.pts) {
      const px = p.x;
      const py = p.y;
      let r = p.r * (1 + 0.1 * Math.sin(t * 1.3 + p.x * 0.03 + p.y * 0.045));
      let ax = 0;
      let ay = 0;
      if (f > 0.01) {
        const dx = px - mx;
        const dy = py - my;
        const q = Math.hypot(dx, dy);
        if (q < RAIO) {
          const k = (1 - q / RAIO) * f;
          r *= 1 + k * 0.55;
          // Alguns pontos saltam longe; os outros só se afastam um pouco.
          const pulo = p.s > 0.82 ? 46 : 9;
          ax = (dx / (q || 1)) * k * pulo;
          ay = (dy / (q || 1)) * k * pulo - (p.s > 0.82 ? k * 22 : 0);
        }
      }
      p.ox += (ax - p.ox) * 0.16;
      p.oy += (ay - p.oy) * 0.16;
      listas[p.destaque ? 1 : 0].push(px + p.ox, py + p.oy, r);
    }
    listas.forEach((l, i) => {
      x.fillStyle = i ? this.cores.destaque : this.cores.cor;
      x.beginPath();
      for (let n = 0; n < l.length; n += 3) {
        x.moveTo(l[n] + l[n + 2], l[n + 1]);
        x.arc(l[n], l[n + 1], l[n + 2], 0, 6.283);
      }
      x.fill();
    });
  }

  /** Volta tudo ao lugar, sem reação. */
  repousar() {
    this.alvo = 0;
    this.forca = 0;
    this.soltarEm = 0;
    for (const p of this.pts ?? []) p.ox = p.oy = 0;
  }

  /**
   * Ouve o ponteiro no elemento. Com mouse, os pontos seguem o cursor;
   * no toque, só saltam onde o dedo tocou. Devolve a função que desliga tudo.
   */
  ouvir(el: HTMLElement, aoMexer: () => void): () => void {
    const posicao = (e: PointerEvent) => {
      const b = this.cv.getBoundingClientRect();
      this.mx = e.clientX - b.left;
      this.my = e.clientY - b.top;
    };
    const mexe = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      posicao(e);
      this.alvo = 1;
      aoMexer();
    };
    const toca = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') return;
      posicao(e);
      this.alvo = 1;
      this.soltarEm = performance.now() + TOQUE_MS;
      aoMexer();
    };
    const sai = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') this.alvo = 0;
    };
    el.addEventListener('pointermove', mexe);
    el.addEventListener('pointerdown', toca);
    el.addEventListener('pointerleave', sai);
    return () => {
      el.removeEventListener('pointermove', mexe);
      el.removeEventListener('pointerdown', toca);
      el.removeEventListener('pointerleave', sai);
    };
  }
}
