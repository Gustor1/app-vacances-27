# Héberger Détours avec ton propre Supabase

Ce guide est facultatif. Sans lui, Détours fonctionne entièrement en local dans le navigateur.

Avec ton propre projet [Supabase](https://supabase.com), tu ajoutes la connexion Google, la synchronisation entre appareils et le partage de carnets. Tu gardes la main sur la base et sur les comptes.

## 1. Créer le projet

1. Crée un projet Supabase dans une région proche de tes utilisateurs. Range le mot de passe PostgreSQL dans un gestionnaire de secrets.
2. Applique les fichiers de [`supabase/migrations/`](../supabase/migrations/) dans l’ordre, sur cette base neuve. Avec la CLI Supabase, lance `supabase link`, puis `supabase db push`. Ne rejoue pas une migration sur une base déjà initialisée. Pour une évolution, ajoute une nouvelle migration.

## 2. Configurer Google

1. Dans Google Cloud, crée un client OAuth de type **application Web**. Demande seulement `openid`, l’e-mail et le profil.
2. Renseigne l’URL de rappel indiquée par Supabase (**Authentication → Providers → Google**), puis active le fournisseur Google dans Supabase.
3. Dans **Authentication → URL Configuration**, indique l’adresse de ton site dans **Site URL**. Ajoute la même adresse aux **Redirect URLs**, ainsi que `http://localhost:5173/` pour tes essais locaux. Écris chaque adresse en entier, sans joker.

Documentation officielle : [Google dans Supabase](https://supabase.com/docs/guides/auth/social-login/auth-google).

## 3. Brancher l’application

Copie `.env.example` en `.env.local`, puis renseigne :

```sh
VITE_SUPABASE_URL=https://ton-projet.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
VITE_ENABLE_COLLABORATION=false
```

Ces deux valeurs sont publiques : elles finissent dans le code envoyé au navigateur, et la sécurité repose sur les règles d’accès SQL des migrations. N’y mets jamais une clé `service_role` ni une clé `sb_secret_` : l’application la refuse.

Reconstruis ensuite avec `npm run build`. Les variables sont lues au moment du build : sur Vercel ou Netlify, déclare-les dans les variables d’environnement du projet, puis relance un déploiement.

## 4. Activer l’édition à plusieurs

Laisse `VITE_ENABLE_COLLABORATION=false` tant que tu n’as pas vérifié les droits avec deux comptes de test distincts. Le contrôle réseau `npm run test:network:supabase` est décrit dans [docs/sync/CONFIGURATION.md](sync/CONFIGURATION.md). Il crée un carnet de test et ne touche pas aux autres. Passe ensuite la variable à `true`, puis reconstruis.

## Ce qui reste sur l’appareil

Même avec un compte, les carnets créés avant la connexion restent locaux tant que tu ne les rattaches pas explicitement dans **Mon compte et mes sauvegardes**. Les sauvegardes de carnet n’incluent pas les photos de souvenirs : télécharge-les à part si tu veux les conserver.
