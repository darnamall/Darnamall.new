# DARNA MALL — Schéma Firestore & Règles de Sécurité

Ce document résume les collections Firestore définies dans `firebase-blueprint.json`, les index composites dans `firestore.indexes.json` et les invariants appliqués dans `firestore.rules`.

## 1. Invariants de Sécurité

1. **Super Owner permanent** : Seul l'utilisateur authentifié avec `email == "darna.market216@gmail.com"` **et** `email_verified == true` dispose des privilèges `super_owner` dans `firestore.rules`.
2. **Numéro officiel de paiement** : `officialNumber` doit obligatoirement valoir `"28013199"` pour `flouci` et `d17`.
3. **Aucune auto-confirmation de paiement** : À la création par un client, tout enregistrement `payments` et `orders.paymentStatus` est forcé à `"pending"`. Seul un admin/Super Owner peut approuver ou rejeter.
4. **Isolation des données personnelles (PII)** : Les téléphones, adresses et emails sensibles sont isolés dans `/users/{uid}/private/{doc}` (accessibles uniquement par le propriétaire et les admins).
5. **Journal d'audit immutable** : Les documents `audit_logs` ne peuvent jamais être modifiés ou supprimés (`allow update, delete: if false`).
6. **Abonnements au niveau propriétaire** : `followers` lie un abonné à un `ownerId` (et non à un `storeId`), de sorte que suivre un vendeur s'applique à toutes ses boutiques.

## 2. Collections Principales

| Collection | Chemin | Lecture | Écriture |
| --- | --- | --- | --- |
| `users` | `/users/{uid}` | Authentifié | Propriétaire (sans élévation de rôle) / Super Owner |
| `private` | `/users/{uid}/private/{doc}` | Propriétaire / Admin | Propriétaire |
| `followers` | `/followers/{ownerId_followerId}` | Public / Auth | Abonné (`followerId == uid`) |
| `stores` | `/stores/{storeId}` | Public si `approved`, sinon propriétaire/admin | Propriétaire (statut `pending` à la création) / Admin |
| `products` | `/products/{productId}` | Public | Propriétaire de boutique / Admin |
| `orders` | `/orders/{orderId}` | Client / Vendeur propriétaire / Admin | Client à la création (`status: pending`, `paymentStatus: pending`) / Vendeur / Admin |
| `payments` | `/payments/{paymentId}` | Payeur / Admin | Payeur (`status: pending`, `officialNumber: "28013199"`) / Admin pour révision |
| `negotiations` | `/negotiations/{negId}` | Client / Vendeur / Admin | Client (création) / Vendeur (réponse) |
| `conversations` | `/conversations/{convId}` | Participants / Admin | Participants |
| `messages` | `/conversations/{convId}/messages/{msgId}` | Participants / Admin | Participants |
| `promotion_requests` | `/promotion_requests/{reqId}` | Propriétaire / Admin | Propriétaire (`pending`) / Admin |
| `social_promo_requests` | `/social_promo_requests/{reqId}` | Propriétaire / Admin | Propriétaire (`pending`) / Admin |
| `awards` | `/awards/{weekId}` | Public | Admin / Super Owner |
| `loyalty_rewards` | `/loyalty_rewards/{rewardId}` | Public | Admin / Super Owner |
| `live_sessions` | `/live_sessions/{sessionId}` | Public | Vendeur hôte / Admin / Modérateur |
| `admins` | `/admins/{uid}` | Admin / Super Owner | Super Owner uniquement |
| `audit_logs` | `/audit_logs/{logId}` | Admin / Super Owner | Création uniquement (immutable) |
| `platform_settings` | `/platform_settings/{doc}` | Public (non sensible) / Admin | Super Owner uniquement |

## 3. Index Composites (`firestore.indexes.json`)

- `stores`: `(status ASC, rating DESC)`
- `products`: `(storeId ASC, createdAt DESC)` et `(category ASC, price ASC)`
- `orders`: `(customerId ASC, createdAt DESC)` et `(sellerOwnerId ASC, createdAt DESC)`
- `payments`: `(status ASC, createdAt DESC)`

## 4. Avant Mise en Production Large

- Exécutez des tests automatisés de règles via **Firebase Emulator Suite** (`@firebase/rules-unit-testing`).
- Activez **Firebase App Check** pour protéger Firestore contre l'abus automatisé.
- Déplacez les vérifications de transactions Flouci et la création de tokens LiveKit vers un serveur sécurisé ou des Cloud Functions avec contrôle d'idempotence anti-doublon transactionnel.
