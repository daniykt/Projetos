import { APPS } from '@/dados/apps';
import { Card } from './Card';
import { Secao } from './Secao';

export function Projetos() {
  return (
    <Secao titulo="Projetos" className="mt-[clamp(72px,12vh,120px)]">
      <ul className="grid grid-cols-1 gap-[14px] min-[561px]:grid-cols-2 min-[561px]:gap-[18px] min-[861px]:grid-cols-3">
        {APPS.map((app) => (
          <Card key={app.id} app={app} />
        ))}
      </ul>
    </Secao>
  );
}
