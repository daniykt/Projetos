import type { CSSProperties } from 'react';
import { APPS, ESTAGIOS } from '@/dados/apps';
import { DesenhoBarra } from './DesenhoBarra';
import { Secao } from './Secao';

/**
 * Nome, estágio, barra e escala de cada app. A altura da barra vem daqui,
 * para o desenho entrar sem mexer na página.
 * Acima de 860 px: cinco linhas alinhadas, nome e estágio numa coluna de 172 px
 * e uma escala só, no topo, com linhas finas que descem por todas.
 */
export function Andamento() {
  return (
    <Secao titulo="Em que pé está cada um" className="mt-[clamp(72px,12vh,120px)] min-[861px]:mt-[clamp(56px,8vh,80px)]">
      <ul className="relative isolate grid grid-cols-1 gap-6 [--n:172px] min-[641px]:grid-cols-2 min-[641px]:gap-x-[28px] min-[641px]:gap-y-[38px] min-[861px]:grid-cols-1 min-[861px]:gap-[14px] min-[861px]:before:absolute min-[861px]:before:inset-[0_0_0_var(--n)] min-[861px]:before:-z-1 min-[861px]:before:bg-[linear-gradient(90deg,var(--color-linha)_1px,transparent_1px)] min-[861px]:before:bg-size-[25%_100%] min-[861px]:before:content-['']">
        {APPS.map((app) => {
          const devir = app.id === 'devir';
          return (
            <li
              key={app.id}
              style={{ '--c': app.cores.cor } as CSSProperties}
              data-rastro-cor={app.cores.cor}
              className={`min-[861px]:grid min-[861px]:grid-cols-[var(--n)_minmax(0,1fr)] min-[861px]:items-center ${
                devir ? 'col-span-full' : ''
              }`}
            >
              <div
                className={`mb-[6px] flex items-baseline justify-between gap-[14px] min-[641px]:mb-[10px] min-[861px]:mb-0 min-[861px]:block ${
                  devir ? 'min-[861px]:row-start-2' : ''
                }`}
              >
                <span className={`nome-app text-(--c) ${devir ? 'text-[44px]' : 'text-[32px]'}`}>{app.nome}</span>{' '}
                <span className="min-[861px]:mt-[3px] min-[861px]:block min-[861px]:text-[15px] min-[861px]:leading-[1.3]">
                  {app.estagio}
                </span>
              </div>
              <DesenhoBarra
                id={app.id}
                cores={app.cores}
                passo={ESTAGIOS.indexOf(app.estagio) + 1}
                className={
                  devir
                    ? 'h-[66px] min-[641px]:h-[88px] min-[861px]:row-start-2'
                    : 'h-[56px] min-[641px]:h-[66px] min-[861px]:h-[56px]'
                }
              />
              {devir && (
                <p
                  aria-hidden="true"
                  className="mt-[10px] flex text-[13px] text-apoio min-[641px]:grid min-[641px]:grid-cols-4 min-[641px]:text-[15px] min-[861px]:col-start-2 min-[861px]:row-start-1 min-[861px]:mt-0 min-[861px]:mb-[10px]"
                >
                  {ESTAGIOS.map((e) => (
                    <span
                      key={e}
                      className="min-w-0 flex-[1_1_0] border-l border-marca pl-[6px] max-[346px]:pl-1 max-[346px]:tracking-[-.02em] min-[641px]:pl-[10px] min-[861px]:border-0"
                    >
                      {e}
                    </span>
                  ))}
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </Secao>
  );
}
