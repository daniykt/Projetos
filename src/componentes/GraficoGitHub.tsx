'use client';

import { type ReactNode, useEffect, useRef } from 'react';
import { limites, textoDia } from '@/dados/github';
import { limita, preparar } from '@/movimento/canvas';
import { acordar, aoMudarMovimento, movimentoReduzido, registrar } from '@/movimento/relogio';

/** Medidas da grade, iguais às classes em GitHub.tsx: linha dos meses e espaço entre células. */
const LINHA_MES = 20;
const VAO = 4;
/** Quanto a borda com mais conteúdo leva para sumir. */
const BORDA = 44;
/** Folga mínima entre o dia escolhido pelo teclado e a borda da rolagem. */
const FOLGA = 50;

type Props = {
  rotulo: string;
  /** Texto fixo da legenda, à esquerda. À direita entra o dia escolhido. */
  legenda: ReactNode;
  /** A grade de dias, feita no servidor. Cada dia tem data-i; os de fora do ano, data-fora. */
  children: ReactNode;
};

/**
 * Rolagem, reação ao mouse, toque e teclado do gráfico do GitHub.
 * Os dias crescem perto do mouse; a data e o número aparecem embaixo.
 * Setas para os lados andam uma semana; para cima e para baixo, um dia; Home e End vão às pontas.
 */
export function GraficoGitHub({ rotulo, legenda, children }: Props) {
  const rolaRef = useRef<HTMLDivElement>(null);
  const diaRef = useRef<HTMLSpanElement>(null);
  const telaRef = useRef<HTMLCanvasElement>(null);
  const { ini, fim } = limites();

  useEffect(() => {
    const rola = rolaRef.current;
    const tela = telaRef.current;
    const grade = tela?.previousElementSibling;
    const legendaDia = diaRef.current;
    if (!rola || !tela || !(grade instanceof HTMLElement) || !legendaDia) return;
    const dias = [...grade.querySelectorAll<HTMLElement>('[data-i]')];
    const colunas = Math.ceil(dias.length / 7);
    const escrever = (t: string) => {
      legendaDia.textContent = t;
    };
    const indice = (alvo: EventTarget | null) => {
      if (!(alvo instanceof HTMLElement) || alvo.dataset.i == null || alvo.dataset.fora != null) return null;
      return Number(alvo.dataset.i);
    };
    const mostrar = (alvo: EventTarget | null) => {
      const i = indice(alvo);
      if (i != null) escrever(textoDia(i));
    };

    /* ---------- Mouse e toque: os dias crescem ---------- */
    // Os pontos do DOM ficam parados. O crescimento é desenhado no canvas por cima da grade:
    // mudar o estilo de dezenas de pontos a cada movimento do mouse custava caro demais.
    const escala = new Float32Array(dias.length).fill(1);
    const alvo = new Float32Array(dias.length).fill(1);
    const ativos = new Set<number>();
    const cores: (string | undefined)[] = [];
    // Centro e raio de cada dia no canvas. Medidos uma vez e de novo quando a grade muda de tamanho.
    let lugares: { x: number; y: number; r: number }[] | null = null;
    const medir = () => {
      const base = tela.getBoundingClientRect();
      lugares = dias.map((d) => {
        const b = d.getBoundingClientRect();
        return { x: b.left + b.width / 2 - base.left, y: b.top + b.height / 2 - base.top, r: b.width / 2 };
      });
    };
    const mirar = (i: number, s: number) => {
      alvo[i] = s;
      ativos.add(i);
    };
    const soltarTodos = () => {
      for (const i of ativos) alvo[i] = 1;
      acordar();
    };
    const desfazer = () => {
      escala.fill(1);
      alvo.fill(1);
      ativos.clear();
      preparar(tela);
    };
    const mexe = (e: PointerEvent) => {
      mostrar(e.target);
      if (movimentoReduzido()) return;
      const g = grade.getBoundingClientRect();
      const c = (e.clientX - g.left) / ((g.width + VAO) / colunas) - 0.5;
      const l = (e.clientY - g.top - LINHA_MES - VAO) / ((g.height - LINHA_MES) / 7) - 0.5;
      for (const i of ativos) alvo[i] = 1;
      const de = Math.max(0, (Math.floor(c) - 3) * 7);
      const ate = Math.min(dias.length, (Math.ceil(c) + 4) * 7);
      for (let i = de; i < ate; i++) {
        const q = Math.hypot(Math.floor(i / 7) - c, (i % 7) - l);
        if (q < 3 && dias[i].dataset.fora == null) mirar(i, 1.55 - q * 0.19);
      }
      acordar();
    };
    // No toque, o clique chega depois do pointerleave: a data fica na tela.
    const clica = (e: MouseEvent) => {
      mostrar(e.target);
      const i = indice(e.target);
      if (movimentoReduzido() || i == null) return;
      for (const j of ativos) alvo[j] = 1;
      mirar(i, 1.5);
      acordar();
    };
    const sai = () => {
      soltarTodos();
      escrever('');
    };
    const desregistrar = registrar((_agora, dt) => {
      if (!ativos.size) return false;
      if (!lugares) medir();
      const x = preparar(tela);
      if (!x || !lugares) return false;
      // Chega a 97% do alvo em cerca de 0,25 s, como a transição do protótipo.
      const k = 1 - Math.exp(-dt / 0.07);
      for (const i of ativos) {
        escala[i] += (alvo[i] - escala[i]) * k;
        if (Math.abs(alvo[i] - escala[i]) < 0.003) escala[i] = alvo[i];
        if (escala[i] === 1 && alvo[i] === 1) {
          ativos.delete(i);
          continue;
        }
        const p = lugares[i];
        x.fillStyle = cores[i] ??= getComputedStyle(dias[i]).backgroundColor;
        x.beginPath();
        x.arc(p.x, p.y, p.r * escala[i], 0, 6.283);
        x.fill();
      }
      return ativos.size > 0;
    });
    const tamanhoGrade = new ResizeObserver(() => {
      lugares = null;
    });
    tamanhoGrade.observe(grade);
    grade.addEventListener('pointermove', mexe);
    grade.addEventListener('click', clica);
    grade.addEventListener('pointerleave', sai);

    /* ---------- Bordas que somem aos poucos ---------- */
    // A rolagem usa direction: rtl para abrir em dezembro. Por isso scrollLeft vale 0 no fim
    // (direita) e fica negativo em direção a janeiro, até -(scrollWidth - clientWidth).
    // Escondido à direita: -scrollLeft. Escondido à esquerda: o resto.
    const bordas = () => {
      const direita = Math.max(0, -rola.scrollLeft);
      const esquerda = Math.max(0, rola.scrollWidth - rola.clientWidth - direita);
      rola.style.setProperty('--e', `${Math.min(BORDA, esquerda)}px`);
      rola.style.setProperty('--d', `${Math.min(BORDA, direita)}px`);
    };
    rola.addEventListener('scroll', bordas, { passive: true });
    const tamanho = new ResizeObserver(bordas);
    tamanho.observe(rola);

    /* ---------- Teclado ---------- */
    let atual = fim;
    let marcado: HTMLElement | null = null;
    const soltar = () => {
      marcado?.removeAttribute('data-atual');
      marcado = null;
    };
    const ir = (i: number) => {
      atual = limita(i, ini, fim);
      rola.setAttribute('aria-valuenow', String(atual - ini + 1));
      rola.setAttribute('aria-valuetext', textoDia(atual));
      soltar();
      marcado = dias[atual];
      marcado.setAttribute('data-atual', '');
      escrever(textoDia(atual));
      // Deltas relativos: valem com rtl, em que scrollLeft é negativo.
      const a = marcado.getBoundingClientRect();
      const b = rola.getBoundingClientRect();
      if (a.left < b.left + FOLGA) rola.scrollLeft -= b.left + FOLGA - a.left;
      else if (a.right > b.right - FOLGA) rola.scrollLeft += a.right - b.right + FOLGA;
    };
    const foca = () => {
      if (rola.matches(':focus-visible')) ir(atual);
    };
    const desfoca = () => {
      soltar();
      escrever('');
    };
    const tecla = (e: KeyboardEvent) => {
      const destinos: Record<string, number> = {
        ArrowLeft: atual - 7,
        ArrowRight: atual + 7,
        ArrowUp: atual - 1,
        ArrowDown: atual + 1,
        Home: ini,
        End: fim,
      };
      const n = destinos[e.key];
      if (n == null || e.ctrlKey || e.metaKey || e.altKey) return;
      e.preventDefault();
      ir(n);
    };
    rola.addEventListener('focus', foca);
    rola.addEventListener('blur', desfoca);
    rola.addEventListener('keydown', tecla);

    const desligarPreferencia = aoMudarMovimento((reduzido) => {
      if (reduzido) desfazer();
    });

    return () => {
      grade.removeEventListener('pointermove', mexe);
      grade.removeEventListener('click', clica);
      grade.removeEventListener('pointerleave', sai);
      rola.removeEventListener('scroll', bordas);
      tamanho.disconnect();
      rola.removeEventListener('focus', foca);
      rola.removeEventListener('blur', desfoca);
      rola.removeEventListener('keydown', tecla);
      tamanhoGrade.disconnect();
      desregistrar();
      desligarPreferencia();
      desfazer();
      soltar();
    };
  }, [ini, fim]);

  return (
    <>
      <div
        ref={rolaRef}
        role="slider"
        tabIndex={0}
        aria-orientation="horizontal"
        aria-label={rotulo}
        aria-valuemin={1}
        aria-valuemax={fim - ini + 1}
        aria-valuenow={fim - ini + 1}
        aria-valuetext={textoDia(fim)}
        // Sem foco de teclado, a borda com mais conteúdo some aos poucos (--e à esquerda, --d à direita).
        className="-m-[6px] overflow-x-auto p-[6px_6px_8px] [direction:rtl] [scrollbar-width:thin] [--d:0px] [--e:0px] [mask-image:linear-gradient(90deg,transparent,#000_var(--e),#000_calc(100%_-_var(--d)),transparent)] focus-visible:[mask-image:none]"
      >
        <div className="relative min-w-max">
          {children}
          {/* Dias crescidos perto do mouse. Passa 6 px da grade, o espaço da folga da rolagem. */}
          <canvas ref={telaRef} aria-hidden="true" className="pointer-events-none absolute -top-[6px] -left-[6px] size-[calc(100%+12px)]" />
        </div>
      </div>
      <p className="mt-4 flex min-h-[27px] justify-between gap-4 text-apoio max-[641px]:min-h-[54px] max-[641px]:flex-col max-[641px]:gap-0">
        {legenda}
        <span ref={diaRef} />
      </p>
    </>
  );
}
