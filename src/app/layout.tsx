import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import './globals.css';

const hanken = localFont({
  src: [
    { path: '../fontes/hanken-400.woff2', weight: '400' },
    { path: '../fontes/hanken-600.woff2', weight: '600' },
  ],
  variable: '--fonte-hanken',
});

const league = localFont({
  src: '../fontes/league.woff2',
  weight: '400',
  variable: '--fonte-league',
});

export const metadata: Metadata = {
  title: { default: 'Projetos', template: '%s · Projetos' },
  description: 'Os apps que o Dan está desenvolvendo.',
  // Fora do Google até o lançamento. Remover na v1.0.
  robots: { index: false },
};

export const viewport: Viewport = { themeColor: '#0b0b0b' };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${hanken.variable} ${league.variable}`}>
      <body>{children}</body>
    </html>
  );
}
