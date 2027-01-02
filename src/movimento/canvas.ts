// Ferramentas comuns aos desenhos em canvas.

/** Densidade máxima do canvas: acima disso, o custo cresce e a diferença não aparece. */
const DENSIDADE_MAXIMA = 1.75;

/** Número entre 0 e 1, sempre o mesmo para o mesmo par. */
export const sorte = (a: number, b: number): number => {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

export const limita = (v: number, a = 0, b = 1): number => Math.min(b, Math.max(a, v));

/** Saída suave: começa rápido e pousa devagar. */
export const solta = (k: number): number => 1 - Math.pow(1 - k, 4);

/**
 * Ajusta o tamanho do canvas ao da caixa na tela, limpa e devolve o contexto
 * já na escala de pixels CSS.
 */
export function preparar(cv: HTMLCanvasElement): CanvasRenderingContext2D | null {
  const d = Math.min(devicePixelRatio || 1, DENSIDADE_MAXIMA);
  const w = cv.clientWidth;
  const h = cv.clientHeight;
  if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) {
    cv.width = Math.round(w * d);
    cv.height = Math.round(h * d);
  }
  const x = cv.getContext('2d');
  if (!x) return null;
  x.setTransform(d, 0, 0, d, 0, 0);
  x.clearRect(0, 0, w, h);
  return x;
}
