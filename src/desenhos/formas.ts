// Desenhos em tons de cinza numa área de 100 × 100. A retícula transforma o tom em tamanho de ponto.
// Vermelho puro marca o que recebe a cor de destaque do app.
import type { App } from '@/dados/apps';

export type Forma = (g: CanvasRenderingContext2D) => void;

const cinza = (v: number) => `rgb(${(v * 255) | 0},${(v * 255) | 0},${(v * 255) | 0})`;
const REALCE = 'rgb(255,0,0)';

function bloco(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, c: string) {
  g.fillStyle = c;
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  g.fill();
}

/** Um desenho por app: se faltar um, o TypeScript acusa. */
export const FORMA: Record<App['id'], Forma> = {
  // Sete colunas da semana, com o dia de hoje aceso. Usado no pôster.
  devir(g) {
    const T = [[1, 1, 1], [1, 1], [1, 1, 1, 1], [1, 1, 1], [1, 1, 1], [1], [1]];
    T.forEach((n, i) => {
      const x = 1 + i * 14.2;
      const hoje = i === 2;
      bloco(g, x, 4, 12.6, 92, 2, cinza(hoje ? 0.62 : 0.24));
      bloco(g, x + 2, 8, 5, 7, 1, hoje ? REALCE : cinza(0.8));
      n.forEach((_, j) =>
        bloco(g, x + 2, 22 + j * 13, 8.6 - ((i * j) % 3), 5.5, 1.4, hoje && j === 1 ? REALCE : cinza(hoje ? 1 : 0.72)),
      );
    });
  },

  // Pilhas de moedas.
  lastro(g) {
    ([[17, 5], [49, 10], [81, 7]] as const).forEach(([x, n], k) => {
      for (let i = 0; i < n; i++) {
        const y = 92 - i * 7.4;
        const dx = Math.sin(i * 2.3 + k) * 1.1;
        const l = g.createLinearGradient(x - 15, 0, x + 15, 0);
        l.addColorStop(0, cinza(0.35));
        l.addColorStop(0.28, cinza(0.95));
        l.addColorStop(1, cinza(0.16));
        g.fillStyle = l;
        g.beginPath();
        g.ellipse(x + dx, y, 15, 4.6, 0, 0, Math.PI);
        g.lineTo(x + dx - 15, y - 5.4);
        g.ellipse(x + dx, y - 5.4, 15, 4.6, 0, Math.PI, 0, true);
        g.fill();
        g.fillStyle = i === n - 1 ? cinza(0.9) : cinza(0.03);
        g.beginPath();
        g.ellipse(x + dx, y - 5.8, 15, 4.6, 0, 0, 7);
        g.fill();
        if (i === n - 1) {
          g.fillStyle = REALCE;
          g.beginPath();
          g.ellipse(x + dx, y - 5.8, 8.5, 2.4, 0, 0, 7);
          g.fill();
        }
      }
    });
  },

  // O mesmo broto em três idades: hobby que vira projeto.
  seiva(g) {
    const folha = (x: number, y: number, a: number, c: number, v: number) => {
      g.save();
      g.translate(x, y);
      g.rotate(a);
      const l = g.createLinearGradient(-c * 0.3, 0, c * 0.3, 0);
      l.addColorStop(0, cinza(v));
      l.addColorStop(0.5, cinza(v * 0.8));
      l.addColorStop(0.52, cinza(v * 0.38));
      l.addColorStop(1, cinza(v * 0.5));
      g.fillStyle = l;
      g.beginPath();
      g.moveTo(0, 0);
      g.bezierCurveTo(-c * 0.5, -c * 0.3, -c * 0.34, -c * 0.85, 0, -c);
      g.bezierCurveTo(c * 0.34, -c * 0.85, c * 0.5, -c * 0.3, 0, 0);
      g.fill();
      g.restore();
    };
    const planta = (x: number, h: number, n: number) => {
      g.strokeStyle = cinza(0.85);
      g.lineWidth = 1 + h * 0.018;
      g.beginPath();
      g.moveTo(x, 97);
      g.quadraticCurveTo(x - h * 0.06, 97 - h * 0.5, x, 97 - h);
      g.stroke();
      for (let i = 0; i < n; i++) {
        const k = (i + 1) / (n + 0.3);
        const y = 97 - h * k;
        const c = (n > 1 ? 26 : 15) * (1.15 - k * 0.45);
        folha(x - h * 0.02, y, -1.05 + k * 0.3, c, 0.95);
        folha(x - h * 0.02, y - 2, 1.05 - k * 0.3, c, 0.8);
      }
      folha(x, 98 - h, 0, n > 1 ? 17 : 11, 1);
      if (n > 3) {
        g.fillStyle = REALCE;
        g.beginPath();
        g.arc(x, 97 - h - 15, 3.6, 0, 7);
        g.fill();
      }
    };
    planta(11, 20, 1);
    planta(37, 42, 2);
    planta(74, 76, 4);
    bloco(g, 0, 96.5, 100, 1.6, 0, cinza(0.4));
  },

  // Um quadro de película com uma paisagem.
  sepia(g) {
    bloco(g, 1, 5, 98, 90, 2, cinza(0.3));
    for (let i = 0; i < 8; i++) for (const y of [8.5, 85.5]) bloco(g, 4.5 + i * 12, y, 6.5, 6, 1.4, cinza(1));
    g.save();
    g.beginPath();
    g.rect(5, 20, 90, 60);
    g.clip();
    const l = g.createLinearGradient(0, 20, 0, 80);
    l.addColorStop(0, cinza(0.1));
    l.addColorStop(1, cinza(0.62));
    g.fillStyle = l;
    g.fillRect(5, 20, 90, 60);
    g.fillStyle = REALCE;
    g.beginPath();
    g.arc(63, 45, 13.5, 0, 7);
    g.fill();
    g.fillStyle = cinza(0.46);
    g.beginPath();
    g.moveTo(5, 66);
    g.quadraticCurveTo(28, 38, 52, 64);
    g.quadraticCurveTo(76, 48, 95, 62);
    g.lineTo(95, 80);
    g.lineTo(5, 80);
    g.fill();
    g.fillStyle = cinza(0.06);
    g.beginPath();
    g.moveTo(5, 76);
    g.quadraticCurveTo(40, 58, 95, 75);
    g.lineTo(95, 80);
    g.lineTo(5, 80);
    g.fill();
    g.restore();
  },

  // Linhas de texto, com um trecho marcado e selecionado.
  entrelinha(g) {
    ([[92, 0.55], [78, 0.55], [88, 0.55], [60, 1], [90, 0.55], [82, 0.55], [44, 0.55]] as const).forEach(([w, v], i) => {
      const y = 6 + i * 13.2;
      if (i === 3) {
        bloco(g, 12, y - 4.4, w + 7, 14.6, 0, REALCE);
        g.fillStyle = '#000';
        g.fillRect(17, y + 1.7, w - 5, 2.8);
        return;
      }
      let x = 2;
      let k = i * 7;
      while (x < w) {
        const p = Math.min(w - x, 7 + ((k * 37) % 11));
        g.fillStyle = cinza(v);
        g.fillRect(x, y, p, 5.4);
        x += p + 2.6;
        k++;
      }
    });
    for (const [x, y] of [[10, 39.6], [78, 39.6], [10, 54.4], [78, 54.4]]) bloco(g, x, y - 1, 4, 4, 0, cinza(1));
    g.fillStyle = cinza(1);
    g.beginPath();
    g.moveTo(82, 58);
    g.lineTo(82, 78);
    g.lineTo(87, 73.5);
    g.lineTo(90.5, 81);
    g.lineTo(94, 79.4);
    g.lineTo(90.6, 72);
    g.lineTo(97, 71.6);
    g.fill();
  },
};
