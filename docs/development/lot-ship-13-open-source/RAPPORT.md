# Lot ship 13 — Version open source (AGPL), sans ton voyage

Date : 8 décembre 2026. Branche `claude/live-activity-video`, HEAD `c61c336`. Rien n'est commité, poussé ni déployé.

Copie de secours d'avant le lot : `C:\Users\eliot\Documents\detours-lot-ship-13-recovery-20261208`. Les fichiers retirés du dépôt y sont conservés, dans `removed/`.

## Résultat

**`npm run verify:local` réussit : 35 étapes sur 35.**

- `sourceUnchanged: true`, aucune étape non exécutée ;
- build `8bf445cccb79…` ;
- preuves dans la copie de secours : `mesures/verify-local.log` et `mesures/verify-local-validation.json`.

Le contrôle a régénéré 82 captures et fichiers de preuves historiques dans `docs/`. Ils sont archivés dans `gate-regenerated/`, puis remis à l'identique.

Une seule modification est venue après ce contrôle : le prototype statique `prototypes/visual-review/app.js`, qui n'est pas testé. Seul `node --check` a été lancé dessus, et il passe.

## Ton voyage est retiré de l'application

Ces éléments venaient de ton vrai voyage en Chine :

- l'itinéraire de Shenzhen à Suzhou et ses notes ;
- les 130 adresses de tes notes bonus ;
- les deux documents d'origine ;
- les trajets et les conseils propres à ton parcours.

| Avant | Maintenant |
| --- | --- |
| `src/data/trip.ts` : ton itinéraire, 7 villes, 17 jours | Exemple **fictif** : Pékin, Xi'an, Hangzhou (à compléter), Wuzhen. 4 villes, 6 jours |
| `src/data/bonus.ts` : 130 adresses « selon tes notes » | 10 envies génériques fictives (canard laqué, thé Longjing…) |
| `src/data/legacy-catalog.ts` : copie de ton itinéraire | Supprimé |
| `public/documents/planning-original.md` et `bonus-original.md` | Documents fictifs au même format |
| `TravelTools.tsx` : tes trajets et tes conseils (radeau à Yangshuo, Xianggong, Chongqing) | 3 trajets de l'exemple. Seuls les conseils génériques restent : 12306, paiements |
| Traductions de ces textes (en, zh, es) | Retirées ou remplacées |
| Titre du nouvel exemple « Chine 2027 » | « Exemple · Chine ». Un ancien carnet migré garde son titre |
| `package.json` : `carnet-chine-2027` | `detours` |

Fichiers personnels retirés de la racine, avec une copie dans `removed/` :

- `GUIDE-DEMARRAGE-CLAUDE-CODE.md` : équipe Vercel, organisation Supabase, adresse de la bêta ;
- `DOSSIER_VISION_DETOURS_STUDIO.md` et `MISSIONS_IA_NUIT_DETOURS_STUDIO.md` : e-mails et téléphones de tiers ;
- `CHECKLIST_PERSONNELLE_DETOURS_STUDIO.md`.

Ces autres traces ont aussi été nettoyées :

- l'ancien README devient `docs/development/GUIDE-FONCTIONNEL.md`, sans les liens vers ta bêta ;
- le prototype `visual-review` affichait tes dates et tes villes, remplacées par celles de l'exemple.

## Sécurité de ton propre carnet

Avant ce lot, un carnet qui suivait le catalogue intégré était fusionné avec lui à chaque ouverture (`useTravelState.ts`). Ton vrai carnet « Chine 2027 » était dans ce cas. Changer l'exemple lui aurait ajouté les villes fictives et retiré celles que tu n'avais pas modifiées.

Corrections :

- un carnet existant n'est plus jamais fusionné avec l'exemple ;
- `chinaTrip(état)` (migration et import des anciens formats) garde les villes et les envies du carnet tel quel ;
- les nouveaux exemples ne suivent plus de catalogue (`followsCatalog: false`).

## Licence, documentation et archive

- **`LICENSE`** : texte officiel de la GNU AGPL v3, 661 lignes en ASCII. Il est copié d'une copie locale (`VoiceStudio/.../AGPL-3.0.txt`), sans téléchargement. `package.json` et `package-lock.json` déclarent `AGPL-3.0-or-later`, et `"private": true` est conservé.
- **`README.md`** : nouveau, pour les utilisateurs, en français avec un résumé en anglais. Il couvre les données locales, les services publics contactés (OpenStreetMap, Wikidata/Commons, Frankfurter), l'installation (archive, sources, serveur, fork) et la licence.
- **`docs/AUTO-HEBERGEMENT.md`** : brancher son propre Supabase, configurer Google, variables publiques, activer la collaboration.
- **`npm run package:release`** (`scripts/package-release.mjs`) :
  - compile en vidant de force les variables Supabase ;
  - refuse d'empaqueter si `dist/` contient une adresse `*.supabase.co` ou celle de `.env.local` ;
  - écrit `release/detours-<version>.zip` (dossier `app/`, `LICENSE`, `LISEZMOI.txt`) et son SHA-256 ;
  - le dossier `release/` est ignoré par Git.

Essai de l'archive produite (`detours-1.0.0.zip`, 124 fichiers, 11,4 Mo) :

- décompressée avec `Expand-Archive`, son contenu est identique à `dist/` ;
- servie avec `python -m http.server`, l'exemple fictif s'ouvre sur Pékin et le service worker est actif ;
- un rechargement hors ligne fonctionne ;
- aucune requête n'est partie vers Supabase. Seules les tuiles OpenStreetMap ont été demandées.

## Tests modifiés

Tests unitaires : `data`, `journeys`, `persistence`, `beta`, `planning-parser`.

Tests navigateur : `journey`, `audit-features`, `audit-corrections`, `fluid-navigation`, `multi-trip`, `navigation-shortcuts`, `preferences`, `world-languages`, `full-backup`.

Scripts : `smoke-production`, `smoke-app-update`, `smoke-pwa-mobile`.

Ce qui change dans ces tests :

- ils visent les étapes de l'exemple fictif au lieu des tiennes ;
- deux tests créaient « Pékin » et « Hangzhou », qui existent maintenant dans l'exemple : ils créent désormais Nankin et Qingdao.

Résultats avant le contrôle complet :

- 362 tests unitaires sur 362 ;
- tests navigateur ciblés : 83, puis 8, puis 51, tous verts après correction ;
- `typecheck` et `lint` passent.

## Nettoyage de `docs/` (seconde partie du lot)

Méthode : OCR Windows intégré (`Windows.Media.Ocr`) sur les 1 365 images de `docs/`, puis recherche de mots de ton itinéraire (villes, étapes, adresses, « Chine 2027 », bêta).

- **328 captures** montraient ton carnet (327 trouvées par l’OCR, plus 1 image illisible). Chacune est remplacée, sous le même nom, par une image neutre « Capture retirée ». Les liens des rapports restent valides. Liste : `captures-remplacees.txt`.
- **32 traces Playwright** (`trace.zip`, `.trace`, `.network`) sont supprimées : elles contenaient des instantanés complets des pages.
- **14 instantanés de page** sont vidés et remplacés par une note, en gardant leur nom : `error-context.md`, `assessment-a/*.txt`, `observations.json`.
- Dans le journal du lot 11, la ligne qui contenait l’état complet de ton carnet est remplacée.
- Dans 4 évaluations du planning, les noms de tes villes deviennent « Étape 1 » à « Étape 6 ».
- Une phrase sur tes réservations (`docs/audit-2026-10-02.md`) et tes dates de voyage (`design-review…/REPORT.md`) sont retirées.
- L’équipe Vercel, l’organisation Supabase, les adresses de bêta et de production et les identifiants de projet et de déploiement sont masqués dans `docs/` et `PLAN-ACTION.md` (73 fichiers).

Ce qui reste volontairement :

- de simples noms de villes (par exemple « Shenzhen ») dans du code de test, des patchs historiques et des rapports ;
- l’exemple de saisie « Jardin de l’Humble Administrateur », un lieu public.

Limites :

- l’OCR repose sur des mots-clés : une capture qui n’afficherait que du chinois, ou très peu de texte, peut avoir échappé au tri ;
- un échantillon des images non retenues a été relu : il montrait des carnets fictifs (Kyoto, Japon, Lyon, Mars).

## Ce qui reste

1. **L’historique Git** contient toujours ton itinéraire, tes notes bonus, les captures et les fichiers retirés : le dépôt est déjà public. Les effacer demande de réécrire l’historique et de forcer la publication. C’est destructif, et cela demande ton accord explicite.
2. **La mention de copyright** du README est « les contributeurs de Détours ». Mets ton nom si tu préfères.
3. **Le texte de la licence** est une copie locale : compare-le à `https://www.gnu.org/licenses/agpl-3.0.txt` avant publication.
4. **Rien n’est publié.** Aucune *Release* GitHub n’est créée, rien n’est commité ni poussé.

## Statut

| | |
| --- | --- |
| Implémenté | Oui |
| Testé localement | Oui : porte complète verte et archive essayée |
| Service réel (Supabase, Google) | Non vérifié : non concerné |
| Appareil physique | Non vérifié |
| Publié | Non |
