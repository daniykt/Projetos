const LINKS = [
  { nome: 'daniykt7@gmail.com', href: 'mailto:daniykt7@gmail.com' },
  { nome: 'LinkedIn', href: 'https://linkedin.com/in/-dsilva' },
  { nome: 'GitHub', href: 'https://github.com/daniykt' },
  { nome: 'X', href: 'https://x.com/daniyktD' },
] as const;

type Props = {
  rotulo: string;
  /** O fim da página não repete o GitHub, que já tem seção própria. */
  semGitHub?: boolean;
};

export function Contato({ rotulo, semGitHub = false }: Props) {
  const links = semGitHub ? LINKS.filter((l) => l.nome !== 'GitHub') : LINKS;
  return (
    <nav aria-label={rotulo} className="mt-[18px] flex flex-wrap gap-x-6 max-[561px]:gap-x-[17px]">
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          // "X" é curto: no celular, a folga lateral garante o alvo de toque de 44 px.
          className={`inline-flex min-h-11 items-center ${
            l.nome === 'X' ? 'max-[561px]:-mx-[17px] max-[561px]:px-[17px]' : ''
          }`}
        >
          {l.nome}
        </a>
      ))}
    </nav>
  );
}
