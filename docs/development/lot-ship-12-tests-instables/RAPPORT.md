# Lot ship 12 — Deux tests instables, et la porte complète enfin verte

Date : 8 décembre 2026. Branche `claude/live-activity-video`, HEAD `708cf72`. Rien n'est commité, poussé ni déployé.
Copie de secours d'avant le lot : `C:\Users\eliot\Documents\detours-lot-ship-12-recovery-20261208`. Le contrôle d'application à l'envers passe.

**Aucun code de l'application n'a changé.** Seuls un test et un script de contrôle ont été modifiés.

## Résultat

**`npm run verify:local` réussit : 35 étapes sur 35.**

- `globalGatePassed=true`
- `sourceUnchanged: true`
- build `8e92682b50b7…`

C'est la première porte complète verte de la série d'audit (lots 1 à 12, avec les corrections des lots 9 à 11 en place).

Preuves : `mesures/verify-local-passage-2-reussi.log` et `mesures/verify-local-passage-2-validation.json`.

## Les deux réparations

### `tests/e2e/fluid-navigation.spec.ts:27` (bulle du dock qui fait demi-tour)

**Mesure avant la réparation**
- 13 à 15 échecs sur 20, avec l'erreur « Resulting promise was garbage collected ».
- Même taux d'échec (4 sur 10) sur une copie du code d'avant le lot 11 : le problème est antérieur.

**Diagnostic**
- Une sonde a suivi chaque étape du script lancé dans la page. Il va jusqu'au bout (« returned ») et rend bien ses mesures.
- C'est son résultat qui se perd côté Playwright : les clics sur le dock changent l'adresse `#/…` pendant que Playwright attend ce résultat.
- Aucun rechargement de page.
- `requestAnimationFrame` ne s'arrête jamais : environ 8 ms par image, mesuré.
- Première hypothèse fausse : ajouter une minuterie de secours à chaque attente d'image ne changeait rien (15 échecs sur 20).

**Réparation**
- Le script d'échantillonnage tourne seul dans la page et dépose ses mesures dans `window.motion`. Le test les lit une fois prêtes.
- Ce qui est mesuré ne change pas : mêmes images, même clic de retour, même lecture synchrone de la position au demi-tour.

**Résultat** : 30 réussites sur 30 pour ce test, et 100 sur 100 pour tout le fichier lancé 10 fois.

### `scripts/smoke-install-manifest.mjs` (titre d'installation Chrome avec un ancien manifeste en cache)

**Mesure avant la réparation**
- 3 échecs sur 5.
- Déjà 1 échec sur 5 sur une copie propre de HEAD.

**Diagnostic**
- Après la fermeture du dernier onglet de l'app, le script interrogeait les service workers via `context.serviceWorkers()`, pour vérifier que la mise à jour avait supprimé l'ancien cache.
- Une fois aucune fenêtre ouverte, Chromium peut arrêter ce worker et le retirer de cette liste. Il ne restait alors plus rien à interroger, et la vérification échouait alors que la mise à jour avait bien eu lieu.
- Rouvrir l'app pour lire les caches ne convient pas non plus : l'ancien worker reprend alors la main avant l'activation de la mise à jour (10 échecs sur 10, essai écarté).
- Lire les caches depuis un onglet vierge via `CacheStorage` n'est pas possible non plus : le protocole exige une page du site.

**Réparation**
- Un onglet vierge, qui ne compte pas comme une fenêtre de l'app, suit les versions du service worker via `ServiceWorker.workerVersionUpdated`.
- La version en attente n'atteint l'état `activated` qu'une fois son gestionnaire `activate` terminé, c'est-à-dire une fois l'ancien cache supprimé.
- Le script rouvre ensuite l'app et vérifie directement que `a-l-est-previous-test` a disparu.

**Résultat** : 10 réussites sur 10.

## Passages de `verify:local`

1. **Passage 1** : 34 étapes réussies, dont `fluid-navigation` réparé. Échec sur le titre d'installation, la seconde instabilité, réparée ensuite.
2. **Passage 2** : ✅ **35 étapes sur 35.**

## Non vérifié

Safari ou iPhone réel, vrai compte Supabase, publication. La porte locale ne prouve pas non plus que le dossier `dist` qu'elle produit peut être publié tel quel.

## Préservation

- Les fichiers `docs/` régénérés par les tests ont été archivés dans `gate-regenerated/` de la copie de secours, puis remis en état.
- Le contrôle d'application à l'envers passe.
- La liste des fichiers non suivis est identique à celle d'avant le lot, plus ce dossier de rapport.
- `test-results/` (sortie Playwright ignorée par git) a été vidé.

## Fichiers

`lot-ship-12.patch` : 2 fichiers, `tests/e2e/fluid-navigation.spec.ts` et `scripts/smoke-install-manifest.mjs`.
- SHA256 : `3F5014D8604ED85BE0DF76BC9E1EF2D06B7618AED967CB5D01DC41E13FBE84B7`
- Contrôle `git apply -R --check` : OK.
