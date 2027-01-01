// Página provisória, para testar a prévia e o vídeo. Sai quando a home entrar.
export default function Home() {
  return (
    <main className="mx-auto max-w-home px-margem pt-[clamp(64px,15vh,150px)] pb-[90px]">
      <h1 className="max-w-[13em] text-[clamp(30px,4.3vw,52px)]">
        Sou o Dan. Faço os apps que eu queria usar.
      </h1>
      <p className="mt-[18px] text-apoio">Site em construção.</p>
      <video
        className="mt-[clamp(40px,8vh,80px)] aspect-video w-full rounded-xl"
        controls
        muted
        playsInline
        preload="none"
        poster="/devir/teaser-capa.webp"
        width={1600}
        height={900}
        aria-label="Vídeo de 24 segundos, sem som, com o Devir em uso."
      >
        <source src="/devir/teaser-celular.mp4" type="video/mp4" media="(max-width: 720px)" />
        <source src="/devir/teaser.mp4" type="video/mp4" />
      </video>
    </main>
  );
}
