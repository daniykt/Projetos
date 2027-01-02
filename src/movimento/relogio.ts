// Relógio único da página: um só requestAnimationFrame para todos os desenhos.
// Cada peça registra uma tarefa. O relógio para quando nenhuma pede o próximo quadro
// e quando a aba fica escondida; volta com acordar() ou quando a aba reaparece.

/** Recebe o tempo do quadro (ms), o intervalo desde o anterior (s) e um contador. Devolve true para pedir outro quadro. */
export type Tarefa = (agora: number, dt: number, conta: number) => boolean;

const tarefas = new Set<Tarefa>();
let pedido = 0;
let anterior = 0;
let conta = 0;

function quadro(agora: number) {
  pedido = 0;
  if (document.hidden) return;
  const dt = anterior ? Math.min(0.05, (agora - anterior) / 1000) : 1 / 60;
  anterior = agora;
  conta++;
  let outro = false;
  for (const t of tarefas) if (t(agora, dt, conta)) outro = true;
  if (outro) pedido = requestAnimationFrame(quadro);
  else anterior = 0;
}

/** Pede um quadro, se o relógio estiver parado e houver o que desenhar. */
export function acordar() {
  if (pedido || document.hidden || !tarefas.size || reduzido) return;
  pedido = requestAnimationFrame(quadro);
}

function parar() {
  if (pedido) cancelAnimationFrame(pedido);
  pedido = 0;
  anterior = 0;
}

const aoMudarAba = () => (document.hidden ? parar() : acordar());

export function registrar(t: Tarefa): () => void {
  if (!tarefas.size) document.addEventListener('visibilitychange', aoMudarAba);
  tarefas.add(t);
  acordar();
  return () => {
    tarefas.delete(t);
    if (tarefas.size) return;
    document.removeEventListener('visibilitychange', aoMudarAba);
    parar();
  };
}

/* ---------- Movimento reduzido ---------- */
// Segue a preferência ao vivo: quem muda a opção com a página aberta vê a mudança na hora.

const CONSULTA = '(prefers-reduced-motion: reduce)';
const ouvintes = new Set<(reduzido: boolean) => void>();
let consulta: MediaQueryList | null = null;
let reduzido = false;

const aoMudarPreferencia = (e: MediaQueryListEvent) => {
  reduzido = e.matches;
  if (reduzido) parar();
  for (const f of ouvintes) f(reduzido);
  acordar();
};

/** Se a pessoa pediu menos movimento. Só vale no navegador. */
export function movimentoReduzido(): boolean {
  if (!consulta) {
    consulta = matchMedia(CONSULTA);
    reduzido = consulta.matches;
  }
  return reduzido;
}

/** Avisa quando a preferência muda. Devolve a função que desliga o aviso. */
export function aoMudarMovimento(f: (reduzido: boolean) => void): () => void {
  movimentoReduzido();
  if (!ouvintes.size) consulta?.addEventListener('change', aoMudarPreferencia);
  ouvintes.add(f);
  return () => {
    ouvintes.delete(f);
    if (!ouvintes.size) consulta?.removeEventListener('change', aoMudarPreferencia);
  };
}
