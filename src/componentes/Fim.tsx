import { Contato } from './Contato';

/**
 * Frase final, convite e contato. Até 860 px, uma linha separa o fim do resto,
 * com respiro antes e depois dela. Acima disso, só o espaço faz a separação.
 */
export function Fim() {
  return (
    <section className="mx-auto mt-[clamp(72px,12vh,120px)] max-w-home px-margem pt-[clamp(40px,8vh,80px)] pb-[90px] before:mb-[clamp(40px,8vh,80px)] before:block before:border-t before:border-linha before:content-[''] min-[861px]:mt-[clamp(120px,19vh,190px)] min-[861px]:pt-0 min-[861px]:before:hidden">
      <h2 className="mb-[22px] max-w-[16em] text-[clamp(26px,3.4vw,40px)]">
        Crie algo hoje. O que você faz também faz você.
      </h2>
      <p>Quer fazer um projeto comigo ou falar de uma vaga? Me chama.</p>
      <Contato rotulo="Contato no fim" semGitHub />
    </section>
  );
}
