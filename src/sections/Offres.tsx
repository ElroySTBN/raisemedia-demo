import Pricing from "@/components/animata/section/pricing";
import { OFFRES } from "@/content";

/**
 * Les offres, sur le composant `Pricing` d'animata : bascule mensuel/annuel
 * animée, plan sélectionnable, prix qui défile d'une valeur à l'autre.
 *
 * Le composant arrivait en dollars avec ses libellés anglais ; il a été traduit
 * et passé à l'euro dans le fichier même, puisqu'ils y étaient écrits en dur.
 *
 * ⚠️ Les montants sont des exemples de mise en page, pas une grille tarifaire.
 */
export default function Offres() {
  return (
    <section
      id="offres"
      className="border-y border-border bg-muted/40 py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1180px] scroll-mt-20 px-5 md:px-8">
        <div className="mb-10 max-w-[620px] md:mb-14">
          <span className="text-[13px] font-medium uppercase tracking-[0.14em] text-accent">
            Offres
          </span>
          <h2 className="mt-3 text-[clamp(1.9rem,5vw,2.9rem)] font-semibold leading-[1.06] tracking-[-0.04em]">
            Trois façons de commencer.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-foreground/60 md:text-[17px]">
            Tout part d'un cadrage. Le reste s'engage seulement quand la direction est
            écrite et validée.
          </p>
        </div>

        <Pricing plans={OFFRES} width="md" outerRadius="rounded" padding="medium" />

        <p className="mx-auto mt-6 max-w-[500px] text-center text-[13px] leading-relaxed text-foreground/45">
          Montants donnés à titre d'exemple dans cette maquette. Chaque mission est
          chiffrée après le cadrage.
        </p>
      </div>
    </section>
  );
}
