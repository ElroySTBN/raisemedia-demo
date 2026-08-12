"use client";

import { motion, useInView, useMotionValue, useSpring } from "motion/react";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

/**
 * Compteur à roulement.
 *
 * Chaque chiffre est une colonne de 0 à 9 que l'on fait glisser à la bonne
 * hauteur. Tout repose donc sur une mesure : la hauteur d'une ligne.
 *
 * Le composant d'origine mesurait cette hauteur une seule fois, au moment où
 * la colonne entrait dans le champ. La mesure tombait avant que la police ne
 * soit chargée : la hauteur retenue était celle de la police de secours, et
 * les chiffres s'immobilisaient à cheval sur deux crans. C'est le défaut qu'on
 * voyait à l'écran.
 *
 * La mesure est donc reprise ici : elle est refaite quand les polices sont
 * prêtes et à chaque changement de taille du bloc, et elle est passée en
 * valeur aux colonnes, qui se replacent d'elles-mêmes.
 */

function Number({
  value,
  index,
  total,
  delay,
  className,
  height,
  isInView,
}: {
  value: string;
  index: number;
  height: number;
  className?: string;
  total: number;
  delay?: number;
  isInView: boolean;
}) {
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    stiffness: 150 - index * 2,
    damping: 15,
  });

  const isRaw = String(+value) !== value;

  useEffect(() => {
    if (!isInView || isRaw || !height) {
      return;
    }

    const update = () => springValue.set(-height * +value);

    if (!delay) {
      update();
      return;
    }

    // Le décalage donne l'impression d'un compteur mécanique, chaque colonne
    // s'arrêtant à son tour plutôt que toutes ensemble.
    const timer = setTimeout(update, (total - index) * delay * 0.35);
    return () => clearTimeout(timer);
  }, [value, isRaw, isInView, springValue, height, index, total, delay]);

  if (isRaw) {
    return <span>{value}</span>;
  }

  return (
    <motion.div style={{ translateY: springValue }}>
      {Array.from({ length: 10 }).map((_, i) => (
        <div className={className} key={i}>
          {i}
        </div>
      ))}
    </motion.div>
  );
}

export default function Ticker({
  value,
  delay,
  className,
  numberClassName,
}: {
  value: string;
  className?: string;
  numberClassName?: string;
  delay?: number;
}) {
  const parts = String(value).trim().split("");
  const divRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(divRef, { once: true });
  const [height, setHeight] = useState(0);

  useLayoutEffect(() => {
    const noeud = divRef.current;
    if (!noeud) return;

    const mesurer = () => setHeight(noeud.getBoundingClientRect().height);
    mesurer();

    // Les polices arrivent après le premier rendu : sans cette reprise, la
    // hauteur reste celle de la police de secours.
    document.fonts?.ready.then(mesurer).catch(() => {});

    const observateur = new ResizeObserver(mesurer);
    observateur.observe(noeud);
    return () => observateur.disconnect();
  }, [value]);

  return (
    <div
      className={cn(
        "relative overflow-hidden whitespace-pre tabular-nums leading-none text-foreground",
        className,
      )}
    >
      <div className="absolute inset-0 flex min-w-fit">
        {parts.map((part, index) => (
          <Number
            height={height}
            index={index}
            key={index}
            value={part}
            total={parts.length}
            className={numberClassName}
            delay={delay}
            isInView={isInView}
          />
        ))}
      </div>
      <div ref={divRef} className="invisible min-w-fit">
        {value}
      </div>
    </div>
  );
}
