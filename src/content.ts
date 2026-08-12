/**
 * Contenu du site, sorti des composants.
 *
 * ⚠️ Ce site est une MAQUETTE DE DÉMONSTRATION montée pour éprouver le socle
 * (Vite + Tailwind 4 + composants animata et shadcn-extension). Aucun client
 * n'est nommé et aucun témoignage n'est attribué à une personne réelle : les
 * autorisations de citer les références n'ont pas été obtenues. Les chiffres
 * ci-dessous sont des exemples de mise en page, pas des résultats mesurés.
 * La mention est rappelée en pied de page.
 */

export const NAV_TABS = ["Pôles", "Méthode", "Travaux", "Offres", "Contact"] as const;

export const CHIFFRES = [
  { valeur: 40, suffixe: "", label: "Établissements pilotés" },
  { valeur: 126, suffixe: "", label: "Réponses publiées en une passe" },
  { valeur: 49, suffixe: "", label: "Requêtes suivies au quotidien" },
  { valeur: 8, suffixe: "", label: "Marques accompagnées" },
];

export const SECTEURS = [
  "Sécurité privée",
  "Génie climatique",
  "Assainissement",
  "Optique",
  "Second œuvre",
  "Immobilier",
  "Restauration",
  "Santé",
];

export const POLES = [
  {
    titre: "Stratégie & perception",
    resume: "ICP, personas, territoire de marque",
    detail:
      "On part de qui achète vraiment, pas de qui vous aimeriez servir. Étude des personas, cartographie de la perception, positionnement écrit noir sur blanc.",
  },
  {
    titre: "Identité & création",
    resume: "Identité visuelle, visuels IA, film",
    detail:
      "Identité visuelle, visuels génératifs, film et vidéo. La création assistée par IA sert la cohérence de marque, elle ne la remplace pas.",
  },
  {
    titre: "Présence digitale",
    resume: "Sites, référencement local",
    detail:
      "Développement web, référencement local, fiches Google. La présence se mesure : positions, appels, itinéraires, pas des impressions creuses.",
  },
  {
    titre: "Contenus & communauté",
    resume: "Éditorial, réseaux, animation",
    detail:
      "Ligne éditoriale, production régulière, animation de communauté. Le rythme tient parce que la production est outillée.",
  },
];

export const METHODE = [
  {
    titre: "Cadrage",
    date: "Semaine 1",
    texte:
      "Entretien de fond, audit de l'existant, définition des personas et des indicateurs qui compteront.",
  },
  {
    titre: "Direction",
    date: "Semaines 2 à 3",
    texte:
      "Territoire de marque, direction artistique, architecture de la présence. Ce qui est validé ici ne se rediscute plus.",
  },
  {
    titre: "Production",
    date: "Semaines 4 à 8",
    texte:
      "Fabrication outillée : site, visuels, contenus, fiches. Les livrables arrivent par lots, revus un par un.",
  },
  {
    titre: "Pilotage",
    date: "En continu",
    texte:
      "Mesure mensuelle, arbitrages, corrections. Un interlocuteur unique, un rapport lisible sans jargon.",
  },
];

export const TRAVAUX = [
  {
    titre: "Refonte complète et référencement local",
    categorie: "Sécurité privée",
    image:
      "https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=1200&auto=format&fit=crop",
  },
  {
    titre: "Réseau de fiches et pilotage multi-sites",
    categorie: "Génie climatique",
    image:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=1200&auto=format&fit=crop",
  },
  {
    titre: "Identité visuelle et campagne générative",
    categorie: "Optique",
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1200&auto=format&fit=crop",
  },
  {
    titre: "Ligne éditoriale et animation de communauté",
    categorie: "Restauration",
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1200&auto=format&fit=crop",
  },
];

/** Situations de mission types. Aucune citation, aucune personne réelle. */
export const CAS = [
  {
    contexte: "Réseau de douze établissements",
    probleme: "Douze fiches Google tenues à la main, des horaires faux et des avis sans réponse.",
    reponse:
      "Un pilotage unique, des réponses écrites puis relues, un calendrier de publications tenu par l'outil.",
  },
  {
    contexte: "Entreprise de services techniques",
    probleme: "Un site qui décrit l'entreprise mais ne dit jamais ce qu'elle vend ni à qui.",
    reponse:
      "Personas, offre reformulée, pages de service par métier et par ville, preuves à l'appui.",
  },
  {
    contexte: "Marque en création",
    probleme: "Ni identité, ni ton, ni banque d'images ; chaque support repartait de zéro.",
    reponse:
      "Identité visuelle, chartes d'usage, banque de visuels génératifs cohérents avec la marque.",
  },
];

export const OFFRES = [
  { name: "Cadrage", monthlyPrice: "1 500", yearlyPrice: "1 200" },
  { name: "Présence", monthlyPrice: "2 400", yearlyPrice: "1 990", popular: true },
  { name: "Marque", monthlyPrice: "4 800", yearlyPrice: "3 990" },
];

export const FAQ = [
  {
    id: 1,
    question: "Qu'est-ce qu'une agence augmentée par l'IA change pour moi ?",
    answer:
      "La vitesse et la régularité de production, pas la nature du travail. L'IA prépare, trie et fabrique les variantes ; les arbitrages, la direction et la validation restent humains. Concrètement, vous obtenez plus de matière pour le même budget, et un rythme qui ne retombe pas au bout de deux mois.",
  },
  {
    id: 2,
    question: "Qui écrit et qui valide ?",
    answer:
      "Chaque livrable passe par une relecture humaine avant publication. Rien ne part en ligne automatiquement, en particulier les réponses aux avis et les publications qui portent le nom de votre entreprise.",
  },
  {
    id: 3,
    question: "Sur quoi mesurez-vous le travail ?",
    answer:
      "Sur des indicateurs vérifiables dans vos propres outils : positions sur les requêtes suivies, appels et itinéraires depuis la fiche Google, pages vues et formulaires. Nous ne promettons pas de position : ce qui est garanti, c'est le travail réellement effectué et sa traçabilité.",
  },
  {
    id: 4,
    question: "Travaillez-vous avec des entreprises hors Île-de-France ?",
    answer:
      "Oui. Le cadrage se fait sur site ou en visioconférence, la production est à distance, et le pilotage mensuel se tient par visioconférence avec un rapport écrit.",
  },
  {
    id: 5,
    question: "Que se passe-t-il si j'arrête ?",
    answer:
      "Vous partez avec ce qui vous appartient : le site, les accès, les contenus, les visuels et les fichiers sources. Aucun élément n'est retenu et aucun préavis long n'est imposé.",
  },
];

export const AVATARS = [
  {
    name: "Stratégie",
    position: "Perception de marque",
    image:
      "https://images.unsplash.com/photo-1573496799515-eebbb63814f2?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Création",
    position: "Identité et visuels",
    image:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Web",
    position: "Développement",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Éditorial",
    position: "Contenus",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Local",
    position: "Référencement",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop",
  },
];

export const BESOINS = [
  "Site web",
  "Référencement local",
  "Identité visuelle",
  "Contenus",
  "Vidéo",
  "Fiches Google",
];
