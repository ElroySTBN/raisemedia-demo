import FlippingCards from "@/components/animata/list/flipping-cards";
import { POLES } from "@/content";

/**
 * Les quatre pôles.
 *
 * Sur grand écran, `FlippingCards` d'animata : la carte pivote au survol et
 * livre le détail au dos. Le retournement du composant est déclenché par
 * `group-hover`, donc au doigt il ne se produit jamais et le dos reste
 * inatteignable. Sur téléphone on sert donc la même matière à plat, sans
 * animation ni geste à deviner. Deux rendus, un seul contenu.
 */
export default function Poles() {
  return (
    <section id="poles" className="mx-auto max-w-[1180px] scroll-mt-20 px-5 py-20 md:px-8 md:py-28">
      <div className="mb-10 max-w-[620px] md:mb-14">
        <span className="text-[13px] font-medium uppercase tracking-[0.14em] text-accent">
          Ce que nous faisons
        </span>
        <h2 className="mt-3 text-[clamp(1.9rem,5vw,2.9rem)] font-semibold leading-[1.06] tracking-[-0.04em]">
          Quatre pôles, un seul interlocuteur.
        </h2>
        <p className="mt-4 text-[15px] leading-relaxed text-foreground/60 md:text-[17px]">
          <span className="hidden sm:inline">Survolez une carte pour voir ce qu'elle recouvre.</span>
          <span className="sm:hidden">Le détail de chaque pôle est donné ci-dessous.</span>
        </p>
      </div>

      {/* Téléphone : à plat. */}
      <div className="flex flex-col gap-3 sm:hidden">
        {POLES.map((p) => (
          <article key={p.titre} className="rounded-2xl border border-border bg-white p-5">
            <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-foreground/35">
              {p.resume}
            </span>
            <h3 className="mt-2 text-[21px] font-semibold leading-[1.1] tracking-[-0.03em]">
              {p.titre}
            </h3>
            <p className="mt-3 text-[14px] leading-relaxed text-foreground/65">{p.detail}</p>
          </article>
        ))}
      </div>

      {/* Écran large : les cartes d'animata. */}
      <FlippingCards className="hidden gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-4">
        {POLES.map((p) => (
          <FlippingCards.Item key={p.titre} className="h-64 w-full">
            <FlippingCards.Item.Front className="flex flex-col justify-between rounded-2xl border border-border bg-white p-5">
              <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-foreground/35">
                {p.resume}
              </span>
              <span className="text-[22px] font-semibold leading-[1.1] tracking-[-0.03em]">
                {p.titre}
              </span>
            </FlippingCards.Item.Front>
            <FlippingCards.Item.Back className="flex flex-col justify-center rounded-2xl bg-foreground p-5 text-white">
              <span className="text-[14px] leading-relaxed text-white/85">{p.detail}</span>
            </FlippingCards.Item.Back>
          </FlippingCards.Item>
        ))}
      </FlippingCards>
    </section>
  );
}
