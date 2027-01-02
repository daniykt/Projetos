import type { ReactNode } from 'react';

type Props = {
  titulo: string;
  /** Espaço acima da seção, que muda com a tela. */
  className?: string;
  children: ReactNode;
};

/** Seção da home com título discreto: 17 px, peso 400, cor de apoio. */
export function Secao({ titulo, className = '', children }: Props) {
  return (
    <section className={`mx-auto max-w-home px-margem ${className}`}>
      <h2 className="mb-[22px] text-[17px] font-normal tracking-normal text-apoio">{titulo}</h2>
      {children}
    </section>
  );
}
