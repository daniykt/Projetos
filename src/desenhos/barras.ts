// Barras: o desenho inteiro aparece apagado, e acende até o estágio atual.
// A cor e o destaque vêm de apps.ts; os tons fixos daqui são sombra e contorno do próprio desenho.
import type { App, Cores } from '@/dados/apps';

export type Arte = (x: CanvasRenderingContext2D, w: number, h: number, cores: Cores) => void;

/** Um desenho por app: se faltar um, o TypeScript acusa. */
export const ARTE: Record<App['id'], Arte> = {
  // Quadradinhos de tarefa feita, nas cores das escolhas do Devir.
  devir(x, w, h, a) {
    const n = Math.round(w / 22);
    const s = w / n;
    const l = Math.max(1, Math.floor(h / s));
    const oy = (h - l * s) / 2;
    const C = ['#8aa9c9', '#a1bb95', a.destaque, '#b3a898'];
    for (let i = 0; i < n; i++)
      for (let j = 0; j < l; j++) {
        x.fillStyle = C[(i * 5 + j * 3 + ((i * j) % 4)) % 4];
        x.beginPath();
        x.roundRect(i * s + 2.5, oy + j * s + 2.5, s - 5, s - 5, 4);
        x.fill();
        x.strokeStyle = a.escuro;
        x.lineWidth = 2;
        x.beginPath();
        x.moveTo(i * s + s * 0.33, oy + j * s + s * 0.52);
        x.lineTo(i * s + s * 0.45, oy + j * s + s * 0.64);
        x.lineTo(i * s + s * 0.68, oy + j * s + s * 0.38);
        x.stroke();
      }
  },

  // Moedas em pé, uma atrás da outra.
  lastro(x, w, h, a) {
    for (let i = 0; i * 13 < w + 20; i++) {
      const cx = 10 + i * 13;
      x.fillStyle = '#a87412';
      x.beginPath();
      x.ellipse(cx + 4, h / 2, h * 0.17, h * 0.4, 0, 0, 7);
      x.fill();
      x.fillStyle = a.cor;
      x.beginPath();
      x.ellipse(cx, h / 2, h * 0.17, h * 0.4, 0, 0, 7);
      x.fill();
      x.strokeStyle = a.medio;
      x.lineWidth = 1.5;
      x.beginPath();
      x.ellipse(cx, h / 2, h * 0.1, h * 0.27, 0, 0, 7);
      x.stroke();
    }
  },

  // Um ramo que cresce, com folhas cada vez maiores.
  seiva(x, w, h, a) {
    const Y = (i: number) => h * 0.55 + Math.sin(i * 0.028) * h * 0.1;
    x.strokeStyle = '#4f9c62';
    x.lineWidth = 3;
    x.beginPath();
    for (let i = 0; i <= w; i += 6) {
      if (i) x.lineTo(i, Y(i));
      else x.moveTo(i, Y(i));
    }
    x.stroke();
    for (let i = 12, k = 0; i < w; i += 19, k++) {
      const c = h * (0.26 + 0.18 * Math.min(1, (i / w) * 1.4));
      const s = k % 2 ? 1 : -1;
      x.save();
      x.translate(i, Y(i));
      x.rotate(s > 0 ? 2.3 : 0.85);
      x.fillStyle = k % 5 === 4 ? a.destaque : a.cor;
      x.beginPath();
      x.moveTo(0, 0);
      x.bezierCurveTo(-c * 0.55, -c * 0.3, -c * 0.36, -c * 0.9, 0, -c * 1.08);
      x.bezierCurveTo(c * 0.36, -c * 0.9, c * 0.55, -c * 0.3, 0, 0);
      x.fill();
      x.strokeStyle = '#1f5733';
      x.lineWidth = 1;
      x.beginPath();
      x.moveTo(0, 0);
      x.lineTo(0, -c * 0.8);
      x.stroke();
      x.restore();
    }
  },

  // Uma tira de película, quadro a quadro.
  sepia(x, w, h, a) {
    x.fillStyle = a.medio;
    x.fillRect(0, 2, w, h - 4);
    x.fillStyle = '#141311';
    for (let i = 6; i < w; i += 13)
      for (const y of [6, h - 13]) {
        x.beginPath();
        x.roundRect(i, y, 7, 7, 2);
        x.fill();
      }
    for (let i = 5, k = 0; i < w; i += 62, k++) {
      const y = 18;
      const q = h - 36;
      x.save();
      x.beginPath();
      x.roundRect(i, y, 56, q, 2);
      x.clip();
      x.fillStyle = a.cor;
      x.fillRect(i, y, 56, q);
      x.fillStyle = a.destaque;
      x.beginPath();
      x.arc(i + 14 + ((k * 9) % 32), y + q * 0.42, q * 0.24, 0, 7);
      x.fill();
      x.fillStyle = '#6b371d';
      x.beginPath();
      x.moveTo(i, y + q);
      x.quadraticCurveTo(i + 18 + ((k * 7) % 20), y + q * 0.25, i + 56, y + q * 0.92);
      x.lineTo(i + 56, y + q);
      x.fill();
      x.restore();
    }
  },

  // Linhas de texto com trechos marcados.
  entrelinha(x, w, h, a) {
    const l = 4;
    const s = h / l;
    for (let j = 0; j < l; j++) {
      let i = 0;
      let k = j * 13;
      while (i < w) {
        const p = 16 + ((k * 37) % 34);
        const marcado = k % 6 === 2;
        if (marcado) {
          x.fillStyle = a.destaque;
          x.fillRect(i - 3, j * s + 1, p + 6, s - 2);
          x.fillStyle = '#2b2a12';
        } else x.fillStyle = a.cor;
        const m = marcado ? 0.2 : 0.4;
        x.fillRect(i, j * s + s * (0.5 - m / 2), p, s * m);
        i += p + 7;
        k++;
      }
    }
  },
};
