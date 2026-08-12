import FaqSection from "@/components/animata/accordion/faq";
import { FAQ } from "@/content";

/**
 * La FAQ, sur l'accordéon d'animata (Radix dessous, donc clavier et lecteurs
 * d'écran corrects par construction).
 *
 * Le composant arrivait avec une largeur minimale de 700 px et une bulle de
 * réponse bornée à 320 px : il sortait de l'écran sur téléphone et coupait les
 * réponses longues. Les deux contraintes ont été levées dans le composant.
 */
export default function Faq() {
  return (
    <section className="mx-auto max-w-[1180px] px-5 py-20 md:px-8 md:py-28">
      <div className="mb-10 max-w-[620px] md:mb-14">
        <span className="text-[13px] font-medium uppercase tracking-[0.14em] text-accent">
          Questions
        </span>
        <h2 className="mt-3 text-[clamp(1.9rem,5vw,2.9rem)] font-semibold leading-[1.06] tracking-[-0.04em]">
          Ce qu'on nous demande avant de signer.
        </h2>
      </div>

      <FaqSection data={FAQ} />
    </section>
  );
}
