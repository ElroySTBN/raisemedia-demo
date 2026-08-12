import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

import NavTabs from "@/components/animata/container/nav-tabs";
import { NAV_TABS } from "@/content";
import { cn } from "@/lib/utils";

const ANCRES: Record<string, string> = {
  Pôles: "#poles",
  Méthode: "#methode",
  Travaux: "#travaux",
  Offres: "#offres",
  Contact: "#contact",
};

/**
 * Barre de navigation. Sur grand écran elle emprunte `NavTabs` d'animata, dont
 * la pastille glisse d'un onglet à l'autre. Sur téléphone les onglets ne tiennent
 * pas dans la largeur : on bascule sur un panneau déroulant, plus sûr qu'un
 * défilement horizontal caché.
 */
export default function Nav() {
  const [ouvert, setOuvert] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Le panneau mobile ne doit pas laisser la page défiler derrière lui.
  useEffect(() => {
    document.body.style.overflow = ouvert ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [ouvert]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        compact
          ? "bg-white/95 backdrop-blur-md shadow-[0_1px_0_rgba(12,14,18,0.08)]"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-4 px-5 py-3 md:px-8">
        <a href="#top" className="text-[15px] font-semibold tracking-[-0.03em]">
          raisemedia
        </a>

        <div className="hidden md:block">
          <NavTabs tabs={[...NAV_TABS]} hrefs={ANCRES} />
        </div>

        <a
          href="#contact"
          className="hidden rounded-full bg-foreground px-4 py-2 text-[13px] font-medium text-white transition-opacity hover:opacity-85 md:inline-block"
        >
          Parler du projet
        </a>

        <button
          type="button"
          aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={ouvert}
          onClick={() => setOuvert((v) => !v)}
          className="grid size-11 place-items-center rounded-full border border-border md:hidden"
        >
          {ouvert ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {ouvert && (
        <nav className="border-t border-border bg-white px-5 pb-6 pt-2 md:hidden">
          <ul className="flex flex-col">
            {NAV_TABS.map((t) => (
              <li key={t}>
                <a
                  href={ANCRES[t]}
                  onClick={() => setOuvert(false)}
                  className="flex min-h-12 items-center border-b border-border text-[16px]"
                >
                  {t}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={() => setOuvert(false)}
            className="mt-5 flex min-h-12 items-center justify-center rounded-full bg-foreground px-5 text-[15px] font-medium text-white"
          >
            Parler du projet
          </a>
        </nav>
      )}
    </header>
  );
}
