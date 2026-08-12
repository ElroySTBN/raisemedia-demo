import { Bot, MapPin, Star } from "lucide-react";

import BarChart from "@/components/animata/graphs/bar-chart";
import AvatarList from "@/components/animata/list/avatar-list";
import Report from "@/components/animata/skeleton/report";
import WideCard from "@/components/animata/skeleton/wide-card";
import BoldCopy from "@/components/animata/text/bold-copy";
import Counter from "@/components/animata/text/counter";
import Ticker from "@/components/animata/text/ticker";
import TypingText from "@/components/animata/text/typing-text";
import { AVATARS } from "@/content";
import { cn } from "@/lib/utils";

/**
 * La grille en mosaïque d'animata (variante « eight »), reprise telle quelle
 * dans sa structure et ses briques : compteur à roulement, compteur animé,
 * liste d'avatars, texte qui se tape, histogramme, deux squelettes de carte.
 *
 * Deux choses ont changé. La palette de démonstration, qui empilait huit
 * couleurs vives, est ramenée à l'encre sur blanc avec l'accent bleu pour seul
 * signal : huit teintes en mosaïque font une planche de composants, pas une
 * page de marque. Et les textes décrivent l'espace client plutôt que le produit
 * scolaire d'origine.
 *
 * ⚠️ Les valeurs affichées sont des exemples d'affichage.
 */

function BentoCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "relative h-full w-full overflow-hidden rounded-2xl border border-border p-4",
        className,
      )}
    >
      {children}
    </div>
  );
}

function NoteMoyenne() {
  return (
    <BentoCard className="flex flex-col bg-white">
      <div className="text-[13px] font-medium text-foreground/45">Note moyenne du réseau</div>
      <div className="mt-auto flex items-end justify-end gap-1">
        <div className="text-4xl font-semibold tracking-[-0.04em] md:text-6xl">
          <Ticker value="4.8" />
        </div>
        <Star className="mb-2 size-5 fill-accent text-accent" />
      </div>
    </BentoCard>
  );
}

function Equipe() {
  return (
    <BentoCard className="relative flex flex-col overflow-visible bg-foreground text-white sm:col-span-2">
      {/* Le compteur impose ses propres `text-4xl font-bold text-foreground` :
          sur fond sombre il faut les lui reprendre, sans quoi il écrit en noir
          sur noir. */}
      <strong className="tracking-[-0.02em]">
        <Counter
          targetValue={126}
          format={(v) => `${Math.ceil(v)} réponses publiées`}
          className="text-xl font-semibold text-white md:text-2xl"
        />
      </strong>
      <p className="mt-1 text-[13px] text-white/55">Relues une par une avant mise en ligne.</p>
      <div className="ml-2 mt-auto">
        <AvatarList size="sm" className="py-0" items={AVATARS} />
      </div>
    </BentoCard>
  );
}

function Assistance() {
  return (
    <BentoCard className="flex flex-col bg-muted">
      <Bot className="size-8 text-foreground/70 md:size-10" />
      <strong className="mt-1 inline-block text-[13px]">Rédaction assistée</strong>
      <div className="mt-auto">
        <div className="text-[13px] font-medium text-foreground/45">Un avis 3 étoiles arrive</div>
        <div className="text-[14px] font-semibold">
          <TypingText text="Brouillon de réponse prêt à relire" waitTime={2600} alwaysVisibleCount={0} />
        </div>
      </div>
    </BentoCard>
  );
}

function RapportMensuel() {
  return (
    <BentoCard className="flex items-center gap-4 bg-white sm:col-span-2 md:flex-row-reverse">
      <div className="text-xl font-semibold tracking-[-0.03em] md:text-2xl">
        Rapport mensuel, lisible sans jargon
      </div>
      <div className="relative max-h-32 shrink-0 overflow-hidden">
        <Report className="w-40 overflow-hidden border-none shadow-none hover:shadow-none" />
      </div>
    </BentoCard>
  );
}

function Signature() {
  return (
    <BentoCard className="flex flex-col items-center justify-center bg-muted sm:col-span-2">
      <BoldCopy text="PILOTAGE" size="md" className="bg-transparent" textClassName="text-foreground" />
    </BentoCard>
  );
}

function Positions() {
  return (
    <BentoCard className="bg-white">
      <BarChart
        items={[
          { progress: 30, label: "L", className: "rounded-lg bg-accent/70" },
          { progress: 70, label: "M", className: "rounded-lg bg-accent/70" },
          { progress: 60, label: "M", className: "rounded-lg bg-accent/70" },
          { progress: 90, label: "J", className: "rounded-lg bg-accent" },
          { progress: 45, label: "V", className: "rounded-lg bg-accent/70" },
          { progress: 25, label: "S", className: "rounded-lg bg-accent/70" },
          { progress: 55, label: "D", className: "rounded-lg bg-accent/70" },
        ]}
        height={100}
      />
      <div className="mt-2 text-center text-[13px] font-medium">Appels depuis la fiche</div>
    </BentoCard>
  );
}

function Requetes() {
  return (
    <BentoCard className="flex flex-col justify-center gap-2 bg-white">
      {["serrurier Paris 15", "dépannage 24h", "devis vidéosurveillance"].map((r, i) => (
        <div
          key={r}
          className={cn(
            "flex w-full items-center gap-2 rounded-full bg-foreground px-3 py-2 text-[12px] font-medium text-white",
            i === 0 && "-rotate-1 md:-rotate-2",
            i === 2 && "rotate-1 md:rotate-2",
          )}
        >
          <MapPin className="size-3.5 shrink-0 text-accent" />
          <span className="truncate">{r}</span>
        </div>
      ))}
    </BentoCard>
  );
}

function Alertes() {
  return (
    <BentoCard className="relative flex flex-col bg-muted sm:col-span-2">
      <WideCard />
      <div className="mt-4">
        <div className="text-[16px] font-semibold tracking-[-0.02em]">Veille des fiches</div>
        <p className="text-[13px] leading-relaxed text-foreground/60">
          Un champ modifié sans votre accord déclenche une alerte le jour même.
        </p>
      </div>
    </BentoCard>
  );
}

export default function Eight() {
  return (
    <div className="w-full min-w-0">
      <div className="grid w-full min-w-0 grid-cols-1 gap-3 sm:grid-cols-4 sm:grid-rows-3">
        <NoteMoyenne />
        <Equipe />
        <Assistance />
        <RapportMensuel />
        <Signature />
        <Positions />
        <Requetes />
        <Alertes />
      </div>
    </div>
  );
}
