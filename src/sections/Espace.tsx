import Bento from "@/components/animata/bento-grid-eight";

/**
 * L'espace client, présenté par la mosaïque d'animata.
 *
 * La grille du composant est en une colonne sous 640 px : les huit tuiles se
 * mettent d'elles-mêmes les unes sous les autres, sans réglage particulier.
 */
export default function Espace() {
  return (
    <section className="mx-auto max-w-[1180px] px-5 py-20 md:px-8 md:py-28">
      <div className="mb-10 max-w-[620px] md:mb-14">
        <span className="text-[13px] font-medium uppercase tracking-[0.14em] text-accent">
          Votre espace
        </span>
        <h2 className="mt-3 text-[clamp(1.9rem,5vw,2.9rem)] font-semibold leading-[1.06] tracking-[-0.04em]">
          Ce que vous voyez, vous, tous les jours.
        </h2>
        <p className="mt-4 text-[15px] leading-relaxed text-foreground/60 md:text-[17px]">
          Pas de tableau de bord à déchiffrer. Ce qui a bougé, ce qui attend une décision,
          ce qui a été publié.
        </p>
      </div>

      <Bento />
    </section>
  );
}
