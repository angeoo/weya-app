export type Lang = "fr" | "en"

export type ExperienceSlug =
  | "degustation"
  | "signature"
  | "cocktail-dinatoire"
  | "mariage"
  | "brunch-signature"
  | "brunch-traditionnel"

export type BarSlug = "bar-decouverte" | "bar-plaisir" | "bar-premium" | "bar-sans-alcool"

export type OfferSlug = ExperienceSlug | BarSlug | "sur-mesure"

export interface PricedOption {
  label: string
  price: number
  priceLabel: string
  detail: string
}

export interface Experience {
  slug: ExperienceSlug
  title: string
  priceLabel: string
  price: number
  description: string
  includesLabel: string
  includes: string[]
  note?: string
  option?: PricedOption
  minGuests: number
  minGuestsLabel: string
  quoteOnly?: boolean
  image: string
}

export interface BarFormula {
  slug: BarSlug
  name: string
  price: number
  priceLabel: string
  duration: string
  includes: string[]
  image: string
}

const fr = {
  nav: {
    home: "Accueil",
    experiences: "Expériences",
    bar: "Bar à cocktails",
    chef: "Le Chef",
    contact: "Contact",
    booking: "Réserver",
    menu: "Menu",
    close: "Fermer",
  },
  hero: {
    eyebrow: "Chef privé · Île-de-France",
    title: "Weya Privé",
    tagline: "L'art culinaire à votre domicile",
    description:
      "Des expériences gastronomiques sur mesure, imaginées et servies chez vous pour vos dîners privés, réceptions et grandes occasions.",
    primaryCta: "Réserver",
    secondaryCta: "Nos expériences",
  },
  chefIntro: {
    eyebrow: "Votre chef",
    title: "Une passion devenue art de recevoir",
    excerpt:
      "Après des années en salle et en cuisine dans différentes maisons, notre cheffe a fait de sa passion un métier : créer, chez vous, des moments de table raffinés et généreux.",
    cta: "Découvrir son histoire",
  },
  steps: {
    eyebrow: "C'est simple",
    title: "Votre expérience en trois temps",
    items: [
      {
        title: "Choisissez votre expérience",
        description: "Menu dégustation, brunch, cocktail dînatoire, bar à cocktails ou création sur mesure.",
      },
      {
        title: "Envoyez votre demande",
        description: "Indiquez la date, le lieu et le nombre de convives. Nous revenons vers vous sous 24 h.",
      },
      {
        title: "Savourez",
        description: "Le chef s'occupe de tout, de la préparation au dressage. Vous profitez de vos invités.",
      },
    ],
  },
  why: {
    eyebrow: "Pourquoi Weya Privé",
    title: "Recevoir autrement",
    items: [
      { title: "Sur mesure", description: "Chaque menu s'adapte à vos goûts, à la saison et à vos restrictions alimentaires." },
      { title: "Chez vous", description: "Le confort de votre intérieur, sans les contraintes de l'organisation." },
      { title: "Produits d'exception", description: "Des ingrédients choisis avec soin, travaillés avec exigence." },
      { title: "Une expérience complète", description: "Préparation, dressage et accompagnement du service." },
    ],
  },
  experiencesPage: {
    eyebrow: "Nos expériences",
    title: "Des menus pensés pour chaque occasion",
    subtitle:
      "Dîner privé, brunch, réception ou mariage : chaque expérience est préparée et dressée chez vous par le chef.",
    previewCta: "Voir le détail",
    allCta: "Toutes nos expériences",
    bookCta: "Réserver cette expérience",
    quoteCta: "Demander un devis",
    optionPrefix: "Option",
  },
  experiences: [
    {
      slug: "degustation",
      title: "Menu Dégustation",
      priceLabel: "150 € / personne",
      price: 150,
      description:
        "Une expérience gastronomique en plusieurs temps, idéale pour un dîner privé ou une occasion particulière.",
      includesLabel: "Comprend :",
      includes: [
        "Cocktail d'accueil",
        "Amuse-bouche",
        "Entrée",
        "Plat",
        "Dessert",
        "Préparation et dressage",
        "Adaptation possible selon vos préférences alimentaires",
      ],
      option: {
        label: "Accord Mets & Vins",
        price: 45,
        priceLabel: "+45 € / personne",
        detail: "3 verres soigneusement sélectionnés pour accompagner le menu.",
      },
      minGuests: 4,
      minGuestsLabel: "À partir de 4 personnes.",
      image: "/images/experiences/degustation.jpg",
    },
    {
      slug: "signature",
      title: "Expérience Signature",
      priceLabel: "220 € / personne",
      price: 220,
      description:
        "Notre expérience gastronomique la plus immersive. Un menu en huit temps imaginé comme un véritable parcours culinaire.",
      includesLabel: "Comprend :",
      includes: [
        "Coupe de Champagne à l'accueil",
        "Amuse-bouche",
        "Deux entrées",
        "Deux plats",
        "Deux créations sucrées",
        "Mignardises / final sucré selon le menu",
        "Dressage gastronomique",
        "Service et accompagnement de l'expérience",
      ],
      option: {
        label: "Accord Mets & Vins",
        price: 80,
        priceLabel: "+80 € / personne",
        detail: "5 verres soigneusement sélectionnés pour accompagner les différents temps du menu.",
      },
      minGuests: 4,
      minGuestsLabel: "À partir de 4 personnes.",
      image: "/images/experiences/signature.jpg",
    },
    {
      slug: "cocktail-dinatoire",
      title: "Cocktail Dînatoire",
      priceLabel: "100 € / personne",
      price: 100,
      description: "Une réception élégante et conviviale, pensée pour recevoir vos invités autrement.",
      includesLabel: "La formule comprend :",
      includes: [
        "Cocktail maison",
        "Mocktails",
        "Jus frais",
        "Verrines",
        "Canapés",
        "Mini-brochettes",
        "Feuilletés",
        "Pièces salées variées",
        "Sélection de douceurs",
        "Mise en place et présentation",
      ],
      note: "Idéal pour les anniversaires, réceptions privées, événements professionnels et soirées entre amis.",
      minGuests: 10,
      minGuestsLabel: "À partir de 10 personnes.",
      image: "/images/experiences/cocktail-dinatoire.jpg",
    },
    {
      slug: "mariage",
      title: "Menu Mariage",
      priceLabel: "À partir de 250 € / personne",
      price: 250,
      description:
        "Pour votre mariage, Weya Privé imagine une expérience gastronomique sur mesure, de l'accueil au dessert.",
      includesLabel: "La prestation peut comprendre :",
      includes: [
        "Mises en bouche",
        "Entrées",
        "Plats",
        "Fromages",
        "Dessert",
        "Wedding cake",
        "Pièces sucrées",
        "Dressage",
        "Organisation du service",
      ],
      note:
        "Chaque mariage étant unique, un rendez-vous préalable permet de définir précisément le menu, le nombre de convives, le service et la logistique.",
      minGuests: 1,
      minGuestsLabel: "Devis personnalisé obligatoire.",
      quoteOnly: true,
      image: "/images/experiences/mariage.jpg",
    },
    {
      slug: "brunch-signature",
      title: "Brunch Signature",
      priceLabel: "120 € / personne",
      price: 120,
      description: "Un brunch généreux et raffiné pensé comme une véritable réception.",
      includesLabel: "Comprend notamment :",
      includes: [
        "Café, thé et chocolat chaud",
        "Jus frais et jus détox",
        "Viennoiseries",
        "Préparations salées",
        "Œufs",
        "Crudités et légumes frais",
        "Charcuterie & fromages",
        "Fruits frais",
        "Sélection sucrée",
        "Cocktails",
      ],
      note: "3 cocktails au choix inclus.",
      minGuests: 8,
      minGuestsLabel: "À partir de 8 personnes.",
      image: "/images/experiences/brunch-signature.jpg",
    },
    {
      slug: "brunch-traditionnel",
      title: "Brunch Traditionnel",
      priceLabel: "65 € / personne",
      price: 65,
      description: "L'essentiel d'un brunch généreux dans un esprit convivial.",
      includesLabel: "Comprend :",
      includes: [
        "Café et thé",
        "Chocolat chaud",
        "Jus frais",
        "Viennoiseries",
        "Œufs à la demande",
        "Charcuterie & fromages",
        "Fruits frais",
        "Sélection sucrée",
      ],
      minGuests: 8,
      minGuestsLabel: "À partir de 8 personnes.",
      image: "/images/experiences/brunch-traditionnel.jpg",
    },
  ] as Experience[],
  bar: {
    eyebrow: "Bar à cocktails",
    title: "Un bar à cocktails chez vous",
    subtitle:
      "Un barman, des créations maison et une expérience cocktail professionnelle pour vos réceptions et événements.",
    perPerson: "/ personne",
    formulas: [
      {
        slug: "bar-decouverte",
        name: "Formule Découverte",
        price: 50,
        priceLabel: "50 € / personne",
        duration: "2 heures",
        includes: ["2 cocktails", "1 mocktail"],
        image: "/images/bar/decouverte.jpg",
      },
      {
        slug: "bar-plaisir",
        name: "Formule Plaisir",
        price: 80,
        priceLabel: "80 € / personne",
        duration: "2 h 30",
        includes: ["2 cocktails", "2 mocktails"],
        image: "/images/bar/plaisir.jpg",
      },
      {
        slug: "bar-premium",
        name: "Formule Premium",
        price: 150,
        priceLabel: "150 € / personne",
        duration: "4 heures",
        includes: ["4 cocktails", "2 mocktails", "Expérience cocktail complète"],
        image: "/images/bar/premium.jpg",
      },
      {
        slug: "bar-sans-alcool",
        name: "Formule Sans Alcool",
        price: 60,
        priceLabel: "60 € / personne",
        duration: "3 heures",
        includes: ["Mocktails créatifs", "Softs à volonté"],
        image: "/images/bar/sans-alcool.jpg",
      },
    ] as BarFormula[],
    option: {
      label: "Option verrerie premium",
      price: 5,
      priceLabel: "+5 € / personne",
      detail: "Verres haut de gamme inclus.",
    } as PricedOption,
    minGuests: 20,
    minGuestsLabel: "Bar à cocktails : minimum 20 personnes.",
    bookCta: "Réserver le bar",
    homeTeaser: "Ajoutez un bar à cocktails à votre réception, avec ou sans alcool.",
    homeCta: "Découvrir le bar",
  },
  custom: {
    eyebrow: "Sur mesure",
    title: "Création de menu sur mesure",
    intro: "Vous avez une envie particulière ? Weya Privé peut également créer un menu personnalisé selon :",
    criteria: [
      "votre événement",
      "vos goûts",
      "vos allergies et restrictions alimentaires",
      "la saison",
      "votre budget",
      "le nombre de convives",
      "le lieu de réception",
    ],
    note: "Menu personnalisé sur devis.",
    cta: "Demander un devis",
    selectLabel: "Création de menu sur mesure (sur devis)",
    image: "/images/experiences/sur-mesure.jpg",
  },
  about: {
    eyebrow: "Le Chef",
    title: "L'excellence culinaire",
    subtitle: "Une passion, un art, une expérience",
    story:
      "Depuis toute petite, j'avais un rêve : devenir styliste et mannequin. Un rêve que j'avais commencé à toucher du doigt... jusqu'au jour où la vie m'a appelée ailleurs.\n\nEn 2010, à seulement 16 ans, j'ai fait le choix fort de mettre mes ambitions entre parenthèses pour prendre soin de mes parents. C'est à ce moment-là que j'ai découvert une autre passion : la cuisine.\n\nJe voulais m'inscrire dans une école culinaire, mais il n'y avait plus de place. Je me suis alors tournée vers le service en salle, tout en poursuivant un apprentissage sur le terrain.\n\nJ'ai ensuite décroché mon premier CDI et travaillé dans différentes maisons. La cuisine continuait à m'appeler... mais je manquais de temps pour m'y consacrer pleinement.",
    valuesTitle: "Nos valeurs",
    values: [
      {
        title: "Raffinement",
        description:
          "Chaque plat est une œuvre d'art culinaire, pensée dans les moindres détails pour émerveiller vos sens.",
      },
      {
        title: "Authenticité",
        description:
          "Des saveurs du monde entier, préparées avec des techniques traditionnelles et des ingrédients d'exception.",
      },
      {
        title: "Convivialité",
        description: "Créer des moments de partage uniques autour de la table, dans l'intimité de votre foyer.",
      },
    ],
  },
  ctaBand: {
    title: "Une occasion à célébrer ?",
    description: "Parlez-nous de votre projet, nous imaginons ensemble l'expérience qui vous ressemble.",
    cta: "Réserver une expérience",
  },
  booking: {
    eyebrow: "Réservation",
    title: "Réservez votre expérience",
    subtitle: "Remplissez ce formulaire, nous vous confirmons la disponibilité sous 24 h.",
    form: {
      name: "Nom complet",
      namePlaceholder: "Votre nom complet",
      email: "Email",
      emailPlaceholder: "votre@email.com",
      phone: "Téléphone",
      phonePlaceholder: "06 12 34 56 78",
      date: "Date souhaitée",
      location: "Lieu de l'événement",
      locationPlaceholder: "Adresse complète de l'événement",
      guests: "Nombre de convives",
      guestsPlaceholder: "Nombre de convives",
      guestsHintDefault: "Indiquez le nombre de convives estimé pour votre événement.",
      formula: "Expérience souhaitée",
      formulaPlaceholder: "Sélectionnez votre expérience",
      groupExperiences: "Expériences",
      groupBar: "Bar à cocktails",
      groupCustom: "Sur mesure",
      options: "Options",
      message: "Détails et demandes spéciales",
      messagePlaceholder: "Allergies, préférences alimentaires, occasion, demandes particulières...",
      submit: "Envoyer ma demande",
      submitting: "Envoi en cours...",
      required: "Champs obligatoires",
      datePlaceholder: "Choisir une date",
      datesWarning: "Les dates barrées sont déjà réservées.",
    },
    errors: {
      requiredFields: "Veuillez remplir tous les champs obligatoires.",
      dateUnavailable: "Cette date n'est pas disponible. Veuillez choisir une autre date.",
      dateNoLongerAvailable: "La date sélectionnée n'est plus disponible.",
      invalidGuests: "Veuillez indiquer un nombre de convives valide.",
      invalidSelection: "Sélection invalide.",
      minGuests: (n: number) => `Cette formule nécessite au minimum ${n} convives.`,
      generic: "Une erreur est survenue. Veuillez réessayer.",
    },
  },
  travel: {
    eyebrow: "Déplacement & logistique",
    title: "Nous venons jusqu'à vous",
    intro:
      "Chez Weya Privé, chaque prestation est réalisée directement sur votre lieu de réception. Afin de couvrir le temps de trajet, le transport, l'essence et la logistique nécessaire au déplacement du matériel professionnel, des frais de déplacement peuvent s'appliquer.",
    ratesTitle: "Tarifs de déplacement",
    distanceLabel: "Distance",
    feeLabel: "Frais",
    rates: [
      { distance: "0 à 15 km", fee: "Offert" },
      { distance: "15 à 30 km", fee: "+20 €" },
      { distance: "30 à 50 km", fee: "+40 €" },
      { distance: "50 à 75 km", fee: "+60 €" },
      { distance: "75 à 100 km", fee: "+80 €" },
      { distance: "100 à 150 km", fee: "+120 €" },
      { distance: "150 à 250 km", fee: "Sur devis" },
    ],
    notes: [
      {
        title: "Au-delà de l'Île-de-France",
        text: "Les déplacements hors Île-de-France sont étudiés sur devis selon la destination, la durée du trajet et la logistique nécessaire.",
      },
      {
        title: "Péages & stationnement",
        text: "Les frais de péage et de stationnement nécessaires à la prestation peuvent être facturés en supplément, sur la base des frais réellement engagés.",
      },
      {
        title: "Transport de matériel",
        text: "Pour les prestations nécessitant le transport d'un volume important de matériel professionnel, une participation logistique complémentaire peut être appliquée et sera indiquée avant validation du devis.",
      },
    ],
    guarantee:
      "Aucun frais supplémentaire ne sera appliqué sans avoir été communiqué au client avant confirmation de la prestation.",
    formHint: "Déplacement offert jusqu'à 15 km, puis selon la distance (communiqué avant confirmation).",
    formHintLink: "Voir le barème",
  },
  contact: {
    eyebrow: "Contact",
    title: "Parlons de votre projet",
    subtitle: "Une question, une envie particulière ? Nous vous répondons rapidement.",
    emailLabel: "Email",
    phoneLabel: "Téléphone",
    instagramLabel: "Instagram",
    coverageLabel: "Zone d'intervention",
    coverage: "Île-de-France · Déplacement offert jusqu'à 15 km · Hors région sur devis",
    email: "sarahweya@yahoo.fr",
    phone: "06 52 40 49 69",
    instagram: "@weyaaa",
    instagramUrl: "https://instagram.com/weyaaa",
    cta: "Faire une demande de réservation",
  },
  footer: {
    tagline: "Chef privé à domicile · Île-de-France",
    navTitle: "Navigation",
    contactTitle: "Contact",
    rights: "Tous droits réservés.",
  },
}

export type SiteContent = typeof fr

const en: SiteContent = {
  nav: {
    home: "Home",
    experiences: "Experiences",
    bar: "Cocktail bar",
    chef: "The Chef",
    contact: "Contact",
    booking: "Book",
    menu: "Menu",
    close: "Close",
  },
  hero: {
    eyebrow: "Private chef · Paris region",
    title: "Weya Privé",
    tagline: "Culinary art in your home",
    description:
      "Tailor-made gastronomic experiences, created and served in your home for private dinners, receptions and special occasions.",
    primaryCta: "Book",
    secondaryCta: "Our experiences",
  },
  chefIntro: {
    eyebrow: "Your chef",
    title: "A passion turned into the art of hosting",
    excerpt:
      "After years front-of-house and in the kitchens of various establishments, our chef turned her passion into her craft: creating refined, generous moments around your table, in your home.",
    cta: "Read her story",
  },
  steps: {
    eyebrow: "It's simple",
    title: "Your experience in three steps",
    items: [
      {
        title: "Choose your experience",
        description: "Tasting menu, brunch, cocktail reception, cocktail bar or a tailor-made creation.",
      },
      {
        title: "Send your request",
        description: "Tell us the date, location and number of guests. We get back to you within 24 hours.",
      },
      {
        title: "Enjoy",
        description: "The chef takes care of everything, from preparation to plating. You enjoy your guests.",
      },
    ],
  },
  why: {
    eyebrow: "Why Weya Privé",
    title: "A different way to host",
    items: [
      { title: "Tailor-made", description: "Every menu adapts to your tastes, the season and your dietary restrictions." },
      { title: "In your home", description: "The comfort of your own space, without the hassle of organising." },
      { title: "Exceptional produce", description: "Carefully chosen ingredients, prepared with rigour." },
      { title: "A complete experience", description: "Preparation, plating and support throughout the service." },
    ],
  },
  experiencesPage: {
    eyebrow: "Our experiences",
    title: "Menus designed for every occasion",
    subtitle:
      "Private dinner, brunch, reception or wedding: every experience is prepared and plated in your home by the chef.",
    previewCta: "See details",
    allCta: "All our experiences",
    bookCta: "Book this experience",
    quoteCta: "Request a quote",
    optionPrefix: "Option",
  },
  experiences: [
    {
      slug: "degustation",
      title: "Tasting Menu",
      priceLabel: "€150 / person",
      price: 150,
      description: "A multi-course gastronomic experience, ideal for a private dinner or a special occasion.",
      includesLabel: "Includes:",
      includes: [
        "Welcome cocktail",
        "Amuse-bouche",
        "Starter",
        "Main course",
        "Dessert",
        "Preparation and plating",
        "Can be adapted to your dietary preferences",
      ],
      option: {
        label: "Food & Wine Pairing",
        price: 45,
        priceLabel: "+€45 / person",
        detail: "3 carefully selected glasses to accompany the menu.",
      },
      minGuests: 4,
      minGuestsLabel: "From 4 guests.",
      image: "/images/experiences/degustation.jpg",
    },
    {
      slug: "signature",
      title: "Signature Experience",
      priceLabel: "€220 / person",
      price: 220,
      description:
        "Our most immersive gastronomic experience. An eight-course menu designed as a true culinary journey.",
      includesLabel: "Includes:",
      includes: [
        "Glass of Champagne on arrival",
        "Amuse-bouche",
        "Two starters",
        "Two main courses",
        "Two sweet creations",
        "Petits fours / sweet finale depending on the menu",
        "Gastronomic plating",
        "Service and hosting of the experience",
      ],
      option: {
        label: "Food & Wine Pairing",
        price: 80,
        priceLabel: "+€80 / person",
        detail: "5 carefully selected glasses to accompany each course of the menu.",
      },
      minGuests: 4,
      minGuestsLabel: "From 4 guests.",
      image: "/images/experiences/signature.jpg",
    },
    {
      slug: "cocktail-dinatoire",
      title: "Cocktail Reception",
      priceLabel: "€100 / person",
      price: 100,
      description: "An elegant, convivial reception, designed to welcome your guests differently.",
      includesLabel: "The package includes:",
      includes: [
        "House cocktail",
        "Mocktails",
        "Fresh juices",
        "Verrines",
        "Canapés",
        "Mini skewers",
        "Puff pastries",
        "Assorted savoury bites",
        "Selection of sweets",
        "Set-up and presentation",
      ],
      note: "Ideal for birthdays, private receptions, corporate events and evenings with friends.",
      minGuests: 10,
      minGuestsLabel: "From 10 guests.",
      image: "/images/experiences/cocktail-dinatoire.jpg",
    },
    {
      slug: "mariage",
      title: "Wedding Menu",
      priceLabel: "From €250 / person",
      price: 250,
      description:
        "For your wedding, Weya Privé creates a tailor-made gastronomic experience, from the welcome to dessert.",
      includesLabel: "The service may include:",
      includes: [
        "Amuse-bouches",
        "Starters",
        "Main courses",
        "Cheeses",
        "Dessert",
        "Wedding cake",
        "Sweet bites",
        "Plating",
        "Service organisation",
      ],
      note:
        "Every wedding is unique, so a preliminary meeting lets us define the menu, number of guests, service and logistics precisely.",
      minGuests: 1,
      minGuestsLabel: "Personalised quote required.",
      quoteOnly: true,
      image: "/images/experiences/mariage.jpg",
    },
    {
      slug: "brunch-signature",
      title: "Signature Brunch",
      priceLabel: "€120 / person",
      price: 120,
      description: "A generous, refined brunch designed as a true reception.",
      includesLabel: "Includes in particular:",
      includes: [
        "Coffee, tea and hot chocolate",
        "Fresh and detox juices",
        "Viennoiseries",
        "Savoury dishes",
        "Eggs",
        "Crudités and fresh vegetables",
        "Charcuterie & cheeses",
        "Fresh fruit",
        "Sweet selection",
        "Cocktails",
      ],
      note: "3 cocktails of your choice included.",
      minGuests: 8,
      minGuestsLabel: "From 8 guests.",
      image: "/images/experiences/brunch-signature.jpg",
    },
    {
      slug: "brunch-traditionnel",
      title: "Traditional Brunch",
      priceLabel: "€65 / person",
      price: 65,
      description: "The essentials of a generous brunch in a convivial spirit.",
      includesLabel: "Includes:",
      includes: [
        "Coffee and tea",
        "Hot chocolate",
        "Fresh juices",
        "Viennoiseries",
        "Eggs cooked to order",
        "Charcuterie & cheeses",
        "Fresh fruit",
        "Sweet selection",
      ],
      minGuests: 8,
      minGuestsLabel: "From 8 guests.",
      image: "/images/experiences/brunch-traditionnel.jpg",
    },
  ],
  bar: {
    eyebrow: "Cocktail bar",
    title: "A cocktail bar in your home",
    subtitle:
      "A bartender, house creations and a professional cocktail experience for your receptions and events.",
    perPerson: "/ person",
    formulas: [
      {
        slug: "bar-decouverte",
        name: "Discovery Package",
        price: 50,
        priceLabel: "€50 / person",
        duration: "2 hours",
        includes: ["2 cocktails", "1 mocktail"],
        image: "/images/bar/decouverte.jpg",
      },
      {
        slug: "bar-plaisir",
        name: "Pleasure Package",
        price: 80,
        priceLabel: "€80 / person",
        duration: "2.5 hours",
        includes: ["2 cocktails", "2 mocktails"],
        image: "/images/bar/plaisir.jpg",
      },
      {
        slug: "bar-premium",
        name: "Premium Package",
        price: 150,
        priceLabel: "€150 / person",
        duration: "4 hours",
        includes: ["4 cocktails", "2 mocktails", "Full cocktail experience"],
        image: "/images/bar/premium.jpg",
      },
      {
        slug: "bar-sans-alcool",
        name: "Alcohol-Free Package",
        price: 60,
        priceLabel: "€60 / person",
        duration: "3 hours",
        includes: ["Creative mocktails", "Unlimited soft drinks"],
        image: "/images/bar/sans-alcool.jpg",
      },
    ],
    option: {
      label: "Premium glassware option",
      price: 5,
      priceLabel: "+€5 / person",
      detail: "High-end glassware included.",
    },
    minGuests: 20,
    minGuestsLabel: "Cocktail bar: minimum 20 guests.",
    bookCta: "Book the bar",
    homeTeaser: "Add a cocktail bar to your reception, with or without alcohol.",
    homeCta: "Discover the bar",
  },
  custom: {
    eyebrow: "Tailor-made",
    title: "Tailor-made menu creation",
    intro: "Have something particular in mind? Weya Privé can also create a personalised menu based on:",
    criteria: [
      "your event",
      "your tastes",
      "your allergies and dietary restrictions",
      "the season",
      "your budget",
      "the number of guests",
      "the venue",
    ],
    note: "Personalised menu on quotation.",
    cta: "Request a quote",
    selectLabel: "Tailor-made menu (on quotation)",
    image: "/images/experiences/sur-mesure.jpg",
  },
  about: {
    eyebrow: "The Chef",
    title: "Culinary excellence",
    subtitle: "A passion, an art, an experience",
    story:
      "Since I was very young, I had a dream: to become a stylist and model. A dream I had started to grasp... until the day life called me elsewhere.\n\nIn 2010, at just 16, I made the brave choice to put my ambitions on hold to care for my parents. That's when I discovered another passion: cooking.\n\nI wanted to enroll in a culinary school, but there were no spaces left. So I turned to front-of-house service while continuing to learn on the job.\n\nI then landed my first permanent position and worked in different establishments. The kitchen kept calling me... but I lacked the time to devote myself to it fully.",
    valuesTitle: "Our values",
    values: [
      {
        title: "Refinement",
        description: "Every dish is a culinary work of art, designed in every detail to amaze your senses.",
      },
      {
        title: "Authenticity",
        description:
          "Flavors from around the world, prepared with traditional techniques and exceptional ingredients.",
      },
      {
        title: "Conviviality",
        description: "Creating unique sharing moments around the table, in the intimacy of your home.",
      },
    ],
  },
  ctaBand: {
    title: "An occasion to celebrate?",
    description: "Tell us about your project and together we'll create the experience that suits you.",
    cta: "Book an experience",
  },
  booking: {
    eyebrow: "Booking",
    title: "Book your experience",
    subtitle: "Fill in this form and we'll confirm availability within 24 hours.",
    form: {
      name: "Full name",
      namePlaceholder: "Your full name",
      email: "Email",
      emailPlaceholder: "your@email.com",
      phone: "Phone",
      phonePlaceholder: "+33 6 12 34 56 78",
      date: "Desired date",
      location: "Event location",
      locationPlaceholder: "Full address of the event",
      guests: "Number of guests",
      guestsPlaceholder: "Number of guests",
      guestsHintDefault: "Enter your estimated guest count for the event.",
      formula: "Desired experience",
      formulaPlaceholder: "Choose your experience",
      groupExperiences: "Experiences",
      groupBar: "Cocktail bar",
      groupCustom: "Tailor-made",
      options: "Options",
      message: "Details and special requests",
      messagePlaceholder: "Allergies, dietary preferences, occasion, special requests...",
      submit: "Send my request",
      submitting: "Sending...",
      required: "Required fields",
      datePlaceholder: "Choose a date",
      datesWarning: "Crossed-out dates are already booked.",
    },
    errors: {
      requiredFields: "Please fill in all required fields.",
      dateUnavailable: "This date is not available. Please choose another date.",
      dateNoLongerAvailable: "The selected date is no longer available.",
      invalidGuests: "Please provide a valid guest count.",
      invalidSelection: "Invalid selection.",
      minGuests: (n: number) => `This package requires at least ${n} guests.`,
      generic: "An error occurred. Please try again.",
    },
  },
  travel: {
    eyebrow: "Travel & logistics",
    title: "We come to you",
    intro:
      "At Weya Privé, every service takes place directly at your venue. To cover travel time, transport, fuel and the logistics of moving professional equipment, travel fees may apply.",
    ratesTitle: "Travel fees",
    distanceLabel: "Distance",
    feeLabel: "Fee",
    rates: [
      { distance: "0 to 15 km", fee: "Free" },
      { distance: "15 to 30 km", fee: "+€20" },
      { distance: "30 to 50 km", fee: "+€40" },
      { distance: "50 to 75 km", fee: "+€60" },
      { distance: "75 to 100 km", fee: "+€80" },
      { distance: "100 to 150 km", fee: "+€120" },
      { distance: "150 to 250 km", fee: "On quotation" },
    ],
    notes: [
      {
        title: "Beyond the Paris region",
        text: "Travel outside the Île-de-France region is quoted individually based on the destination, travel time and logistics required.",
      },
      {
        title: "Tolls & parking",
        text: "Toll and parking costs required for the service may be charged in addition, based on the actual costs incurred.",
      },
      {
        title: "Equipment transport",
        text: "For services requiring a large volume of professional equipment to be transported, an additional logistics contribution may apply and will be stated before the quote is approved.",
      },
    ],
    guarantee: "No additional fee will be applied without being communicated to the client before the service is confirmed.",
    formHint: "Travel is free up to 15 km, then based on distance (stated before confirmation).",
    formHintLink: "See the rates",
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's talk about your project",
    subtitle: "A question or a special request? We'll get back to you quickly.",
    emailLabel: "Email",
    phoneLabel: "Phone",
    instagramLabel: "Instagram",
    coverageLabel: "Service area",
    coverage: "Paris region · Free travel up to 15 km · Outside the region on quotation",
    email: "sarahweya@yahoo.fr",
    phone: "06 52 40 49 69",
    instagram: "@weyaaa",
    instagramUrl: "https://instagram.com/weyaaa",
    cta: "Send a booking request",
  },
  footer: {
    tagline: "Private chef at home · Paris region",
    navTitle: "Navigation",
    contactTitle: "Contact",
    rights: "All rights reserved.",
  },
}

export const content: Record<Lang, SiteContent> = { fr, en }
