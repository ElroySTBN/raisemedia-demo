import CaseStudyCard from "@/components/animata/card/case-study-card";
import { TRAVAUX } from "@/content";

/**
 * Les travaux, sur `CaseStudyCard` d'animata : la carte s'ouvre comme un livre
 * au survol et laisse sortir l'onglet.
 *
 * Les cartes du composant ont une taille fixe (208 px sur 240). Plutôt que de
 * la forcer, on les laisse à leur taille et on centre la grille : l'effet
 * d'ouverture repose sur cette largeur, et l'étirer le casse.
 *
 * Aucun client n'est nommé : les autorisations de citer les références ne sont
 * pas acquises. Chaque carte porte le secteur et la nature de la mission.
 */
export default function Travaux() {
  return (
    <section id="travaux" className="mx-auto max-w-[1180px] scroll-mt-20 px-5 py-20 md:px-8 md:py-28">
      <div className="mb-10 max-w-[620px] md:mb-14">
        <span className="text-[13px] font-medium uppercase tracking-[0.14em] text-accent">
          Travaux
        </span>
        <h2 className="mt-3 text-[clamp(1.9rem,5vw,2.9rem)] font-semibold leading-[1.06] tracking-[-0.04em]">
          Ce que nous avons construit.
        </h2>
        <p className="mt-4 text-[15px] leading-relaxed text-foreground/60 md:text-[17px]">
          Les missions sont décrites par secteur et par nature. Les noms des entreprises
          ne sont pas affichés tant que leur accord n'est pas écrit.
        </p>
      </div>

      <div className="grid justify-items-center gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {TRAVAUX.map((t) => (
          <CaseStudyCard
            key={t.titre}
            type="content"
            title={t.titre}
            category={t.categorie}
            image={t.image}
            link="#contact"
          />
        ))}
      </div>
    </section>
  );
}
