import { Room, Experience, MenuCategory, Review, GalleryItem } from '../types';

export const HOTEL_INFO = {
  name: "MAISON ÉLÉA",
  tagline: "L’élégance, naturellement.",
  heroText: "Une expérience hôtelière pensée pour ceux qui recherchent le calme, le confort et l’exception.",
  city: "Abidjan",
  country: "Côte d’Ivoire",
  district: "Cocody, Bord de Lagune",
  address: "Boulevard Lagunaire, Cocody Ambassades, Abidjan",
  phone: "+225 07 00 00 00 00", // Fictif pour démo
  email: "reservation@maison-elea.com",
  checkInTime: "15h00",
  checkOutTime: "12h00",
  currencySymbol: "FCFA",
  eurExchangeRate: 655.957,
  isDemoNotice: "Prototype interactif de démonstration destiné à la présentation client. Coordonnées et réservations simulées."
};

export const ROOMS_DATA: Room[] = [
  {
    id: "chambre-deluxe",
    slug: "chambre-deluxe",
    name: "Chambre Deluxe",
    subtitle: "Sanctuaire de sérénité & bois précieux",
    category: "Chambre",
    priceFcfa: 95000,
    priceEur: 145,
    surface: 38,
    capacity: { adults: 2, children: 1 },
    bedType: "Lit King Size (200x200) en lin lavé",
    view: "Vue Patio Botanique & Cascades Végétales",
    floor: "1er et 2ème étages",
    badge: "Essentiel Raffiné",
    shortDesc: "Une alcôve feutrée aux tonalités de sable chaud et bois d'iroko, pensée pour les voyageurs exigeants en quête de calme absolu.",
    fullDesc: "Conçue comme une parenthèse apaisante au cœur de la vibrante Abidjan, la Chambre Deluxe marie les matières nobles de l'artisanat ivoirien aux lignes contemporaines les plus pures. Parquet en bois tropical massif, mobilier sur mesure en terre cuite émaillée et éclairage tamisé créent une atmosphère intime et réparatrice.",
    images: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: [
      { icon: "Wifi", label: "Fibre optique très haut débit dédiée" },
      { icon: "Wind", label: "Climatisation Daikin silencieuse individuelle" },
      { icon: "Tv", label: "Écran Smart OLED 55\" avec connectivité streaming" },
      { icon: "Coffee", label: "Machine à expresso & sélection de thés d'exception" },
      { icon: "Wine", label: "Minibar artisanal ivoirien & eaux minérales" },
      { icon: "ShieldCheck", label: "Coffre-fort biométrique grand format laptop" },
      { icon: "Sparkles", label: "Soins d'accueil & produits Diptyque Paris" },
      { icon: "Bell", label: "Service d'étage attentionné disponible 24h/24" }
    ],
    bathroomDetails: [
      "Douche à l'italienne effet pluie tropicale en travertin beige",
      "Double vasque sculptée dans la pierre d'Assinie",
      "Peignoirs en coton égyptien gaufré & chaussons brodés",
      "Sèche-cheveux professionnel Dyson Supersonic"
    ],
    servicesIncluded: [
      "Petit-déjeuner buffet signature inclus au restaurant L'Ébène",
      "Accès libre à la piscine miroir & au centre de fitness",
      "Service de couverture du soir personnalisé",
      "Presse internationale numérique"
    ]
  },
  {
    id: "suite-elegance",
    slug: "suite-elegance",
    name: "Suite Élégance",
    subtitle: "Harmonie d'espace avec salon et vue lagune",
    category: "Suite",
    priceFcfa: 145000,
    priceEur: 220,
    surface: 58,
    capacity: { adults: 2, children: 2 },
    bedType: "Grand Lit King Size Impérial & Daybed",
    view: "Vue Lagune Ébrié & Canopée Tropicale",
    floor: "3ème et 4ème étages",
    badge: "Coup de Cœur",
    shortDesc: "Vastes volumes baignés de lumière naturelle, salon privé séparé et contemplation des reflets dorés de la lagune au crépuscule.",
    fullDesc: "La Suite Élégance offre une transition fluide entre vie privée et réception. Son vaste séjour séparé s'ouvre sur une loggia ombragée surplombant les eaux calmes de la lagune. Les œuvres d'art contemporain africain sélectionnées par la galerie Cécile Fakhoury dialoguent avec un mobilier aux courbes organiques inspirées de la nature ivoirienne.",
    images: [
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: [
      { icon: "Wifi", label: "Wi-Fi Wi-Fi 6 haute vitesse dédié" },
      { icon: "Wind", label: "Climatisation douce multi-zones" },
      { icon: "Tv", label: "Double écran OLED 65\" (chambre & salon)" },
      { icon: "Coffee", label: "Bar à cafés grands crus et chocolats de Côte d'Ivoire" },
      { icon: "Wine", label: "Cave à vin de dégustation thermo-régulée" },
      { icon: "ShieldCheck", label: "Coffre-fort sécurisé avec prise de recharge" },
      { icon: "Sparkles", label: "Gamme complète Diptyque & sels de bain détox" },
      { icon: "Bell", label: "Service de conciergerie personnalisé" }
    ],
    bathroomDetails: [
      "Baignoire îlot sculpturale face à la baie vitrée panoramique",
      "Grande douche à l'italienne à double ciel de pluie",
      "Enceinte acoustique étanche intégrée Bang & Olufsen",
      "Miroirs rétroéclairés anti-buée et table de maquillage"
    ],
    servicesIncluded: [
      "Accueil VIP avec champagne frais & douceurs du Chef",
      "Transfert aéroport privé aller-retour en berline prestige",
      "Repassage de bienvenue de 2 pièces à l'arrivée",
      "Accès illimité à l'Espace Bien-être et Sauna Akwaba"
    ]
  },
  {
    id: "suite-prestige",
    slug: "suite-prestige",
    name: "Suite Prestige",
    subtitle: "L'art de vivre d'exception & majordome dédié",
    category: "Suite",
    priceFcfa: 220000,
    priceEur: 335,
    surface: 85,
    capacity: { adults: 3, children: 2 },
    bedType: "Lit Master King Size Haute Couture",
    view: "Vue Panoramique Panoramas Lagune & Plateau",
    floor: "5ème étage (Étage Exécutif)",
    badge: "Exclusivité",
    shortDesc: "Une terrasse privée suspendue, un dressing majestueux en palissandre et un service de majordome digne des plus grands palaces mondiaux.",
    fullDesc: "Sommet du raffinement architectural, la Suite Prestige est un hommage au prestige discret. Dotée d'une terrasse panoramique privée de 25 m² avec bains de soleil et pergola bioclimatique, elle invite à contempler les lumières nocturnes d'Abidjan en toute quiétude. Votre majordome privé anticipe le moindre de vos désirs, de l'apéritif au coucher du soleil jusqu'à l'organisation de vos rendez-vous.",
    images: [
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: [
      { icon: "Wifi", label: "Connexion sécurisée gigabit sans latence" },
      { icon: "Wind", label: "Système de purification et rafraîchissement d'air" },
      { icon: "Tv", label: "Système home cinéma acoustique Bowers & Wilkins" },
      { icon: "Coffee", label: "Espace dégustation privée et sommellerie" },
      { icon: "Wine", label: "Bar à cocktails sur-mesure garni selon vos goûts" },
      { icon: "ShieldCheck", label: "Coffre-fort avec compartiment pour bijoux" },
      { icon: "Sparkles", label: "Rituels de bain préparés par notre maître de spa" },
      { icon: "Bell", label: "Majordome particulier dédié 24h/24" }
    ],
    bathroomDetails: [
      "Salle de bain digne d'un spa en marbre Calacatta doré",
      "Baignoire balnéo avec chromothérapie et vue sur la lagune",
      "Hammam privatif à vapeur parfumée d'eucalyptus",
      "Espace coiffeuse avec éclairage lumière du jour"
    ],
    servicesIncluded: [
      "Majordome dédié et service de conciergerie privée illimitée",
      "Transferts aéroport VIP coupe-file avec chauffeur privé",
      "Dégustation privée au bar Le Cacao offerte pour deux personnes",
      "Petit-déjeuner gastronomique servi à l'heure de votre choix en terrasse"
    ]
  },
  {
    id: "suite-presidentielle",
    slug: "suite-presidentielle-lagunaire",
    name: "Suite Présidentielle Lagunaire",
    subtitle: "Le comble du luxe d'Afrique de l'Ouest",
    category: "Suite",
    priceFcfa: 350000,
    priceEur: 533,
    surface: 135,
    capacity: { adults: 4, children: 2 },
    bedType: "2 Chambres Master King Size avec literie artisanale",
    view: "Vue Spectaculaire à 270° sur la Lagune & Canopée",
    floor: "Dernier Étage (Rooftop Privatif)",
    badge: "Signature Ultime",
    shortDesc: "Une résidence de maître privée comprenant piscine de nage chauffée en terrasse, salon de réception et service de gastronomie privée.",
    fullDesc: "Véritable penthouse suspendu entre ciel et eau, la Suite Présidentielle Lagunaire est le joyau architectural de Maison Éléa. Conçue pour recevoir dignitaires, créateurs et voyageurs en quête du summum du raffinement, elle dispose de sa propre piscine à débordement privée en terrasse, d'une salle à manger de réception pour 8 convives et d'une équipe dédiée orchestrée par notre gouvernante générale.",
    images: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: [
      { icon: "Wifi", label: "Infrastructure réseau ultra-sécurisée" },
      { icon: "Wind", label: "Microclimat programmable par pièce" },
      { icon: "Tv", label: "Système audiovisuel immersif & salle média" },
      { icon: "Coffee", label: "Office de cuisine privée pour chef à domicile" },
      { icon: "Wine", label: "Cave privée avec sélection de grands crus classés" },
      { icon: "ShieldCheck", label: "Accès par ascenseur privatif sécurisé à clé biométrique" },
      { icon: "Sparkles", label: "Piscine privée chauffée sur terrasse rooftop de 60 m²" },
      { icon: "Bell", label: "Équipe de maison dédiée (Chef, Majordome & Chauffeur)" }
    ],
    bathroomDetails: [
      "Deux salles de bain monumentales en pierre de lave et onyx",
      "Baignoire centrale géante en marbre sculpté d'un seul bloc",
      "Douche tropicale extérieure protégée sur terrasse privative",
      "Produits de soins sur mesure formulés par Akwaba Spa"
    ],
    servicesIncluded: [
      "Dîner en 5 temps orchestré dans votre salle à manger par le Chef",
      "Mise à disposition continue d'un véhicule d'exception avec chauffeur",
      "Accès prioritaire à toutes les expériences de l'établissement",
      "Départ tardif garanti jusqu'à 18h00"
    ]
  }
];

export const EXPERIENCES_DATA: Experience[] = [
  {
    id: "restaurant-ebene",
    title: "Restaurant Gastronomique « L'Ébène »",
    subtitle: "Une cuisine d'auteur aux racines ivoiriennes et techniques françaises",
    category: "Gastronomie",
    timing: "Tous les jours • 12h00 - 15h00 & 19h30 - 23h00",
    description: "Sous la direction passionnée de notre Chef exécutif, L'Ébène sublime les trésors du terroir ivoirien : langoustes sauvages de Grand-Bassam, épices rares de Man, cacao d'exception et légumes de maraîchage biologique de la lagune.",
    highlight: "Menu Dégustation en 6 services avec accords mets & vins de prestige",
    image: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1200&q=80",
    details: [
      "Salle climatisée feutrée avec vue sur la cuisine ouverte",
      "Terrasse dînatoire suspendue sur le jardin d'eau",
      "Cave d'affinage de fromages et sélection internationale de 350 références",
      "Réservation conseillée pour les convives extérieurs"
    ]
  },
  {
    id: "spa-akwaba",
    title: "Spa & Sérénité « Akwaba »",
    subtitle: "Rituels ancestraux holistiques et bien-être contemporain",
    category: "Bien-être",
    timing: "Tous les jours • 09h00 - 21h00",
    description: "Akwaba, qui signifie 'Bienvenue' en langue Akan, est un sanctuaire de paix de 400 m². Nos thérapeutes associent la pureté du beurre de karité bio des savanes du Nord aux huiles de graines de baobab pour dénouer les tensions du corps et de l'esprit.",
    highlight: "Soin Signature « Renaissance Éléa » de 90 minutes aux pierres chaudes volcaniques",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
    details: [
      "Trois cabines de soins dont une suite duo avec bain balnéo",
      "Hammam traditionnel en marbre vert forêt et sauna finlandais",
      "Tisanerie biologique proposant infusions locales et kinkeliba glacé",
      "Soins esthétiques du visage et protocoles sur-mesure"
    ]
  },
  {
    id: "piscine-miroir",
    title: "La Piscine Miroir à Débordement",
    subtitle: "Une oasis d'eau douce bordée de palmiers royaux",
    category: "Détente",
    timing: "Accès réservé aux résidents • 07h00 - 20h00",
    description: "Longue de 25 mètres et chauffée toute l'année, notre piscine à débordement semble s'écouler directement dans les eaux paisibles de la lagune. Ses lits balinais ombragés et son service de rafraîchissements en font le cœur battant de nos après-midis ensoleillés.",
    highlight: "Service de serviettes fraîches parfumées à la fleur d'oranger et brumisateurs d'eau thermale",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80",
    details: [
      "Bassin de nage avec traitement naturel sans chlore agressif",
      "Cabanas privatives réservables avec panier de fruits exotiques",
      "Carte de déjeuners légers et mocktails détox servis au transat",
      "Baignade sous les étoiles lors des soirées de pleine lune"
    ]
  },
  {
    id: "bar-le-cacao",
    title: "Bar Lounge « Le Cacao »",
    subtitle: "Mixologie d'art, spiritueux rares & jazz en acoustique",
    category: "Cocktails & Nuit",
    timing: "17h00 - 01h00 • Musique live les jeudis et samedis",
    description: "Dans une ambiance de club privé anglais réinterprété à l'africaine, nos mixologues composent des créations uniques infusées au cacao cru de Tiassalé, au poivre blanc de Penja et aux rhums agricoles vieillis en fût de chêne.",
    highlight: "Cocktail signature « Nectar d'Éléa » : Rhum vieux, réduction de cacao bio, zeste d'agrumes flambé",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=80",
    details: [
      "Terrasse lounge en plein air avec vue sur le coucher de soleil",
      "Cave à cigares premium d'Amérique centrale et Caraïbes",
      "Concerts intimistes de jazz acoustique et kora contemporaine",
      "Tapas gastronomiques créés par le Chef de L'Ébène"
    ]
  },
  {
    id: "croisiere-lagunaire",
    title: "Escapades Lagunaires & Art Contemporain",
    subtitle: "Conciergerie d'émotions exclusives à Abidjan",
    category: "Découverte Locale",
    timing: "Sur réservation préalable auprès de notre Concierge Clefs d'Or",
    description: "Embarquez à bord de notre pinasse d'ébène motorisée pour une traversée poétique de la lagune Ébrié jusqu'aux comptoirs historiques de Grand-Bassam ou découvrez les ateliers secrets des artistes contemporains de la scène abidjanaise.",
    highlight: "Croisière privée au coucher du soleil avec flûtes de champagne et canapés raffinés",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    details: [
      "Visites privatisées des galeries d'art contemporain de Cocody et Plateau",
      "Accompagnement par des guides conférenciers experts en histoire ivoirienne",
      "Itinéraires sur-mesure d'une demi-journée ou journée complète",
      "Chauffeur privé en berline Mercedes tout au long de votre escapade"
    ]
  }
];

export const RESTAURANT_MENU: MenuCategory[] = [
  {
    title: "Entrées d'Auteur",
    subtitle: "Fraîcheur des côtes et parfums des marchés d'Assinie",
    items: [
      {
        name: "Carpaccio de Thon Rouge de Grand-Bassam",
        description: "Agrumes de Sassandra, émulsion au gingembre sauvage et huile vierge de coco bio pressée à froid.",
        priceFcfa: 16000,
        dietary: "Pêche locale"
      },
      {
        name: "Céviche de Mérou Royal & Mangue Rôtie",
        description: "Piment végétarien doux, coriandre fraîche, chips croustillantes de banane plantain et leche de tigre lagunaire.",
        priceFcfa: 18500,
        dietary: "Signature"
      },
      {
        name: "Foie Gras Poêlé aux Fèves de Cacao Éléa",
        description: "Chutney de papaye verte au miel de Man, réduction de vinaigre de bissap et brioche tiède dorée.",
        priceFcfa: 22000
      },
      {
        name: "Jardin Botanique de Légumes d'Éden",
        description: "Variations de gombos croquants, cœurs de palmier frais, avocat fumé et vinaigrette au fruit de la passion.",
        priceFcfa: 14000,
        dietary: "Végétarien"
      }
    ]
  },
  {
    title: "Plats de Prestige",
    subtitle: "L'excellence des produits d'Afrique de l'Ouest sublimée",
    items: [
      {
        name: "Langoustes Royales Grillées au Bois d'Acajou",
        description: "Attiéké crémeux travaillé comme un risotto au beurre blanc d'agrumes, légumes glacés du potager.",
        priceFcfa: 36000,
        dietary: "Signature"
      },
      {
        name: "Filet de Bœuf Braisé Façon « Gouagouassou » Réinventé",
        description: "Purée soyeuse d'igname truffée, jus corsé à l'aubergine amère et oignons caramélisés au bois fumé.",
        priceFcfa: 29500
      },
      {
        name: "Bar de Ligne Rôti en Croûte de Sel d'Assinie",
        description: "Émulsion soyeuse à la sauce graine légère, jeunes pousses d'épinards locaux et tuile de manioc.",
        priceFcfa: 28000,
        dietary: "Pêche locale"
      },
      {
        name: "Pintade Fermière Farcie aux Morilles & Noix de Cajou",
        description: "Raviole de plantain mûr, jus réduit au thym sauvage et mousseline de patates douces pourpres.",
        priceFcfa: 26000
      }
    ]
  },
  {
    title: "Douceurs & Desserts",
    subtitle: "Hommage au grand chocolat et aux fruits solaires",
    items: [
      {
        name: "Le Cacao Noir 72% de Tiassalé en Trois Textures",
        description: "Ganache soyeuse, croustillant praliné cajou, glace fumée à la cosse de cacao et fleur de sel.",
        priceFcfa: 12500,
        dietary: "Signature"
      },
      {
        name: "Pavlova Exotique Mangue & Fruit de la Passion",
        description: "Meringue craquante au sucre de canne non raffiné, crème montée vanille bourbon de Madagascar.",
        priceFcfa: 11000
      },
      {
        name: "Soufflé Chaud à la Noix de Coco & Rhum Éléa",
        description: "Sorbet rafraîchissant ananas rôti aux épices douces et coulis de goyave.",
        priceFcfa: 13000
      }
    ]
  }
];

export const REVIEWS_DATA: Review[] = [
  {
    id: "rev-1",
    author: "Claire M.",
    location: "Paris, France",
    date: "Il y a 2 semaines",
    rating: 5,
    stayedRoom: "Suite Prestige",
    comment: "Une expérience magnifique du début à la fin. La chambre, le service de majordome et l'attention portée au moindre détail étaient tout simplement d'un niveau digne des plus grands palaces. Le coucher de soleil sur la lagune depuis la terrasse reste gravé dans nos mémoires.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "rev-2",
    author: "Jean-Philippe K.",
    location: "Genève, Suisse",
    date: "Le mois dernier",
    rating: 5,
    stayedRoom: "Suite Élégance",
    comment: "Voyageant très souvent à Abidjan pour affaires, Maison Éléa est devenue ma référence absolue. Le calme y est total, la fibre optique parfaite, et le dîner à L'Ébène est l'une des meilleures tables de toute la sous-région ouest-africaine.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "rev-3",
    author: "Aminata D.",
    location: "Dakar, Sénégal",
    date: "Il y a 3 semaines",
    rating: 5,
    stayedRoom: "Chambre Deluxe",
    comment: "Un lieu rare où le luxe ne rime pas avec ostentation mais avec sérénité, bienveillance et raffinement des matières. Le spa Akwaba est une pure merveille. L'accueil du personnel incarne à la perfection la légendaire hospitalité ivoirienne.",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "La Façade Principale au Crépuscule",
    category: "hotel",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=80",
    caption: "Architecture contemporaine sublimant la lumière dorée d'Abidjan",
    orientation: "wide"
  },
  {
    id: "gal-2",
    title: "La Suite Présidentielle",
    category: "rooms",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
    caption: "Matières nobles et vues imprenables sur les eaux calmes",
    orientation: "landscape"
  },
  {
    id: "gal-3",
    title: "La Piscine Miroir & Lagune",
    category: "pool",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80",
    caption: "Un havre d'eau douce bordé d'essences tropicales",
    orientation: "portrait"
  },
  {
    id: "gal-4",
    title: "Table d'Honneur à L'Ébène",
    category: "restaurant",
    image: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1200&q=80",
    caption: "Gastronomie afro-fusion servie dans un cadre intimiste",
    orientation: "landscape"
  },
  {
    id: "gal-5",
    title: "Espace Soins & Détente Akwaba",
    category: "spa",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
    caption: "Rituels au beurre de karité bio et pierres volcaniques",
    orientation: "portrait"
  },
  {
    id: "gal-6",
    title: "Chambre Deluxe Vue Patio",
    category: "rooms",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
    caption: "Sanctuaire de calme et boiseries en iroko massif",
    orientation: "landscape"
  },
  {
    id: "gal-7",
    title: "Cocktails de Haute Volée au Bar Le Cacao",
    category: "restaurant",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=80",
    caption: "Infusions botaniques locales et spiritueux d'exception",
    orientation: "landscape"
  },
  {
    id: "gal-8",
    title: "Salle de Bain en Marbre et Baignoire Îlot",
    category: "rooms",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80",
    caption: "Travertin naturel et baignoire vue canopée",
    orientation: "portrait"
  },
  {
    id: "gal-9",
    title: "Croisière en Pinasse Privée sur la Lagune",
    category: "experiences",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    caption: "Moments suspendus au coucher du soleil ivoirien",
    orientation: "wide"
  }
];

export const LOCATION_HIGHLIGHTS = [
  {
    name: "Aéroport Félix-Houphouët-Boigny",
    distance: "18 km",
    duration: "25 min en berline privée",
    type: "Transport"
  },
  {
    name: "Quartier d'Affaires du Plateau",
    distance: "6 km",
    duration: "10 min",
    type: "Affaires"
  },
  {
    name: "Galerie Cécile Fakhoury (Art contemporain)",
    distance: "2 km",
    duration: "4 min",
    type: "Culture"
  },
  {
    name: "Golf Club d'Abidjan",
    distance: "9 km",
    duration: "15 min",
    type: "Loisir"
  },
  {
    name: "Cité Historique de Grand-Bassam (UNESCO)",
    distance: "38 km",
    duration: "45 min",
    type: "Patrimoine"
  }
];
