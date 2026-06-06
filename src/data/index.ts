// src/data/index.ts

export const NAV_LINKS = [
  { href: "#about", label: "À propos" },
  { href: "#boutique", label: "Boutique" },
  { href: "#services", label: "Services" },
  { href: "#galerie", label: "Galerie" },
  { href: "#contact", label: "Contact" },
];

export const HERO_STATS = [
  { num: "200+", label: "Clients satisfaits" },
  { num: "5★", label: "Note moyenne" },
  { num: "3+", label: "Années d'expertise" },
];

export const MARQUEE_ITEMS = [
  "Mode africaine",
  "Beauté & cosmétiques",
  "Sites web",
  "Applications mobiles",
  "Élégance africaine",
  "Lyndira African Fashion",
];

export const VALUES = [
  { icon: "✦", name: "Excellence", desc: "Chaque pièce, chaque projet, réalisé avec la plus haute exigence." },
  { icon: "◈", name: "Créativité", desc: "L'art africain comme source d'inspiration inépuisable." },
  { icon: "⟡", name: "Innovation", desc: "Allier tradition et modernité dans chaque création." },
  { icon: "◎", name: "Authenticité", desc: "Rester fidèle aux racines africaines en toutes circonstances." },
];

export const CATEGORIES = [
  { key: "all", label: "Tout" },
  { key: "vetements", label: "Vêtements" },
  { key: "chaussures", label: "Chaussures" },
  { key: "accessoires", label: "Accessoires" },
  { key: "cosmetiques", label: "Cosmétiques" },
];

export type Product = {
  name: string;
  desc: string;
  price: string;
  cat: string;
  emoji: string;
  bg: string;
  badge?: string;
  badgeBg?: string;
};

export const PRODUCTS: Product[] = [
  {
    name: "Robe Kente Royale",
    desc: "Robe longue en tissu kente authentique, coupe sirène, broderies dorées.",
    price: "45 000",
    cat: "vetements",
    emoji: "👗",
    bg: "linear-gradient(135deg,#1a0a05,#8B4513)",
    badge: "Nouveau",
  },
  {
    name: "Boubou Grand Bazin",
    desc: "Boubou féminin en bazin riche, broderies traditionnelles, coloris audacieux.",
    price: "38 000",
    cat: "vetements",
    emoji: "🥻",
    bg: "linear-gradient(135deg,#0a1a1a,#1d6b6b)",
  },
  {
    name: "Ensemble Wax Couture",
    desc: "Tailleur 2 pièces en wax premium, coupe moderne et raffinée.",
    price: "52 000",
    cat: "vetements",
    emoji: "👘",
    bg: "linear-gradient(135deg,#1a0a1a,#6b1d6b)",
    badge: "Exclusif",
    badgeBg: "#8B4513",
  },
  {
    name: "Sandales Sahara Or",
    desc: "Sandales plates à lacets en cuir véritable, ornements dorés artisanaux.",
    price: "22 000",
    cat: "chaussures",
    emoji: "👠",
    bg: "linear-gradient(135deg,#1a1205,#5c4a00)",
  },
  {
    name: "Parure Perles Royales",
    desc: "Collier + boucles d'oreilles en perles africaines multicolores, finition or.",
    price: "18 500",
    cat: "accessoires",
    emoji: "💍",
    bg: "linear-gradient(135deg,#1a0505,#6b1d1d)",
    badge: "Top vente",
  },
  {
    name: "Huile Corps Karité Pur",
    desc: "Huile hydratante au karité 100% naturel, parfumée au jasmin africain.",
    price: "12 000",
    cat: "cosmetiques",
    emoji: "🌿",
    bg: "linear-gradient(135deg,#0a1505,#2d6b1d)",
  },
];

export type Service = {
  num: string;
  icon: string;
  name: string;
  desc: string;
  features: string[];
  waText: string;
};

export const SERVICES: Service[] = [
  {
    num: "01",
    icon: "🌐",
    name: "Sites Web",
    desc: "Création de sites vitrines, institutionnels et e-commerce professionnels, modernes et optimisés.",
    features: [
      "Design sur mesure & responsive",
      "Optimisation SEO incluse",
      "Hébergement & nom de domaine",
      "Maintenance assurée",
    ],
    waText: "Je%20voudrais%20un%20devis%20pour%20un%20site%20web",
  },
  {
    num: "02",
    icon: "📱",
    name: "Applications Web",
    desc: "Développement d'applications web métier, dashboards et plateformes de gestion pour entreprises.",
    features: [
      "Architecture moderne & scalable",
      "Interface intuitive & ergonomique",
      "API & intégrations tierces",
      "Support technique dédié",
    ],
    waText: "Je%20voudrais%20un%20devis%20pour%20une%20application%20web",
  },
  {
    num: "03",
    icon: "🏫",
    name: "Gestion Scolaire",
    desc: "Applications de gestion pour écoles et universités — inscriptions, notes, bulletins, paiements.",
    features: [
      "Gestion des élèves & enseignants",
      "Bulletins automatisés",
      "Suivi des paiements",
      "Accès parents en ligne",
    ],
    waText: "Je%20voudrais%20un%20devis%20pour%20la%20gestion%20scolaire",
  },
  {
    num: "04",
    icon: "🛒",
    name: "E-Commerce",
    desc: "Boutiques en ligne complètes avec gestion des stocks, commandes et paiements mobiles.",
    features: [
      "Catalogue produits illimité",
      "Intégration Mobile Money",
      "Gestion des livraisons",
      "Tableau de bord vendeur",
    ],
    waText: "Je%20voudrais%20un%20devis%20pour%20un%20e-commerce",
  },
  {
    num: "05",
    icon: "🔧",
    name: "Maintenance IT",
    desc: "Maintenance préventive et corrective de vos systèmes informatiques et applications.",
    features: [
      "Mises à jour régulières",
      "Sauvegardes automatiques",
      "Support prioritaire 7j/7",
      "Audit sécurité inclus",
    ],
    waText: "Je%20voudrais%20un%20devis%20pour%20la%20maintenance%20IT",
  },
];

export const GALLERY_ITEMS = [
  { emoji: "✨", label: "Collection Kente 2025", bg: "linear-gradient(135deg,#1a0a05 0%,#8B4513 50%,#C9A84C 100%)", tall: true, wide: true },
  { emoji: "🌿", label: "Cosmétiques naturels", bg: "linear-gradient(135deg,#0a1a05,#2d6b1d)" },
  { emoji: "💎", label: "Parures & bijoux", bg: "linear-gradient(135deg,#0a0a1a,#1d1d6b)" },
  { emoji: "🌺", label: "Tissus africains premium", bg: "linear-gradient(135deg,#1a1a0a,#6b6b1d)", wide: true },
  { emoji: "👠", label: "Chaussures artisanales", bg: "linear-gradient(135deg,#1a0a0a,#6b1d1d)" },
  { emoji: "🌐", label: "Projets digitaux", bg: "linear-gradient(135deg,#0a1a1a,#1d6b6b)" },
];

export const TESTIMONIALS = [
  {
    text: "LYNDIRA a créé mon site e-commerce en moins de 2 semaines. Résultat magnifique, professionnel et mes ventes ont doublé depuis le lancement !",
    initials: "AM",
    name: "Aminata Mbaye",
    loc: "Commerçante — Dakar",
  },
  {
    text: "La robe kente que j'ai commandée est absolument magnifique. La qualité des tissus et les finitions sont impeccables. Je recommande à 100% !",
    initials: "FK",
    name: "Fatou Kouyaté",
    loc: "Cliente mode — Bangui",
  },
  {
    text: "Notre application de gestion scolaire fonctionne parfaitement depuis 6 mois. L'équipe LYNDIRA est réactive et très compétente. Excellent travail !",
    initials: "JB",
    name: "Jean-Baptiste Nzinga",
    loc: "Directeur d'école — Bangui",
  },
];

export const CONTACT_INFO = [
  { icon: "📍", label: "Localisation", value: "Bangui, République Centrafricaine" },
  { icon: "📱", label: "WhatsApp", value: "+236 XX XX XX XX" },
  { icon: "✉️", label: "Email", value: "contact@lyndira.com" },
];

export const SOCIAL_LINKS = [
  { href: "https://wa.me/236XXXXXXXX", label: "🟢 WhatsApp", whatsapp: true },
  { href: "#", label: "📘 Facebook" },
  { href: "#", label: "📸 Instagram" },
  { href: "#", label: "💼 LinkedIn" },
];
