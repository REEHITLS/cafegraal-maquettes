/* DONNÉES PRODUITS CAFEGRAAL — fichier unique.
   Chaque champ porte exactement le nom du futur champ Shopify :
   titre, prix, photos, description, custom.intensite, custom.macaron,
   custom.phrase_accroche, custom.notes_degustation, custom.composition,
   custom.format, custom.nombre_capsules, custom.produits_du_pack,
   custom.certificat.
   type_fiche : pack | cafe | accessoire.
   Si un champ est vide, l'élément correspondant disparaît de la fiche.
   LIMITES DE LONGUEUR (le gabarit est vérifié à ces bornes) :
   custom.phrase_accroche 60 caractères, custom.notes_degustation 80,
   description 220, custom.composition et custom.format quelques mots
   (custom.format : ristretto, espresso ou lungo).
   Mode test des longueurs : ajouter ?test=longueur à l'adresse d'une
   fiche remplit temporairement ces champs avec des textes "TEST" à la
   longueur maximale. Jamais actif par défaut, invisible sur le site. */
/* MODE APERÇU : true dans la maquette — les sections encore vides (avis,
   logos d'hôtels, notre histoire) s'affichent avec un contenu provisoire
   clairement pointillé. false : ces sections sont masquées.
   Dans les deux modes, un champ texte vide n'affiche jamais de texte
   provisoire ; seuls les cadres d'image provisoires restent. */
const MODE_APERCU = true;
const PRODUITS = {
  "pack-decouverte": {
    slug: "pack-decouverte",
    type_fiche: "pack",
    titre: "Le pack découverte",
    prix: 19.95,
    description: "",
    photos: [],
    custom: {
      intensite: null,
      macaron: "IDÉAL POUR COMMENCER",
      phrase_accroche: "5 cafés à goûter, pour trouver celui que vous ne quitterez plus.",
      notes_degustation: "",
      composition: "",
      format: "",
      nombre_capsules: 50,
      produits_du_pack: ["louxor", "roma", "amazone", "pompei", "atlantide"],
      certificat: ""
    }
  },
  "louxor": {
    slug: "louxor",
    type_fiche: "cafe",
    titre: "Louxor",
    prix: 3.99,
    description: "",
    photos: [],
    custom: {
      intensite: 6,
      macaron: "BEST-SELLER",
      phrase_accroche: "Tout en douceur — bio & équitable",
      notes_degustation: "",
      composition: "",
      format: "",
      nombre_capsules: 10,
      produits_du_pack: [],
      certificat: ""
    }
  },
  "roma": {
    slug: "roma",
    type_fiche: "cafe",
    titre: "Roma",
    prix: 3.99,
    description: "",
    photos: [],
    custom: {
      intensite: 10,
      macaron: "PUISSANT",
      phrase_accroche: "Corsé, peu amer",
      notes_degustation: "",
      composition: "",
      format: "",
      nombre_capsules: 10,
      produits_du_pack: [],
      certificat: ""
    }
  },
  "amazone": {
    slug: "amazone",
    type_fiche: "cafe",
    titre: "Amazone",
    prix: 3.99,
    description: "",
    photos: [],
    custom: {
      intensite: 7,
      macaron: "LUNGO",
      phrase_accroche: "Lungo, pour les grandes tasses",
      notes_degustation: "",
      composition: "",
      format: "",
      nombre_capsules: 10,
      produits_du_pack: [],
      certificat: ""
    }
  },
  "pompei": {
    slug: "pompei",
    type_fiche: "cafe",
    titre: "Pompei",
    prix: 3.99,
    description: "",
    photos: [],
    custom: {
      intensite: 14,
      macaron: "RISTRETTO",
      phrase_accroche: "Le plus corsé, façon italienne",
      notes_degustation: "",
      composition: "",
      format: "",
      nombre_capsules: 10,
      produits_du_pack: [],
      certificat: ""
    }
  },
  "atlantide": {
    slug: "atlantide",
    type_fiche: "cafe",
    titre: "Atlantide",
    prix: 3.99,
    description: "",
    photos: [],
    custom: {
      intensite: 5,
      macaron: "DÉCAFÉINÉ",
      phrase_accroche: "Décaféiné, pour bien finir la journée",
      notes_degustation: "",
      composition: "",
      format: "",
      nombre_capsules: 10,
      produits_du_pack: [],
      certificat: ""
    }
  },
  "machine-essenza-mini": {
    slug: "machine-essenza-mini",
    type_fiche: "accessoire",
    titre: "Machine De'Longhi Essenza Mini",
    prix: 99.00,
    description: "",
    photos: [],
    custom: {
      intensite: null,
      macaron: "",
      phrase_accroche: "",
      notes_degustation: "",
      composition: "",
      format: "",
      nombre_capsules: null,
      produits_du_pack: [],
      certificat: ""
    }
  },
  "tasse": {
    slug: "tasse",
    type_fiche: "accessoire",
    titre: "La tasse Cafegraal",
    prix: null,
    description: "",
    photos: [],
    custom: {
      intensite: null,
      macaron: "",
      phrase_accroche: "",
      notes_degustation: "",
      composition: "",
      format: "",
      nombre_capsules: null,
      produits_du_pack: [],
      certificat: ""
    }
  }
};
if (typeof module !== "undefined") { module.exports = { PRODUITS, MODE_APERCU }; }
