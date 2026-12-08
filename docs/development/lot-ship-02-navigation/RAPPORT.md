# Lot ship 02 — Retour arrière et adresses par écran

Date : 2026-12-05. Branche : `claude/live-activity-video` (HEAD `708cf72`), par-dessus le lot 1 non commité. Source : [audit-ship-2026-12-05.md](../../audit-ship-2026-12-05.md), lot 2 (🔴 n°4, 🟡 n°23).

**Aucun commit, push, déploiement ni changement distant.**

## Ce qui a changé

| Constat | Avant | Maintenant |
|---|---|---|
| n°4 Le bouton retour quitte Détours | Adresse toujours `/`, `history.length` inchangé, le retour sortait de l'appli | Chaque écran a son adresse : `#/carnet/<id>/<vue>`. Retour : vue → vue précédente → carnet → accueil, sans quitter l'appli. Avance (`→`) marche aussi. Une adresse de vue ouvre cette vue et survit au rechargement. Un lien direct reçoit l'accueil « sous » lui : le premier retour mène à « Mes voyages ». |
| n°23 Le focus reste sur `body` | Le lecteur d'écran n'annonçait pas le nouvel écran | Après un changement d'écran demandé (menu, bouton « Mes voyages », retour/avance), le focus va sur le `h1` de l'écran (`tabIndex=-1`, sans défilement). Au premier chargement, le focus du navigateur n'est pas touché. |

Détails de comportement :
- L'adresse est dans le *hash* : le shell PWA (un seul `index.html`, hors ligne) sert tous les écrans sans configuration serveur.
- Les ancres `#main`, `#journeys-main` (liens d'évitement) et `#invite=…` ne sont pas des adresses d'écran : elles sont ignorées par le routage. Les invitations marchent comme avant (test dédié).
- Une adresse vers un carnet absent de l'appareil revient à l'accueil.
- L'adresse appartient au compte présent au chargement : après un changement de compte, le carnet de l'ancien compte n'est pas rouvert.
- Une modale ouverte reste ouverte si on fait « retour » (aucune saisie perdue).

### Fichiers

- Nouveau `src/route.ts` : lecture/écriture de l'adresse, entrées d'historique marquées, accueil inséré sous un lien direct, focus du titre.
- `src/App.tsx` : la vue initiale vient de l'adresse si elle désigne ce carnet ; chaque changement de vue écrit l'adresse ; écoute `popstate` ; `h1` focalisables.
- `src/components/JourneysApp.tsx` : carnet initial depuis l'adresse ; le bouton « Mes voyages » ajoute une étape d'historique ; retour/avance entre accueil et carnet ; focus sur « Mes voyages » au retour.
- `src/hooks/useTravelState.ts` : correctif d'une perte de données entre onglets (voir plus bas).
- Tests : nouveau `tests/e2e/navigation-history.spec.ts` (5 cas). `tests/e2e/trip-timing.spec.ts` ajusté : il simulait le retour à l'accueil en vidant la mémoire de session puis en rechargeant ; désormais l'adresse décide, le test remet donc aussi l'adresse d'accueil.

## Régression du lot 1 trouvée et corrigée ici

La suite complète a révélé que `audit-features` « deux onglets conservent des notes distinctes » échouait à chaque essai depuis le lot 1 (il passe sur HEAD). Le rapport du lot 1 l'annonçait à tort comme vert.

Cause, établie par instrumentation : au démarrage, chaque onglet réécrivait son carnet même sans changement. `localStorage` arrive aux autres onglets de façon asynchrone ; l'onglet qui démarrait relisait une copie périmée et effaçait la note que l'autre onglet venait d'écrire. La faille existait avant le lot 1 ; le lot 1 n'a fait que décaler le minutage.

Correctif : un onglet n'écrit plus rien quand rien n'a changé chez lui (il adopte simplement la dernière version). Les écritures réelles gardent la fusion existante.

## Statut des vérifications

| Vérification | Résultat |
|---|---|
| `tsc` app et tests, `eslint . --max-warnings 0` | ✅ |
| `node --test tests/*.test.mjs` | ✅ 345/345 |
| Nouveau `navigation-history.spec.ts` | ✅ 5/5 |
| Suite e2e complète (270 tests, avant les deux derniers correctifs) | 257 ✅ / 13 ❌. 10 échecs existent déjà sur HEAD (`iphone-glass` ×1, `travel-delight` ×8, `travel-delight-visibility` ×1). 3 étaient dus au lot 2 (`l4-status`, `assistant` changement de compte, `trip-timing`) : corrigés, puis repassés ✅. |
| Relance ciblée finale (navigation, audit-features, formulaires, journey, multi-trip, fluid-navigation, raccourcis, PWA, l4-status, trip-timing) | ✅ 62/62 |
| `assistant.spec.ts:78` (révision pendant un verrou) | ⚠️ instable, déjà sur HEAD (2 échecs sur 6 sur HEAD) : non attribuable à ce lot |
| `npm run build` puis `scripts/smoke-common-sharing.mjs` (profils jetables, API simulée) | ✅ |
| `scripts/smoke-pwa-mobile.mjs` (compilé, hors ligne, 4 langues, 40 mises en page) | ✅ |
| Captures 1440 et 390 px, clair et sombre | ✅ `captures/`, aucun débordement ; focus sur le `h1` vérifié |
| Suite e2e complète *après* les deux derniers correctifs | ⏸ pas relancée en entier (seulement les fichiers ciblés ci-dessus) |
| `npm run verify:local`, Safari/WebKit, appareil réel, services distants | ⏸ pas lancés |

## Préservation

- Instantané d'avant le lot : `C:\Users\eliot\Documents\detours-lot-ship-02-recovery-20261205\` (bundle, statut, diff, copie de `src/` et `tests/`).
- Les tests ont réécrit 102 fichiers de preuves d'anciens lots (captures, matrices). Les versions régénérées sont archivées dans l'instantané (`gate-regenerated*`, `smoke-regenerated`) ; les fichiers du dépôt ont retrouvé leurs octets d'avant le lot (vérifié : `git apply -R --check` sur les 16 fichiers déjà modifiés avant, et retour à HEAD pour les autres).
- `lot-ship-02.patch` contient uniquement ce lot (par rapport à l'état après le lot 1). `git apply -R --check` : ✅. SHA256 `10E0BE72F58523FCA52EBE6493F77C07BA82456F2DFA91F8705F44DE2C184F93`.
- Incident : une commande de ce lot a écrit par erreur dans l'ancien prototype `C:\Users\eliot\Documents\GitHub\app-vacances-27`. `src/App.tsx` y a été remis à l'identique ; il reste un fichier parasite non suivi `src/components/JourneysApp.tsx` (copie de l'`App.tsx` du prototype) dont la suppression a été refusée par l'outil : à supprimer à la main.

## Report sur la version avec la fresque

La branche de la fresque ne touche que `JourneysApp.tsx` parmi les fichiers de ce lot ; les changements du lot 2 dans ce fichier sont localisés (import, état initial, `open`, deux effets, `h1`). Une fusion d'essai reste à refaire au moment de la fusion.
