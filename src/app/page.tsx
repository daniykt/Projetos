import { Andamento } from '@/componentes/Andamento';
import { Fim } from '@/componentes/Fim';
import { GitHub } from '@/componentes/GitHub';
import { Projetos } from '@/componentes/Projetos';
import { Topo } from '@/componentes/Topo';

export default function Home() {
  return (
    <>
      <Topo />
      <main>
        <Projetos />
        <Andamento />
        <GitHub />
        <Fim />
      </main>
    </>
  );
}
