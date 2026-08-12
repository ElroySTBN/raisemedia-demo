import {
  Timeline,
  TimelineContent,
  TimelineDot,
  TimelineHeading,
  TimelineItem,
  TimelineLine,
} from "@/components/extension/timeline";
import { METHODE } from "@/content";

/**
 * La méthode, sur la frise de shadcn-extension.
 *
 * La frise est posée à gauche (`positions="left"`) : c'est la seule des trois
 * dispositions qui tienne dans 360 px sans casser. La version centrée coupe les
 * mots en deux sur téléphone.
 *
 * Les jalons passés sont marqués `done`, ce qui colore la puce et le trait ;
 * le dernier reste ouvert, parce que le pilotage ne se termine pas.
 */
export default function Methode() {
  return (
    <section
      id="methode"
      className="border-y border-border bg-muted/40 py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1180px] scroll-mt-20 px-5 md:px-8">
        <div className="mb-10 max-w-[620px] md:mb-14">
          <span className="text-[13px] font-medium uppercase tracking-[0.14em] text-accent">
            Comment on travaille
          </span>
          <h2 className="mt-3 text-[clamp(1.9rem,5vw,2.9rem)] font-semibold leading-[1.06] tracking-[-0.04em]">
            Quatre temps, pas de zone grise.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-foreground/60 md:text-[17px]">
            Vous savez à chaque instant ce qui est en cours, ce qui est validé et ce qui
            attend une décision de votre part.
          </p>
        </div>

        <Timeline positions="left" className="max-w-[760px]">
          {METHODE.map((etape, i) => {
            const dernier = i === METHODE.length - 1;
            return (
              <TimelineItem key={etape.titre} status={dernier ? "default" : "done"}>
                <TimelineHeading className="text-[17px] font-semibold tracking-[-0.02em] text-foreground md:text-[19px]">
                  {etape.titre}
                </TimelineHeading>
                <TimelineDot status={dernier ? "current" : "done"} />
                {!dernier && <TimelineLine done />}
                <TimelineContent className="pb-8">
                  <span className="mb-1 block text-[12px] font-medium uppercase tracking-[0.14em] text-foreground/35">
                    {etape.date}
                  </span>
                  <p className="text-[14px] leading-relaxed text-foreground/65 md:text-[15px]">
                    {etape.texte}
                  </p>
                </TimelineContent>
              </TimelineItem>
            );
          })}
        </Timeline>
      </div>
    </section>
  );
}
