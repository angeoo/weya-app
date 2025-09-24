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
        price: "55€",
        description: "Une expérience brunch complète avec cocktails",
        note: "Minimum 6 personnes • +25€ à +40€/personne selon options",
        image: "/chef-cooking-elegant.jpg",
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
        price: "65€",
        description: "L'art du brunch à la française",
        note: "Minimum 6 personnes",
        image: "/elegant-chef-gourmet.png",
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
        title: "Menu Découverte",
        price: "95€",
        description: "Menu découverte raffiné",
        image: "/gourmet-plating.jpg",
        items: [
          {
            name: "Cocktail de Bienvenue",
            description: "Création maison pour commencer en beauté votre expérience gastronomique",
          },
          {
            name: "Amuse-Bouche Signature",
            description: "Beignets de parmesan dorés, accompagnés de notre sauce tomate aux herbes fraîches",
          },
          {
            name: "Carpaccio de Dorade",
            description: "Tranches fines de dorade, boudin noir, huile à l'ail parfumée et piment d'Espelette",
          },
          {
            name: "Gigot d'Agneau aux Herbes",
            description: "Agneau tendre aux herbes de Provence, pommes grenailles fondantes et légumes de saison",
          },
          {
            name: "Dessert Gourmand",
            description: "Tapioca onctueux, éclats d'Oreo, dulce de leche et glace noisette artisanale",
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
        title: "Menu Premium",
        price: "145€",
        description: "L'excellence gastronomique dans toute sa splendeur",
        note: "Minimum 8 personnes • Options accords mets & cocktails +30€ à +50€/personne",
        highlight: true,
        image: "/luxury-gourmet-meal.png",
        items: [
          {
            name: "Champagne d'Accueil",
            description: "Coupe de champagne pour célébrer le début de votre voyage culinaire",
          },
          {
            name: "Double Amuse-Bouche",
            description: "Beignets de parmesan signature et création surprise du chef",
          },
          {
            name: "Entrée Signature",
            description: "Velouté d'asperges blanches, huile d’olive à la truffe",
          },
          {
            name: "Duo de Plats d'Exception",
            description: "Gambas au risotto de fregola et bisque + Canard laqué, purée de patates douces, jus corsé",
          },
          {
            name: "Duo de Desserts Créatifs",
            description: "Tapioca gourmand aux Oreo et tarte au citron revisitée aux fruits rouges",
          },
        ],
      },
      wedding: {
        title: "Menu de Mariage",
        price: "250€",
        description: "Parcours gastronomique pour célébrations d'exception",
        note: "Selon sélection et nombre de services",
        image: "/gourmet-dish.png",
        items: [
          { name: "Mise en bouche", description: "Thon rouge mariné, velouté glacé de petits pois" },
          { name: "Entrée", description: "Ceviche de daurade, carpaccio de betterave & chèvre" },
          { name: "Plat", description: "Volaille fermière ou pavé de bar rôti" },
          { name: "Fromages", description: "Sélection affinée, pain aux noix & chutney" },
          { name: "Dessert", description: "Wedding cake, mini pavlovas, sorbet basilic-citron" },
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
          price: "38€",
        },
        {
          name: "Formule Plaisir",
          description: "2 cocktails + 2 mocktails pour plus de diversité",
          duration: "3h",
          price: "50€",
          popular: true,
        },
        {
          name: "Formule Premium",
          description: "4 cocktails + 2 mocktails pour une expérience complète",
          duration: "Sur mesure",
          price: "100€",
        },
        {
          name: "Sans Alcool",
          description: "Mocktails créatifs et softs illimités pour tous les goûts",
          duration: "2h",
          price: "22€",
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
        "Brunch Cocktail 55€",
        "Brunch Traditionnel 65€",
        "Menu Découverte 95€",
        "Menu Premium 145€",
        "Menu de Mariage 250€",
        "Cocktail Dînatoire 100€",
        "Bar Découverte 38€",
        "Bar Plaisir 50€",
        "Bar Premium 100€",
        "Bar Sans Alcool 22€",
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
        price: "€55",
        description: "A complete brunch experience with cocktails",
        note: "Minimum 6 people • +€25 to +€40/person depending on options",
        image: "/chef-cooking-elegant.jpg",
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
        price: "€65",
        description: "The art of French brunch",
        note: "Minimum 6 people",
        image: "/elegant-chef-gourmet.png",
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
        title: "Discovery Menu",
        price: "€95",
        description: "Refined discovery menu",
        image: "/gourmet-plating.jpg",
        items: [
          {
            name: "Welcome Cocktail",
            description: "House creation to beautifully start your gastronomic experience",
          },
          {
            name: "Signature Amuse-Bouche",
            description: "Golden parmesan fritters, accompanied by our fresh herb tomato sauce",
          },
          {
            name: "Sea Bream Carpaccio",
            description: "Thin slices of sea bream, black pudding, scented garlic oil and Espelette pepper",
          },
          {
            name: "Herb Leg of Lamb",
            description: "Tender lamb with Provence herbs, melting baby potatoes and seasonal vegetables",
          },
          {
            name: "Gourmet Dessert",
            description: "Creamy tapioca, Oreo pieces, dulce de leche and artisanal hazelnut ice cream",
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
        title: "Premium Menu",
        price: "€145",
        description: "Gastronomic excellence in all its splendor",
        note: "Minimum 8 people • Food & cocktail pairings +€30 to +€50/person",
        highlight: true,
        image: "/luxury-gourmet-meal.png",
        items: [
          {
            name: "Welcome Champagne",
            description: "Glass of champagne to celebrate the beginning of your culinary journey",
          },
          {
            name: "Double Amuse-Bouche",
            description: "Signature parmesan fritters and chef's surprise creation",
          },
          {
            name: "Signature Starter",
            description: "White asparagus velouté, truffle olive oil",
          },
          {
            name: "Exceptional Main Duo",
            description: "Prawns with fregola risotto and bisque + Lacquered duck, sweet potato purée, rich jus",
          },
          {
            name: "Creative Dessert Duo",
            description: "Gourmet Oreo tapioca and revisited lemon tart with red berries",
          },
        ],
      },
      wedding: {
        title: "Wedding Menu",
        price: "€250",
        description: "Gastronomic journey for exceptional celebrations",
        note: "Depending on selection and number of courses",
        image: "/gourmet-dish.png",
        items: [
          { name: "Appetizer", description: "Marinated tuna, chilled pea velouté" },
          { name: "Starter", description: "Sea bream ceviche, beet carpaccio & goat cheese" },
          { name: "Main", description: "Farm chicken or roasted sea bass" },
          { name: "Cheese", description: "Aged selection, walnut bread & chutney" },
          { name: "Dessert", description: "Wedding cake, mini pavlovas, basil-lemon sorbet" },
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
          price: "€38",
        },
        {
          name: "Pleasure Formula",
          description: "2 cocktails + 2 mocktails for more diversity",
          duration: "3h",
          price: "€50",
          popular: true,
        },
        {
          name: "Premium Formula",
          description: "4 cocktails + 2 mocktails for a complete experience",
          duration: "Custom",
          price: "€100",
        },
        {
          name: "Alcohol-free",
          description: "Creative mocktails and softs unlimited for all tastes",
          duration: "2h",
          price: "€22",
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
        "Cocktail Brunch €55",
        "Traditional Brunch €65",
        "Discovery Menu €95",
        "Premium Menu €145",
        "Wedding Menu €250",
        "Cocktail Dinner €100",
        "Discovery Bar €38",
        "Pleasure Bar €50",
        "Premium Bar €100",
        "Alcohol-free Bar €22",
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
