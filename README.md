# LYNDIRA — African Fashion

Site vitrine Next.js pour LYNDIRA, une marque africaine de mode, beauté et services numériques basée à Bangui, République Centrafricaine.

## Stack technique

- **Framework** : Next.js 15 (App Router)
- **Langage** : TypeScript
- **Styles** : Tailwind CSS v3
- **Runtime** : Bun

## Installation

```bash
# Installer les dépendances avec Bun
bun install

# Lancer le serveur de développement
bun dev

# Build de production
bun run build

# Démarrer en production
bun start
```

## Structure du projet

```
src/
├── app/
│   ├── layout.tsx       # Layout racine (métadonnées, fonts)
│   ├── page.tsx         # Page principale
│   └── globals.css      # Styles globaux + Google Fonts
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx   # Navigation (sticky, mobile menu)
│   │   └── Footer.tsx   # Pied de page
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── MarqueeStrip.tsx
│   │   ├── AboutSection.tsx
│   │   ├── BoutiqueSection.tsx  # Avec filtre de catégories
│   │   ├── ServicesSection.tsx
│   │   ├── GallerySection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   └── ContactSection.tsx   # Formulaire + toast
│   └── ui/
│       ├── FadeUp.tsx    # Composant d'animation au scroll
│       └── SectionTag.tsx
├── data/
│   └── index.ts          # Toutes les données du site
└── lib/
    └── useScrollAnimation.ts  # Hook IntersectionObserver
```

## Personnalisation

Pour personnaliser le contenu du site, modifiez uniquement le fichier `src/data/index.ts`.  
Pour les couleurs et polices, référez-vous à `tailwind.config.ts`.

## Déploiement

Ce projet est prêt pour un déploiement sur **Vercel**, **Netlify** ou tout hébergeur compatible Next.js.

```bash
# Vercel (recommandé)
bunx vercel
```
