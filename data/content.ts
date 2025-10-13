export const content = {
  fr: {
    nav: {
      home: "Accueil",
      about: "Chef",
      menus: "Menus",
      cocktails: "Bar",
      booking: "Réserver",
      contact: "Contact",
    },
    hero: {
      title: "WEYA PRIVÉ",
      tagline: "L'Art Culinaire à Votre Domicile",
      description:
        "Découvrez une expérience gastronomique unique avec notre chef privé. Des saveurs authentiques, un service raffiné et des moments d'exception créés spécialement pour vous.",
      cta: "Découvrir nos Menus",
    },
    about: {
      title: "L'Excellence Culinaire",
      subtitle: "Une Passion, Un Art, Une Expérience",
      story:
        "Depuis tout petit, j'avais un rêve : devenir styliste et modèle. Un rêve que j'ai commencé à toucher du doigt... jusqu'au jour où la vie m'a appelé ailleurs. En 2010, à seulement 16 ans, j'ai fait le choix de mettre mes ambitions entre parenthèses pour prendre soin de mes parents. C'est à ce moment là que j'ai découvert une autre passion : la cuisine.",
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
    menus: {
      title: "Nos Créations Culinaires",
      subtitle: "Des menus signature conçus pour sublimer vos moments d'exception",
      brunch: {
        title: "Brunch Cocktail",
        price: "65€",
        description: "Une expérience brunch complète avec cocktails",
        note: "Minimum 6 personnes • +25€ à +40€/personne selon options",
        image: "/images/brunch/brunch-carpaccio.jpg",
        items: [
          {
            name: "Boissons Chaudes",
            description: "Café, thé, chocolat chaud artisanal",
          },
          {
            name: "Jus Détox & Pressés",
            description: "Jus frais de fruits et légumes, boissons détoxifiantes",
          },
          {
            name: "Viennoiseries Artisanales",
            description: "Croissants, pains au chocolat, brioches fraîchement préparés",
          },
          {
            name: "Plateau de Légumes Frais",
            description: "Sélection de crudités de saison avec sauces maison",
          },
          {
            name: "Partie Sucrée",
            description: "Desserts gourmands et pâtisseries",
          },
          {
            name: "Partie Chaude",
            description: "Plats chauds réconfortants du brunch",
          },
          {
            name: "Planche Charcuterie & Fromages",
            description: "Sélection artisanale de charcuteries et fromages affinés",
          },
          {
            name: "3 Cocktails au Choix",
            description: "Sélection parmi notre carte de cocktails signature",
          },
        ],
      },
      brunchSimple: {
        title: "Brunch Traditionnel",
        price: "120€",
        description: "L'art du brunch à la française",
        note: "Minimum 6 personnes",
        image: "/images/brunch/brunch-tapioca.jpg",
        items: [
          {
            name: "Boissons Chaudes",
            description: "Café de spécialité, thés sélectionnés, chocolat chaud",
          },
          {
            name: "Jus Frais",
            description: "Jus d'orange pressé, jus de saison",
          },
          {
            name: "Viennoiseries",
            description: "Assortiment de viennoiseries artisanales",
          },
          {
            name: "Œufs à la Demande",
            description: "Brouillés, pochés ou en omelette selon vos préférences",
          },
          {
            name: "Charcuterie & Fromages",
            description: "Plateau de charcuteries et fromages français",
          },
          {
            name: "Fruits Frais",
            description: "Salade de fruits de saison",
          },
          {
            name: "3 Cocktails au Choix",
            description: "À sélectionner directement sur notre carte de cocktails",
          },
        ],
      },
      menu50: {
        title: "Menu Dégustation",
        price: "150€",
        description: "Cocktail d'accueil inclus",
        image: "/gourmet-plating.jpg",
        items: [
          {
            name: "Amuse-bouche",
            description: "Beignet croustillant de parmesan, coulis de tomate au basilic",
          },
          {
            name: "Entrée",
            description: "Carpaccio de dorade royale, éclats de boudin noir, huile d'ail confit, piment d'Espelette",
          },
          {
            name: "Plat",
            description:
              "Souris d'agneau confite aux herbes, pommes de terre grenailles fondantes, légumes glacés de saison",
          },
          {
            name: "Dessert",
            description: "Pavlova aux fruits frais, crème légère à la vanille",
          },
          {
            name: "Accord mets & vins (option)",
            description: "3 verres soigneusement sélectionnés — supplément +60€/personne",
          },
        ],
      },
      cocktailDinner: {
        title: "Cocktail Dînatoire",
        price: "100€",
        description: "Sélection élégante en format dînatoire",
        note: "Minimum 20 personnes",
        image: "/luxury-fine-dining.jpg",
        items: [
          { name: "Boissons", description: "Cocktail maison, mocktails, jus frais" },
          { name: "Bouchées salées", description: "Verrines, canapés, mini brochettes, feuilletés" },
          { name: "Douceurs", description: "Mini pavlovas, panna cotta, tartelettes, madeleines, brownie" },
        ],
      },
      menu120: {
        title: "Menu Expérience Signature",
        price: "220€",
        description: "Un voyage gastronomique en huit temps",
        highlight: true,
        image: "/luxury-gourmet-meal.png",
        items: [
          {
            name: "Accueil",
            description: "Coupe de Champagne à l'accueil",
          },
          {
            name: "Amuse-bouche",
            description: "Beignets de parmesan, sauce tomate",
          },
          {
            name: "Entrée 1",
            description: "Carpaccio de dorade, boudin noir, huile à l'ail, piment d'Espelette",
          },
          {
            name: "Entrée 2",
            description: "Œuf parfait, crème de champignons, éclats de noisettes & pousses vertes",
          },
          {
            name: "Plat 1",
            description: "Gambas rôties, risotto de fregola, bisque parfumée",
          },
          {
            name: "Plat 2",
            description: "Canard rôti, purée de patates douces & jus de viande",
          },
          {
            name: "Dessert 1",
            description: "Tapioca coco façon crème brûlée",
          },
          {
            name: "Dessert 2",
            description: "Tarte au citron revisitée, fruits rouges frais",
          },
          {
            name: "Option Accords Mets & Vins",
            description: "5 verres soigneusement sélectionnés — supplément +100€/personne",
          },
        ],
      },
      wedding: {
        title: "Menu de Mariage",
        price: "250€",
        description: "Signature gastronomique pour célébrer votre union",
        note: "Selon sélection et nombre de services",
        image: "/gourmet-dish.png",
        items: [
          {
            name: "Mise en bouche",
            description: "Éclat de thon rouge mariné au sésame noir, gel de mangue & coriandre fraîche",
          },
          {
            name: "Mise en bouche",
            description: "Velouté glacé de petits pois, espuma de coco & huile de truffe blanche",
          },
          {
            name: "Entrée",
            description: "Ceviche de daurade royale, perles de grenade & note de yuzu",
          },
          {
            name: "Entrée",
            description: "Carpaccio de betterave chioggia, chèvre frais crémeux & crumble de noisette caramélisée",
          },
          {
            name: "Plat",
            description: "Filet de volaille fermière, sauce miso-gingembre, déclinaison de légumes de saison",
          },
          {
            name: "Plat",
            description: "Pavé de bar rôti, purée de patate douce au lait de coco & émulsion citronnelle",
          },
          {
            name: "Fromages",
            description: "Sélection affinée : comté 24 mois, brie truffé & bleu d'Auvergne",
          },
          {
            name: "Fromages",
            description: "Pain aux noix, fruits secs & chutney de figues",
          },
          {
            name: "Dessert",
            description:
              "Wedding cake aérien : génoise légère, crème mascarpone à la vanille de Madagascar, fruits rouges frais",
          },
          {
            name: "Dessert",
            description: "Mini pavlovas aux fruits exotiques",
          },
          {
            name: "Dessert",
            description: "Sorbet basilic-citron en rafraîchissement",
          },
        ],
      },
      wineOptions: {
        title: "Accords Mets & Cocktails",
        description: "Sublimez vos plats avec nos accords parfaits",
        price: "30€ à 50€",
        note: "par personne selon la sélection",
      },
    },
    cocktails: {
      title: "Bar à Cocktails Ambulant",
      subtitle: "Une expérience cocktail professionnelle pour vos événements d'exception",
      note: "Déplacement hors Île-de-France : +60%",
      formulas: [
        {
          name: "Formule Découverte",
          description: "2 cocktails + 1 mocktail pour une expérience équilibrée",
          duration: "2h",
          price: "50€",
          image: "/images/cocktails/cocktail-assortment.jpg",
        },
        {
          name: "Formule Plaisir",
          description: "2 cocktails + 2 mocktails pour plus de diversité",
          duration: "2h30",
          price: "80€",
          popular: true,
          image: "/images/cocktails/cocktail-rose.jpg",
        },
        {
          name: "Formule Premium",
          description: "4 cocktails + 2 mocktails pour une expérience complète",
          duration: "4h",
          price: "150€",
          image: "/images/cocktails/cocktail-passion.jpg",
        },
        {
          name: "Sans Alcool",
          description: "Mocktails créatifs et softs illimités pour tous les goûts",
          duration: "2h",
          price: "60€",
          image: "/images/cocktails/cocktail-agrumes.jpg",
        },
      ],
    },
    booking: {
      title: "Réservation",
      subtitle: "Créons ensemble votre expérience culinaire sur mesure",
      form: {
        date: "Date souhaitée",
        location: "Lieu de l'événement",
        guests: "Nombre d'invités",
        formula: "Formule choisie",
        message: "Détails et demandes spéciales",
        submit: "Réserver Mon Expérience",
      },
      formulas: [
        "Brunch Cocktail 65€",
        "Brunch Traditionnel 120€",
        "Menu Dégustation 150€",
        "Menu Expérience Signature 220€",
        "Menu de Mariage 250€",
        "Cocktail Dînatoire 100€",
        "Bar Découverte 50€",
        "Bar Plaisir 80€",
        "Bar Premium 150€",
        "Bar Sans Alcool 60€",
        "Accords Mets & Cocktails 30-50€",
      ],
    },
    contact: {
      title: "Nous Contacter",
      subtitle: "Plusieurs moyens de nous joindre pour concrétiser votre projet culinaire",
      coverage: "Île-de-France • Déplacements possibles hors région (+60%)",
      email: "sarahweya@yahoo.fr",
      phone: "06 52 40 49 69",
      instagram: "@weyaaa",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "Chef",
      menus: "Menus",
      cocktails: "Bar",
      booking: "Book",
      contact: "Contact",
    },
    hero: {
      title: "WEYA PRIVÉ",
      tagline: "Culinary Art at Your Home",
      description:
        "Discover a unique gastronomic experience with our private chef. Authentic flavors, refined service and exceptional moments created especially for you.",
      cta: "Discover our Menus",
    },
    about: {
      title: "Culinary Excellence",
      subtitle: "A Passion, An Art, An Experience",
      story:
        "Since I was little, I had a dream: to become a stylist and model. A dream I started to touch... until the day life called me elsewhere. In 2010, at only 16, I chose to put my ambitions on hold to take care of my parents. That's when I discovered another passion: cooking.",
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
    menus: {
      title: "Our Culinary Creations",
      subtitle: "Signature menus designed to enhance your exceptional moments",
      brunch: {
        title: "Cocktail Brunch",
        price: "€65",
        description: "A complete brunch experience with cocktails",
        note: "Minimum 6 people • +€25 to +€40/person depending on options",
        image: "/images/brunch/brunch-carpaccio.jpg",
        items: [
          {
            name: "Hot Beverages",
            description: "Coffee, tea, artisanal hot chocolate",
          },
          {
            name: "Detox & Fresh Juices",
            description: "Fresh fruit and vegetable juices, detox drinks",
          },
          {
            name: "Artisanal Pastries",
            description: "Croissants, pain au chocolat, freshly prepared brioches",
          },
          {
            name: "Fresh Vegetable Platter",
            description: "Selection of seasonal raw vegetables with homemade sauces",
          },
          {
            name: "Sweet Section",
            description: "Gourmet desserts and pastries",
          },
          {
            name: "Hot Section",
            description: "Comforting hot brunch dishes",
          },
          {
            name: "Charcuterie & Cheese Board",
            description: "Artisanal selection of charcuterie and aged cheeses",
          },
          {
            name: "3 Cocktails of Choice",
            description: "Selection from our signature cocktail menu",
          },
        ],
      },
      brunchSimple: {
        title: "Traditional Brunch",
        price: "€120",
        description: "The art of French brunch",
        note: "Minimum 6 people",
        image: "/images/brunch/brunch-tapioca.jpg",
        items: [
          {
            name: "Hot Beverages",
            description: "Specialty coffee, selected teas, hot chocolate",
          },
          {
            name: "Fresh Juices",
            description: "Fresh orange juice, seasonal juices",
          },
          {
            name: "Pastries",
            description: "Assortment of artisanal pastries",
          },
          {
            name: "Eggs to Order",
            description: "Scrambled, poached or omelet according to your preferences",
          },
          {
            name: "Charcuterie & Cheese",
            description: "Platter of French charcuterie and cheeses",
          },
          {
            name: "Fresh Fruits",
            description: "Seasonal fruit salad",
          },
          {
            name: "3 Cocktails of Choice",
            description: "Select directly from our cocktail menu",
          },
        ],
      },
      menu50: {
        title: "Tasting Menu",
        price: "€150",
        description: "Welcome cocktail included",
        image: "/gourmet-plating.jpg",
        items: [
          {
            name: "Amuse-bouche",
            description: "Crispy parmesan fritter, basil tomato coulis",
          },
          {
            name: "Starter",
            description: "Royal sea bream carpaccio, black pudding crumble, confit garlic oil, Espelette pepper",
          },
          {
            name: "Main Course",
            description: "Herb-braised lamb shank, fondant baby potatoes, seasonal glazed vegetables",
          },
          {
            name: "Dessert",
            description: "Fresh fruit pavlova, light vanilla cream",
          },
          {
            name: "Wine Pairing (optional)",
            description: "3 curated glasses — supplement +€60/person",
          },
        ],
      },
      cocktailDinner: {
        title: "Cocktail Dinner",
        price: "€100",
        description: "Elegant dinner-style cocktail selection",
        note: "Minimum 20 people",
        image: "/luxury-fine-dining.jpg",
        items: [
          { name: "Drinks", description: "House cocktail, mocktails, fresh juices" },
          { name: "Savory bites", description: "Verrines, canapés, mini skewers, puff pastries" },
          { name: "Sweets", description: "Mini pavlovas, panna cotta, tartlets, madeleines, brownie" },
        ],
      },
      menu120: {
        title: "Signature Experience Menu",
        price: "€220",
        description: "An eight-course gastronomic journey",
        highlight: true,
        image: "/luxury-gourmet-meal.png",
        items: [
          {
            name: "Welcome",
            description: "Champagne on arrival",
          },
          {
            name: "Amuse-bouche",
            description: "Parmesan fritters, tomato sauce",
          },
          {
            name: "Starter 1",
            description: "Sea bream carpaccio, black pudding, garlic oil, Espelette pepper",
          },
          {
            name: "Starter 2",
            description: "Perfect egg, mushroom cream, hazelnut shards and baby greens",
          },
          {
            name: "Main Course 1",
            description: "Roasted prawns, fregola risotto, aromatic bisque",
          },
          {
            name: "Main Course 2",
            description: "Roasted duck, sweet potato purée and rich jus",
          },
          {
            name: "Dessert 1",
            description: "Coconut tapioca in crème brûlée style",
          },
          {
            name: "Dessert 2",
            description: "Revisited lemon tart, fresh red berries",
          },
          {
            name: "Wine Pairing Option",
            description: "5 curated glasses — supplement +€100/person",
          },
        ],
      },
      wedding: {
        title: "Wedding Menu",
        price: "€250",
        description: "Gastronomic signature to celebrate your union",
        note: "Depending on selection and number of courses",
        image: "/gourmet-dish.png",
        items: [
          {
            name: "Appetizer",
            description: "Red tuna morsel marinated in black sesame, mango gel and fresh coriander",
          },
          {
            name: "Appetizer",
            description: "Chilled pea velouté, coconut espuma and white truffle oil",
          },
          {
            name: "Starter",
            description: "Royal sea bream ceviche, pomegranate pearls and hint of yuzu",
          },
          {
            name: "Starter",
            description: "Chioggia beet carpaccio, creamy fresh goat cheese and caramelized hazelnut crumble",
          },
          {
            name: "Main Course",
            description: "Free-range chicken fillet, miso-ginger sauce, seasonal vegetables medley",
          },
          {
            name: "Main Course",
            description: "Roasted sea bass loin, coconut sweet potato purée and lemongrass emulsion",
          },
          {
            name: "Cheese",
            description: "Aged selection: 24-month Comté, truffled Brie and Bleu d'Auvergne",
          },
          {
            name: "Cheese",
            description: "Walnut bread, dried fruits and fig chutney",
          },
          {
            name: "Dessert",
            description:
              "Airy wedding cake: light sponge, Madagascar vanilla mascarpone cream, fresh red berries",
          },
          {
            name: "Dessert",
            description: "Mini pavlovas with exotic fruits",
          },
          {
            name: "Dessert",
            description: "Refreshing basil-lemon sorbet",
          },
        ],
      },
      wineOptions: {
        title: "Food & Cocktail Pairings",
        description: "Enhance your dishes with our perfect pairings",
        price: "€30 to €50",
        note: "per person depending on selection",
      },
    },
    cocktails: {
      title: "Mobile Cocktail Bar",
      subtitle: "A professional cocktail experience for your exceptional events",
      note: "Travel outside Île-de-France: +60%",
      formulas: [
        {
          name: "Discovery Formula",
          description: "2 cocktails + 1 mocktail for a balanced experience",
          duration: "2h",
          price: "€50",
          image: "/images/cocktails/cocktail-assortment.jpg",
        },
        {
          name: "Pleasure Formula",
          description: "2 cocktails + 2 mocktails for more diversity",
          duration: "2h30",
          price: "€80",
          popular: true,
          image: "/images/cocktails/cocktail-rose.jpg",
        },
        {
          name: "Premium Formula",
          description: "4 cocktails + 2 mocktails for a complete experience",
          duration: "4h",
          price: "€150",
          image: "/images/cocktails/cocktail-passion.jpg",
        },
        {
          name: "Alcohol-free",
          description: "Creative mocktails and softs unlimited for all tastes",
          duration: "2h",
          price: "€60",
          image: "/images/cocktails/cocktail-agrumes.jpg",
        },
      ],
    },
    booking: {
      title: "Booking",
      subtitle: "Let's create your custom culinary experience together",
      form: {
        date: "Desired date",
        location: "Event location",
        guests: "Number of guests",
        formula: "Chosen formula",
        message: "Details and special requests",
        submit: "Book My Experience",
      },
      formulas: [
        "Cocktail Brunch €65",
        "Traditional Brunch €120",
        "Tasting Menu €150",
        "Signature Experience Menu €220",
        "Wedding Menu €250",
        "Cocktail Dinner €100",
        "Discovery Bar €50",
        "Pleasure Bar €80",
        "Premium Bar €150",
        "Alcohol-free Bar €60",
        "Food & Cocktail Pairings €30-50",
      ],
    },
    contact: {
      title: "Contact Us",
      subtitle: "Multiple ways to reach us to realize your culinary project",
      coverage: "Île-de-France • Travel possible outside region (+60%)",
      email: "sarahweya@yahoo.fr",
      phone: "06 52 40 49 69",
      instagram: "@weyaaa",
    },
  },
}
