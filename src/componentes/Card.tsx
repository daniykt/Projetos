import Image from 'next/image';
import type { CSSProperties } from 'react';
import { type App, situacao } from '@/dados/apps';
import { TINTA } from '@/desenhos/cores';
import { DesenhoCard } from './DesenhoCard';

/**
 * Card de um app. Ainda não abre nem tem seta: isso vem com o pôster.
 * Nos apps no papel, o desenho em pontos fica entre o nome e o texto
 * no computador e, no celular (até 560 px), à direita do nome.
 */
export function Card({ app }: { app: App }) {
  const devir = app.id === 'devir';
  const cores = {
    '--a': app.cores.escuro,
    '--b': app.cores.medio,
    '--c': app.cores.cor,
  } as CSSProperties;

  return (
    <li
      style={cores}
      // Partículas: no papel do Devir, na cor da tinta; nos outros, na cor do app. Só faíscas, porque o card já reage.
      data-rastro="sem-malha"
      data-rastro-cor={devir ? TINTA : app.cores.cor}
      className={`relative isolate flex flex-col overflow-hidden rounded-[4px] p-[18px_20px] min-[561px]:min-h-[470px] min-[561px]:p-[22px_24px_24px] ${
        devir
          ? 'min-h-[530px] bg-papel text-tinta min-[561px]:col-span-2'
          : 'bg-[linear-gradient(var(--a),var(--b))] text-white'
      }`}
    >
      {!devir && <DesenhoCard id={app.id} cores={{ cor: app.cores.cor, destaque: app.cores.destaque }} />}
      {devir && (
        <Image
          src="/devir/devir-semana.webp"
          width={2048}
          height={1152}
          alt=""
          preload
          sizes="(max-width: 560px) 620px, 800px"
          // No celular, o print aproxima três dias da semana.
          className="absolute top-[92px] left-5 -z-1 h-[256px] w-[620px] max-w-none rounded-l-[10px] object-cover object-left-top min-[561px]:top-[108px] min-[561px]:left-[54%] min-[561px]:h-auto min-[561px]:w-[800px] min-[861px]:top-9 min-[861px]:left-[max(calc(50%+16px),346px)]"
        />
      )}
      <h3
        className={`nome-app flex items-center gap-3 text-[64px] ${
          devir
            ? 'text-tinta'
            : 'text-(--c) max-[561px]:h-[128px] max-[561px]:items-start max-[561px]:text-[48px] max-[346px]:text-[44px]'
        }`}
      >
        {devir && (
          <Image
            src="/devir/logo-escura.svg"
            width={246}
            height={220}
            alt=""
            unoptimized
            className="h-[54px] w-auto"
          />
        )}
        {app.nome}
      </h3>
      <p
        className={`mt-auto text-[18px] leading-[1.42] max-[561px]:text-[17px] ${
          devir ? 'min-[561px]:max-w-[14.5em]' : ''
        }`}
      >
        {app.texto}
      </p>
      <p
        className={`mt-[14px] text-[15px] max-[561px]:mt-[10px] ${
          devir ? 'min-[561px]:max-w-[20.5em] min-[561px]:whitespace-nowrap' : ''
        }`}
      >
        {situacao(app)}
      </p>
    </li>
  );
}
