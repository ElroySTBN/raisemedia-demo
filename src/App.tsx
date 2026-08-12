import Nav from "@/sections/Nav";
import Hero from "@/sections/Hero";
import Preuves from "@/sections/Preuves";
import Poles from "@/sections/Poles";
import Espace from "@/sections/Espace";
import Methode from "@/sections/Methode";
import Travaux from "@/sections/Travaux";
import Cas from "@/sections/Cas";
import Offres from "@/sections/Offres";
import Faq from "@/sections/Faq";
import Contact from "@/sections/Contact";
import Footer from "@/sections/Footer";

/**
 * Site Raisemedia, monté pour éprouver le socle : Vite, Tailwind 4, et les
 * composants des deux bibliothèques demandées, animata et shadcn-extension.
 *
 * Le fond du hero est l'écosystème de boids : des agents qui suivent les trois
 * règles de nuée et se laissent attirer par le curseur.
 *
 * Chaque section est un fichier de `src/sections`, et le contenu vit dans
 * `src/content.ts` : le jour où ce site sert vraiment, on change le contenu
 * sans rouvrir la mise en page.
 */
export default function App() {
  return (
    <>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-white"
      >
        Aller au contenu
      </a>

      <Nav />

      <main id="contenu" className="min-h-screen bg-background text-foreground">
        <Hero />
        <Preuves />
        <Poles />
        <Espace />
        <Methode />
        <Travaux />
        <Cas />
        <Offres />
        <Faq />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
