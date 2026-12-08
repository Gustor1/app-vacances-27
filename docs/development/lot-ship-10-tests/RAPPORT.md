# Lot ship 10 — Réparation des contrôles en retard

Date : 7 décembre 2026. Branche `claude/live-activity-video`, HEAD `708cf72`. Rien n'est commité, poussé ni déployé.

Demande : réparer les 8 contrôles que les lots 1 à 8 avaient laissés en retard (7 scripts `smoke-*` et `iphone-glass:32`). Ces contrôles empêchaient `npm run verify:local` d'aller au bout.

Copie de secours d'avant ce lot : `C:\Users\eliot\Documents\detours-lot-ship-10-recovery-20261206`. Le contrôle d'application à l'envers passe.

**Aucun code de l'application n'a changé.** Seuls 7 scripts de contrôle et 1 test ont été modifiés.

## Les 8 réparations

| Contrôle | Cause | Réparation |
|---|---|---|
| `smoke-l5-now`, `smoke-companion` | Depuis le lot 7, « Voir Maintenant » est dans le menu « ⋯ » du carnet. | Le script ouvre le menu avant de cliquer, comme le font les tests e2e avec `notebookMenu()`. |
| `smoke-assistant` | Même cause pour « Assistant du carnet » et « Exporter le carnet ». | Idem, 4 clics corrigés. |
| `smoke-places`, `smoke-planning-import` | Même cause pour « Exporter le carnet » : le téléchargement attendu ne partait jamais. | Idem. |
| `smoke-l8-release` | Depuis le lot 2, recharger la page garde l'adresse du carnet (`#/carnet/…`) au lieu de revenir à l'accueil. Le bouton « Ouvrir … » de la carte n'est donc pas à l'écran. | Retour explicite à `#/` avant le rechargement. |
| `smoke-ui` (1) | Le script vérifiait que les onglets de l'accueil étaient stylés en exigeant un arrondi d'au moins 20 px. Le lot 8 l'a fixé à 6 px. | Le script compare l'arrondi au jeton `--radius-xs`. Un bouton sans style n'a pas d'arrondi, donc la vérification garde son sens. |
| `smoke-ui` (2) | « Supprimer » sur une carte est dans le menu « ⋯ » de la carte (lot 7). | Le script ouvre ce menu. |
| `smoke-ui` (3) | Le script lisait le nom du projet Supabase dans `.env.local`, qui contient ta vraie adresse. Le build testé utilise l'adresse de test passée par `verify:local` (`detourstest`). Les réponses simulées visaient donc le mauvais projet, et l'erreur de synchronisation n'arrivait jamais. | Le script prend d'abord `VITE_SUPABASE_URL` de l'environnement, comme le build. Ta vraie adresse n'est plus utilisée par ce test. |
| `iphone-glass:32` | La bulle du dock se pose exactement sur le bouton (x 162, largeur 66), mais environ une demi-seconde après les 70 images que le test échantillonne. Le test mesurait la bulle pendant sa fermeture. | Le test attend `data-phase="rest"` avant de mesurer. La tolérance stricte de 1 px est gardée. Résultat : 10 passages sur 10. |

`smoke-common-sharing` lit `.env.local` de la même façon, mais il passe. Je n'y ai pas touché.

Préparation de l'environnement, avec ton accord :
- PGlite 0.6.1 était déjà installé au lot 9 (`Documents\detours-test-tools`).
- WebKit 26.6 de Playwright a été installé (`ms-playwright\webkit-2359`).

## Résultat de `npm run verify:local`

**En échec, sur 1 seule étape sur 35** (`globalGatePassed=false`, `sourceUnchanged: true`).

| Étapes | Résultat |
|---|---|
| 1 à 26 : types, lint, unitaires, build, service worker, intégrité, SQL L6, tests navigateur retenus, palettes (37 réussis, `iphone-glass` compris), planning simulé, états L4/L5/L6, les 9 `smoke-*`, kit JSON, PDF/DOCX, compagnon, souvenirs | ✅ toutes réussies |
| 27 : « assistant navigateur » | ❌ 13 réussis, 1 échec : `assistant.spec.ts:79`. **C'est un vrai bug, détaillé ci-dessous.** |
| 28 à 35 : non atteintes par la porte, lancées à part en diagnostic (assistant compilé, mascotte ×2, lieux, PWA mobile, mise à jour Chrome **et WebKit**, titre d'installation, planning compilé) | ✅ toutes réussies (`mesures/diagnostic-8-etapes-restantes.log`). Un diagnostic ne remplace pas une porte verte. |

Preuves : `mesures/verify-local.log` et `mesures/verify-local-validation.json`.

## Bug trouvé : un onglet peut écraser la note d'un autre onglet (non corrigé)

Le test `assistant.spec.ts:79` simule ce cas :
1. Un deuxième onglet tient le verrou d'écriture du carnet.
2. L'assistant confirme une action.
3. Pendant l'attente, l'autre onglet écrit une note, puis rend le verrou.

L'assistant doit alors refuser (« Le carnet ou les droits ont changé ») et garder la note de l'autre onglet.

Une sonde temporaire (supprimée ensuite) a mesuré ce qui se passe vraiment : **dans 5 cas sur 6, l'assistant enregistre quand même, et la note de l'autre onglet est perdue**, remplacée par l'ancienne valeur, sans aucun message.

| Code | Échecs du test |
|---|---|
| HEAD `708cf72`, copie propre | 3 sur 15 |
| Après les lots 1 à 8 | 15 sur 15 |
| Code actuel (lots 1 à 9) | 13 sur 15 |

Le défaut existait donc avant l'audit, et les lots 1 à 8 l'ont rendu bien plus fréquent. Je n'ai pas cherché quel lot.

Cause probable :
- `commitAssistant` relit bien le carnet dans `localStorage` sous le verrou. La logique est juste.
- Mais dans Chromium, une écriture `localStorage` faite par un autre onglet arrive dans cet onglet de façon asynchrone, alors que le verrou (Web Locks) est rendu tout de suite. L'assistant peut donc obtenir le verrou avant de voir la note, et comparer avec une copie périmée.
- Les écritures ordinaires du carnet (`write()` sous verrou) relèvent du même mécanisme. Elles n'ont pas été mesurées.

**Ce n'est pas un test à assouplir.** Le test fait son travail. La correction touche à la façon dont les onglets partagent les données : c'est un choix de conception. Je ne l'ai pas fait dans ce lot.

## Tests non faits

Safari sur iPhone réel, vrai compte Supabase, publication.

## Préservation

- Les captures et fichiers `docs/` régénérés par la porte sont archivés dans `gate-regenerated/` de la copie de secours, puis remis en état.
- Les 6 nouvelles captures créées par `smoke-l5-now` et `smoke-ui` (qui vont maintenant plus loin) ont été déplacées dans la même archive. La liste des fichiers non suivis est identique à celle d'avant le lot.
- Le dossier `test-results/` (sortie Playwright ignorée par git) a été vidé.

## Fichiers

`lot-ship-10.patch` : 8 fichiers, depuis la copie de secours.
- SHA256 : `7C3F21F74F3B517FCDF0AA249759A6C112C41A1DEC307B7E26771A801F65B803`
- Contrôle `git apply -R --check` : OK.
- Contenu : `scripts/smoke-assistant.mjs`, `smoke-companion.mjs`, `smoke-l5-now.mjs`, `smoke-l8-release.mjs`, `smoke-places.mjs`, `smoke-planning-import.mjs`, `smoke-ui.mjs`, et `tests/e2e/iphone-glass.spec.ts`.
