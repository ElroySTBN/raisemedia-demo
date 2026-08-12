import {
  Carousel,
  CarouselIndicator,
  CarouselMainContainer,
  CarouselNext,
  CarouselPrevious,
  SliderMainItem,
} from "@/components/extension/carousel";
import AvatarList from "@/components/animata/list/avatar-list";
import { AVATARS, CAS } from "@/content";

/**
 * Situations de mission, sur le carrousel de shadcn-extension (Embla).
 *
 * Ce ne sont pas des témoignages. Rien n'est mis entre guillemets et personne
 * n'est cité : un avis attribué à quelqu'un qui ne l'a pas écrit n'a pas sa
 * place en ligne. On décrit le contexte, le problème et la réponse apportée.
 *
 * Le carrousel se pilote au doigt (Embla gère le glissement), les vignettes
 * servent de pagination, et les flèches restent là pour le clavier et la souris.
 */
export default function Cas() {
  return (
    <section className="mx-auto max-w-[1180px] px-5 py-20 md:px-8 md:py-28">
      <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
        <div className="max-w-[620px]">
          <span className="text-[13px] font-medium uppercase tracking-[0.14em] text-accent">
            Situations
          </span>
          <h2 className="mt-3 text-[clamp(1.9rem,5vw,2.9rem)] font-semibold leading-[1.06] tracking-[-0.04em]">
            Les problèmes qu'on nous confie.
          </h2>
        </div>
        <div className="flex items-center gap-4">
          <AvatarList items={AVATARS} size="sm" className="shrink-0" />
          <span className="text-[13px] leading-snug text-foreground/50">
            Cinq métiers
            <br />
            dans la même équipe
          </span>
        </div>
      </div>

      {/* `min-w-0` est indispensable : le carrousel est posé dans une grille, et
          un enfant de grille garde par défaut `min-width: auto`, c'est-à-dire la
          largeur de son contenu. La piste des diapositives imposait donc 490 px
          dans un écran de 375 et la carte sortait de la page. */}
      <Carousel carouselOptions={{ loop: true, align: "start" }} className="w-full min-w-0">
        <div className="relative w-full min-w-0">
          {/* Pas de `gap` sur la piste : les diapositives font déjà 100 % de
              large, et l'écart s'ajoutait à leur largeur au lieu de s'y prendre.
              La carte débordait alors de l'écran sur téléphone. L'espacement
              passe par le retrait intérieur de chaque diapositive. */}
          <CarouselMainContainer>
            {CAS.map((c) => (
              <SliderMainItem key={c.contexte} className="basis-full p-0 pr-3 md:basis-1/2">
                <article className="flex h-full flex-col gap-4 rounded-2xl border border-border bg-white p-6 md:p-8">
                  <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-foreground/35">
                    {c.contexte}
                  </span>
                  <p className="text-[19px] font-semibold leading-[1.25] tracking-[-0.02em] md:text-[22px]">
                    {c.probleme}
                  </p>
                  <p className="mt-auto text-[14px] leading-relaxed text-foreground/65 md:text-[15px]">
                    {c.reponse}
                  </p>
                </article>
              </SliderMainItem>
            ))}
          </CarouselMainContainer>

          <div className="mt-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {CAS.map((c, i) => (
                <CarouselIndicator key={c.contexte} index={i} className="h-1.5 w-8" />
              ))}
            </div>

            <div className="relative flex items-center gap-2">
              <CarouselPrevious className="static translate-y-0" />
              <CarouselNext className="static translate-y-0" />
            </div>
          </div>
        </div>
      </Carousel>
    </section>
  );
}
