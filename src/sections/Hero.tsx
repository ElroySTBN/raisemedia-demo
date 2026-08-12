import { useEffect, useState } from "react";

import BoidsEcosystem from "@/components/animata/background/boids-ecosystem";
import BoldCopy from "@/components/animata/text/bold-copy";
import TypingText from "@/components/animata/text/typing-text";
import GetStartedButton from "@/components/animata/button/get-started-button";

/**
 * Le fond est l'écosystème de boids demandé : des agents qui suivent les trois
 * règles de nuée et se laissent attirer par le curseur.
 *
 * Deux précautions pour le téléphone. La densité tombe à 90 agents, parce que
 * la boucle d'animation est proportionnelle au carré du nombre d'agents et
 * qu'elle chauffe vite sur un processeur mobile. Et l'animation se coupe pour
 * qui a demandé « moins d'animations » dans son système.
 */
function useDensite() {
  const [densite, setDensite] = useState(90);

  useEffect(() => {
    const calmer = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calmer) {
      setDensite(0);
      return;
    }
    const mesurer = () => setDensite(window.innerWidth < 768 ? 90 : 210);
    mesurer();
    window.addEventListener("resize", mesurer);
    return () => window.removeEventListener("resize", mesurer);
  }, []);

  return densite;
}

export default function Hero() {
  const densite = useDensite();

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[92svh] items-center justify-center overflow-hidden px-5 pb-16 pt-24 md:px-8"
    >
      <BoidsEcosystem
        count={densite}
        background="#ffffff"
        palette={["#0c0e12", "#2a2f3a", "#0055ff", "#71717a"]}
        cursorRadius={190}
        agentShape="dot"
        className="absolute inset-0 -z-10 h-full w-full"
      />

      <div className="pointer-events-none flex w-full max-w-[860px] flex-col items-center gap-5 text-center md:gap-6">
        <span className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-foreground py-[3px] pl-[3px] pr-3 text-[12px] font-medium text-white">
          <span className="rounded-full bg-accent px-2.5 py-1">Nouveau</span>
          Production augmentée par l'IA
        </span>

        <BoldCopy
          text="RAISEMEDIA"
          size="xl"
          className="bg-transparent px-0"
          textClassName="text-foreground"
        />

        <h1 className="max-w-[15ch] text-[clamp(2.25rem,8vw,4.4rem)] font-semibold leading-[1.02] tracking-[-0.04em] md:max-w-[800px]">
          La stature d'un leader.
        </h1>

        <div className="min-h-[3.25rem] max-w-[46ch] text-[15px] leading-relaxed text-foreground/60 md:text-[17px]">
          <TypingText
            text="Agence de communication augmentée par l'IA."
            className="text-[15px] md:text-[17px]"
            waitTime={2600}
          />
        </div>

        <div className="pointer-events-auto mt-1 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
          <a href="#contact" aria-label="Parler du projet" className="w-full sm:w-auto">
            <GetStartedButton text="Parler du projet" className="w-full" />
          </a>
          <a
            href="#travaux"
            className="flex min-h-12 w-full items-center justify-center whitespace-nowrap rounded-lg border border-border bg-white/70 px-6 text-[15px] font-medium backdrop-blur-sm transition-colors hover:bg-muted sm:w-auto"
          >
            Voir les travaux
          </a>
        </div>
      </div>
    </section>
  );
}
