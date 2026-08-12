import Marquee from "@/components/animata/container/marquee";
import BoldCopy from "@/components/animata/text/bold-copy";
import { NAV_TABS } from "@/content";

const ANCRES: Record<string, string> = {
  Pôles: "#poles",
  Méthode: "#methode",
  Travaux: "#travaux",
  Offres: "#offres",
  Contact: "#contact",
};

/**
 * Pied de page.
 *
 * La mention de maquette y est écrite noir sur blanc. Ce site est monté pour
 * éprouver le socle technique : personne ne doit le prendre pour le site de
 * l'agence, ni lire ses chiffres comme des résultats.
 */
export default function Footer() {
  return (
    <footer className="border-t border-border bg-foreground text-white">
      <div className="border-b border-white/10 py-8">
        <Marquee className="[--duration:22s] [--gap:3rem] py-0" applyMask repeat={4}>
          <BoldCopy
            text="RAISEMEDIA"
            size="sm"
            className="bg-transparent px-0"
            textClassName="text-white"
            backgroundTextClassName="text-white/15"
          />
        </Marquee>
      </div>

      <div className="mx-auto flex max-w-[1180px] flex-col gap-10 px-5 py-12 md:flex-row md:justify-between md:px-8">
        <div className="max-w-[34ch]">
          <p className="text-[15px] font-semibold tracking-[-0.02em]">raisemedia</p>
          <p className="mt-3 text-[14px] leading-relaxed text-white/55">
            Agence de communication augmentée par l'IA. Stratégie, création, présence
            digitale et contenus.
          </p>
        </div>

        <nav aria-label="Pied de page">
          <ul className="flex flex-col gap-3">
            {NAV_TABS.map((t) => (
              <li key={t}>
                <a
                  href={ANCRES[t]}
                  className="text-[14px] text-white/70 transition-colors hover:text-white"
                >
                  {t}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/10 px-5 py-6 md:px-8">
        <p className="mx-auto max-w-[1180px] text-[12px] leading-relaxed text-white/45">
          Maquette de démonstration technique. Les textes, chiffres, montants et visuels
          sont des exemples de mise en page : ils ne constituent ni des résultats mesurés,
          ni des références commerciales, ni une grille tarifaire. Aucune entreprise
          cliente n'est nommée. Interface montée à partir des bibliothèques libres{" "}
          <a
            href="https://github.com/codse/animata"
            className="underline underline-offset-2 hover:text-white"
            target="_blank"
            rel="noreferrer"
          >
            animata
          </a>{" "}
          et{" "}
          <a
            href="https://github.com/BelkacemYerfa/shadcn-extension"
            className="underline underline-offset-2 hover:text-white"
            target="_blank"
            rel="noreferrer"
          >
            shadcn-extension
          </a>
          . Photographies : Unsplash.
        </p>
      </div>
    </footer>
  );
}
