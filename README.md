# Détours

Carnets de voyage qui marchent hors ligne : planning jour par jour, carte, envies, transports, budget, documents et outils sur place. L’interface existe en français, anglais, chinois simplifié et espagnol.

Détours est un logiciel libre sous licence [GNU AGPL v3 ou ultérieure](LICENSE). Tu peux l’installer sur ton ordinateur ou sur ton serveur, le modifier et le partager.

*English summary at the end of this page.*

## Tes données restent chez toi

- Les carnets sont enregistrés dans le navigateur de l’appareil. Rien n’est envoyé à un serveur tant que tu n’as pas branché ton propre projet Supabase.
- La sauvegarde JSON, dans **Mon compte et mes sauvegardes**, permet de changer d’appareil ou de garder une copie.
- Quelques services publics sont contactés, sans envoyer tes carnets :
  - OpenStreetMap, pour les fonds de carte ;
  - Wikidata et Wikimedia Commons, quand tu cherches la fiche d’un lieu ;
  - Frankfurter, quand tu demandes un taux de change.
- Le carnet **Exemple · Chine** proposé à l’accueil est entièrement fictif. Il sert à découvrir l’application.

## Installer

### Avec l’archive prête à l’emploi

1. Télécharge `detours-<version>.zip` dans les *Releases* du dépôt, puis décompresse-le.
2. Dans le dossier obtenu, lance l’une de ces commandes :

   ```sh
   npx serve app
   ```

   ```sh
   python -m http.server 8080 --directory app
   ```

3. Ouvre l’adresse affichée, par exemple `http://localhost:3000`.

N’ouvre pas `app/index.html` directement depuis le disque : le mode hors ligne exige un petit serveur web. Après une première visite, l’application s’installe comme une app (PWA) et fonctionne sans réseau.

### Depuis le code source

Il faut Node.js 22.18 ou plus récent.

```sh
npm ci
npm run build
npm run preview
```

Pour développer : `npm run dev`. Pour fabriquer l’archive : `npm run package:release` (résultat dans `release/`, sans aucune configuration Supabase).

### Sur ton serveur

Copie le contenu de `dist/` (ou le dossier `app/` de l’archive) derrière n’importe quel serveur de fichiers statiques : Nginx, Caddy, Apache. Le service HTTPS est nécessaire hors `localhost` pour le mode hors ligne et l’installation.

Tu préfères Vercel, Netlify ou Cloudflare Pages ? Fais un *fork*, puis configure la commande `npm run build` et le dossier `dist`.

## Comptes et partage (facultatif)

Sans configuration, Détours fonctionne entièrement en local. Pour synchroniser tes appareils ou partager un carnet, branche ton propre projet Supabase en suivant [le guide d’auto-hébergement](docs/AUTO-HEBERGEMENT.md).

## Développement

```sh
npm test               # tests unitaires
npm run typecheck
npm run lint
npm run test:e2e       # tests navigateur (Playwright)
npm run verify:local   # contrôle complet avant publication
```

Pour aller plus loin :

- le [guide fonctionnel et l’historique](docs/development/GUIDE-FONCTIONNEL.md) ;
- la [collaboration](docs/development/COLLABORATION.md) ;
- les [notices des composants tiers](public/licenses/).

## Licence

Copyright © 2026 les contributeurs de Détours.

Ce programme est distribué sous [GNU AGPL v3 ou ultérieure](LICENSE), sans aucune garantie. Si tu proposes une version modifiée à d’autres personnes par le réseau, tu dois leur donner accès à son code source (article 13 de la licence).

---

## English

Détours is an offline-first travel notebook: day-by-day itinerary, map, wishlist, transport, budget, documents and on-the-spot tools, in French, English, Simplified Chinese and Spanish.

- **Your data stays with you.** Notebooks live in the browser. Nothing leaves the device unless you connect your own Supabase project. A few public services are contacted without your notebooks: OpenStreetMap map tiles, Wikidata/Wikimedia Commons when you look up a place, and Frankfurter when you ask for an exchange rate. The bundled example notebook is fictional.
- **Run the release.** Unzip `detours-<version>.zip`, then run `npx serve app` or `python -m http.server 8080 --directory app`. Do not open `index.html` from disk.
- **Run from source.** You need Node.js 22.18 or later. Run `npm ci`, then `npm run build`, then `npm run preview`.
- **Self-host.** Serve `dist/` over HTTPS with any static file server, or fork the repository and deploy it to a static host.
- **Accounts and sharing** are optional. See [docs/AUTO-HEBERGEMENT.md](docs/AUTO-HEBERGEMENT.md); it is written in French.
- **License:** [GNU AGPL v3 or later](LICENSE). If you offer a modified version to others over a network, you must offer them its source code.
