import { useState } from "react";

import BlurryBlob from "@/components/animata/background/blurry-blob";
import { TagsInput } from "@/components/extension/tags-input";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BESOINS } from "@/content";

/**
 * Le formulaire de contact.
 *
 * Le champ « besoins » est le `TagsInput` de shadcn-extension : on tape, on
 * valide, l'étiquette se pose et se retire au clavier. Des suggestions sont
 * offertes en dessous, parce qu'un champ libre sans exemple reste vide.
 *
 * Le formulaire n'est branché sur rien : cette maquette n'a pas de serveur. La
 * soumission affiche donc un accusé honnête plutôt que de faire croire à un
 * envoi. Le jour où il faudra vraiment recevoir ces messages, c'est ici que
 * l'appel se pose.
 */
export default function Contact() {
  const [besoins, setBesoins] = useState<string[]>([]);
  const [envoye, setEnvoye] = useState(false);

  return (
    <section
      id="contact"
      className="relative isolate scroll-mt-20 overflow-hidden py-20 md:py-28"
    >
      <BlurryBlob
        className="absolute inset-0 -z-10 opacity-25"
        firstBlobColor="bg-blue-400"
        secondBlobColor="bg-neutral-300"
      />

      <div className="mx-auto grid max-w-[1180px] gap-10 px-5 md:grid-cols-2 md:gap-16 md:px-8">
        <div>
          <span className="text-[13px] font-medium uppercase tracking-[0.14em] text-accent">
            Contact
          </span>
          <h2 className="mt-3 text-[clamp(1.9rem,5vw,2.9rem)] font-semibold leading-[1.06] tracking-[-0.04em]">
            Parlons de votre ambition.
          </h2>
          <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-foreground/60 md:text-[17px]">
            Décrivez la situation en quelques lignes. Vous recevrez une réponse écrite
            avec un premier avis, sans engagement et sans rendez-vous imposé.
          </p>
        </div>

        <form
          className="flex flex-col gap-4 rounded-2xl border border-border bg-white/90 p-5 backdrop-blur-sm md:p-7"
          onSubmit={(e) => {
            e.preventDefault();
            setEnvoye(true);
          }}
        >
          <div className="flex flex-col gap-2">
            <label htmlFor="nom" className="text-[13px] font-medium">
              Nom et entreprise
            </label>
            <Input id="nom" name="nom" required placeholder="Camille Roux, Atelier Roux" className="h-12" />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-[13px] font-medium">
              Adresse électronique
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              required
              inputMode="email"
              autoComplete="email"
              placeholder="camille@atelier-roux.fr"
              className="h-12"
            />
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[13px] font-medium">Vos besoins</span>
            <TagsInput
              value={besoins}
              onValueChange={setBesoins}
              placeholder="Tapez puis validez"
            />
            <div className="flex flex-wrap gap-2 pt-1">
              {BESOINS.filter((b) => !besoins.includes(b)).map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBesoins([...besoins, b])}
                  className="rounded-full border border-border px-3 py-1.5 text-[12px] text-foreground/70 transition-colors hover:bg-muted"
                >
                  + {b}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="text-[13px] font-medium">
              La situation en quelques lignes
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-[15px] outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>

          <Button type="submit" className="h-12 w-full text-[15px]">
            Envoyer
          </Button>

          {envoye && (
            <p role="status" className="text-[13px] leading-relaxed text-foreground/60">
              Maquette de démonstration : ce formulaire n'est relié à aucun serveur, donc
              rien n'a été envoyé. Le champ des besoins retient bien vos entrées.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
