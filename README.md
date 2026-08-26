# VOLT — Boutique de baskets en ligne

Application e-commerce React + Supabase : accueil, questionnaire "Trouve ma paire", collection filtrable, fiche produit, panier, tunnel de commande, confirmation, suivi de commande et espace client. Aucune donnée n'est mockée : tout provient de Supabase (Postgres, Auth, Storage).

## Démarrage

```bash
npm install
cp .env.example .env.local   # renseigner VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY
npm run supabase:start        # environnement Supabase local (Docker), optionnel
npm run supabase:migrate      # applique supabase/migrations/0001_init.sql
npm run dev
```

## Stack

React 18 + TypeScript + Vite, Tailwind CSS, TanStack Query (données serveur), Zustand (panier, filtres, questionnaire, checkout), React Router, React Hook Form + Zod, Supabase (Postgres/Auth/Storage).

## Structure

```
src/
├── components/       # ui/ (Button, Badge, PriceTag, icônes), layout/, product/
├── features/         # un dossier par écran : home, finder, catalog, product,
│                      # cart, checkout, orders, account, auth
├── hooks/            # hooks React Query (useProducts, useCart, useOrderTracking...)
├── services/         # accès Supabase typés (products.ts, cart.ts, orders.ts...)
├── store/            # état UI Zustand (cartStore, filterStore, finderStore, checkoutStore)
├── lib/               # client Supabase, validators Zod
├── types/             # types générés depuis le schéma + types métier
└── routes/            # déclaration des routes

supabase/
├── migrations/0001_init.sql   # schéma complet + Row Level Security
└── config.toml

design/
└── landing-reference.html     # maquette statique de référence pour la page d'accueil
```

## Écrans → routes

| Écran du cahier des charges | Route |
|---|---|
| Page d'accueil | `/` |
| Trouve ma paire | `/trouve-ma-paire` |
| Collection / Boutique | `/boutique` |
| Page produit | `/produit/:slug` |
| Panier | `/panier` |
| Informations de livraison | `/livraison` |
| Paiement | `/paiement` |
| Commande confirmée | `/commande-confirmee/:orderId` |
| Suivi de commande | `/suivi-commande/:orderId` |
| Compte client | `/compte` |
| Connexion / Inscription | `/connexion` |

## Base de données

Le schéma (`supabase/migrations/0001_init.sql`) couvre : `categories`, `products`, `product_images`, `product_variants`, `profiles`, `addresses`, `cart_items`, `wishlists`, `orders`, `order_items`, `order_status_history`, `payments`, `reviews`. La Row Level Security est activée sur toutes les tables sensibles : chaque utilisateur ne peut lire/écrire que ses propres commandes, adresses, favoris et paiements ; le catalogue est en lecture publique.

Pour peupler le catalogue, insérer vos produits réels dans `categories`, `products`, `product_images` et `product_variants` (via le SQL editor de Supabase ou un script d'import) — le front ne contient aucune donnée statique.

## Paiement

`services/orders.ts` calcule le total et crée la commande côté client à des fins de démonstration. En production, le calcul du montant et la confirmation du paiement (carte bancaire / Mobile Money) doivent être déplacés dans une Supabase Edge Function afin qu'aucune logique de paiement ne s'exécute côté navigateur.

## Design

L'identité visuelle (noir/orange, typographies Anton/Inter/JetBrains Mono) est définie dans `tailwind.config.js` et `src/styles/globals.css`, et illustrée dans `design/landing-reference.html`.
