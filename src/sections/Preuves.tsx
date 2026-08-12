import Marquee from "@/components/animata/container/marquee";
import Counter from "@/components/animata/text/counter";
import { CHIFFRES, SECTEURS } from "@/content";

/**
 * Bandeau des secteurs, puis les chiffres.
 *
 * Le bandeau reprend `Marquee` d'animata. Les secteurs y sont écrits en toutes
 * lettres plutôt qu'en logos : les autorisations de citer les clients ne sont
 * pas acquises, et un bandeau de logos non autorisés est un risque, pas une preuve.
 *
 * Les compteurs viennent de `Counter` (animata), qui ne s'anime qu'une fois la
 * section visible.
 */
export default function Preuves() {
  return (
    <section className="border-y border-border bg-muted/40 py-12 md:py-16">
      <Marquee
        className="[--duration:28s] [--gap:2.5rem] py-0"
        pauseOnHover
        applyMask
        repeat={4}
      >
        {SECTEURS.map((s) => (
          <span
            key={s}
            className="whitespace-nowrap text-[13px] font-medium uppercase tracking-[0.14em] text-foreground/40 md:text-[15px]"
          >
            {s}
          </span>
        ))}
      </Marquee>

      <div className="mx-auto mt-12 grid max-w-[1180px] grid-cols-2 gap-x-6 gap-y-10 px-5 md:mt-16 md:grid-cols-4 md:px-8">
        {CHIFFRES.map((c) => (
          <div key={c.label} className="flex flex-col gap-2">
            {/* Le compteur porte ses propres tailles ; on les lui redonne ici,
                sinon le `text-4xl font-bold` du composant l'emporte. */}
            <div className="leading-none tracking-[-0.04em]">
              <Counter
                targetValue={c.valeur}
                format={(v) => Math.round(v).toLocaleString("fr-FR")}
                className="text-[clamp(2.1rem,7vw,3rem)] font-semibold leading-none"
              />
            </div>
            <span className="text-[13px] leading-snug text-foreground/55 md:text-[14px]">
              {c.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
