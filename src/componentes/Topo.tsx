import { Contato } from './Contato';

export function Topo() {
  return (
    <header className="pt-[clamp(64px,15vh,150px)]">
      <div className="mx-auto max-w-home px-margem">
        <h1 className="max-w-[13em] text-[clamp(30px,4.3vw,52px)]">
          Sou o Dan. Faço os apps que eu queria usar.
        </h1>
        <Contato rotulo="Contato" />
      </div>
    </header>
  );
}
