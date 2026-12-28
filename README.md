# DARNA MALL — دارنا مول (`المحل متاعك`)

Reconstruction complète et indépendante du marketplace tunisien multi-vendeurs **DARNA MALL** (FR par défaut en LTR, AR secondaire en RTL).

## 1. Identité & Configuration Officielle

Toutes les constantes critiques sont centralisées dans `src/config/darnaConfig.ts` :

| Clé | Valeur officielle |
| --- | --- |
| Nom officiel | `DARNA MALL` / `دارنا مول` |
| Slogan | `المحل متاعك` |
| `OWNER_EMAIL` (Super Owner) | `darna.market216@gmail.com` |
| `CONTACT_EMAIL` | `contact@darnamall.tn` |
| `FLOUCI_NUMBER` | `28013199` |
| `D17_NUMBER` | `28013199` |
| Langue par défaut | Français (`fr`, `LTR`) — Arabe (`ar`, `RTL`) |

> **Important :** Aucun paiement Flouci ou D17 n'est confirmé automatiquement sans vérification manuelle par l'équipe **DARNA ADMIN HQ** (avec prévention des références de transaction dupliquées).

## 2. Fonctionnalités Implémentées

- **Header unifié** : Logo officiel, accès DARNA AWARDS, **recherche globale FR/AR intégrée dans le header** (avec normalisation arabe et accents français), sélecteur FR/AR, notifications, profil et panier.
- **5 carrousels page d'accueil** : *À la une*, *Zone fêtes et saisons*, *Les promos*, *DARNA EXPRESS*, *Les boutiques*.
- **Panier mono-boutique** : Ajout d'un produit d'une autre boutique déclenche une fenêtre de conflit (finaliser le panier actuel ou vider et changer).
- **Boutiques multi-vendeurs** : 6 types (`classic`, `traiteur`, `clothing`, `fashion_sewing`, `handmade`, `home_business`), profil avec photo/couverture/bio modifiables, **abonnement au niveau du propriétaire** (`ownerId`), accès direct au tableau de bord vendeur pour le propriétaire.
- **Fiches produits & négociation** : Galerie multi-images, détails spécialisés (traiteur / fait main), variantes, achat rapide et négociation de prix (accepter / contre-offre / refuser).
- **Paiement officiel Flouci & D17 (`28013199`)** : Copie rapide du numéro, saisie obligatoire de la référence, téléversement facultatif de preuve, file d'attente admin.
- **DARNA EXPRESS**, **DARNA AWARDS** (cycle hebdomadaire lundi), **DARNA FIDÉLITÉ** (points + application directe des récompenses dans le panier).
- **Espace Vendeur** : Commandes (7 statuts), CRUD produits multi-images, négociations, mises en avant payantes (`1j=2TND / 3j=5TND / 7j=10TND`), promotions officielles Facebook/Instagram (`Image=5TND / Vidéo=10TND`), barre inférieure priorisant Paramètres / Commandes / Chat.
- **DARNA LIVE** : Salle plein écran compatible LiveKit (commentaires, likes, produits épinglés, modérateur).
- **DARNA ADMIN HQ** : 19 modules strictement protégés derrière le rôle `super_owner` / `admin`.
- **Pages légales** : À propos, Confidentialité, Conditions, Contact (`contact@darnamall.tn`), Support.
- **PWA installable** : `vite-plugin-pwa`, mode hors ligne (`/offline.html`), icône SVG marque et bouton d'installation intégré.

## 3. Architecture des Dossiers

```text
src/
├── config/
│   ├── darnaConfig.ts          # Constantes officielles centralisées
│   └── firebase.template.ts    # Modèle portable Firebase / Cloudinary / LiveKit
├── lib/
│   ├── firebase.ts             # Initialisation Auth + Firestore
│   └── arabicSearch.ts         # Normalisation arabe / français pour la recherche
├── types/marketplace.ts        # Modèles TypeScript complets
├── data/
│   ├── marketplaceSeed.ts      # Données de démonstration réalistes
│   ├── translations.ts         # Dictionnaires complets FR (défaut) / AR
│   └── tunisia.ts              # 24 gouvernorats tunisiens & frais de livraison
├── hooks/
│   ├── useMarketplaceStore.ts  # État réactif + Firebase Auth + persistance locale
│   └── usePWAInstall.ts        # Détection installation PWA & statut réseau
└── components/                 # 21 vues & composants modulaires V2
```

## 4. Installation & Déploiement

```bash
npm install
npm run build
```

1. **Firebase (projet indépendant)** : Copiez `src/config/firebase.template.ts` si vous migrez vers un autre dépôt GitHub et renseignez vos variables d'environnement (`VITE_FIREBASE_*`, `VITE_CLOUDINARY_*`, `VITE_LIVEKIT_URL`).
2. **Règles & Index Firestore** : Déployez `firestore.rules` et `firestore.indexes.json` via Firebase CLI et testez impérativement avec **Firebase Emulator Suite** avant mise en production.
3. **Production backend** : Pour l'automatisation des webhooks Flouci et la génération sécurisée des jetons LiveKit, déployez des Cloud Functions / routes serveur dédiées avec des secrets côté serveur (ne jamais exposer de clés privées dans le client).
