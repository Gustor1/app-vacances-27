# Lot ship 11 — Ne plus perdre les modifications d'un autre onglet

Date : 7 décembre 2026. Branche `claude/live-activity-video`, HEAD `708cf72`. Rien n'est commité, poussé ni déployé.
Copie de secours d'avant le lot : `C:\Users\eliot\Documents\detours-lot-ship-11-recovery-20261207`. Le contrôle d'application à l'envers passe.

## Le problème

Le carnet est protégé par un verrou d'écriture (Web Locks) partagé entre les onglets. Un onglet relit le carnet sous ce verrou avant d'écrire.

Mais dans Chrome, une écriture `localStorage` faite par un onglet arrive **en différé** dans les autres, alors que le verrou, lui, est rendu tout de suite. Un onglet pouvait donc obtenir le verrou avant de voir ce que le précédent venait d'écrire. Il fusionnait alors avec une copie périmée et écrasait cette écriture, **sans aucun message**.

Mesures sur `tests/e2e/ship-lot11.spec.ts`, qui couvre deux cas :

- une modification ordinaire (notes personnelles) pendant qu'un autre onglet écrit une note d'étape ;
- une action de l'assistant dans la même situation.

| Mesure | Avant le lot | Après le lot |
|---|---|---|
| Les deux cas, 5 passages chacun | **8 échecs sur 10**. Les deux cas échouent : la note de l'autre onglet est remplacée par l'ancienne valeur. | — |
| Les deux cas, 10 passages chacun | — | **20 réussites sur 20**. Modification ordinaire : les deux notes sont gardées. Assistant : l'action est refusée avec « Le carnet ou les droits ont changé », et rien n'est perdu. |
| `assistant.spec.ts:79` (même scénario, test existant) | 13 à 15 échecs sur 15 (déjà 3 sur 15 sur HEAD) | voir la section Tests |

Ces tests simulent deux onglets d'un même profil Chrome. Le cas réel est plus rare (deux onglets du même carnet modifiés à quelques millisecondes d'écart), mais la perte était silencieuse.

## La correction

Nouveau module `src/fresh-lock.ts`, avec la fonction `withFreshLock(nom, travail, aÉcrit, options)` :

- Chaque écriture protégée laisse, sous le verrou, un **jeton** à deux endroits :
  - dans **IndexedDB**, que tous les onglets lisent de façon cohérente ;
  - dans `localStorage` (clé `detours-fresh-v1:<verrou>:token`), juste **après** les données. Il atteint donc les autres onglets dans le même ordre que les données.
- L'onglet suivant, une fois le verrou obtenu, compare les deux jetons. Tant que son jeton `localStorage` est en retard sur IndexedDB, les données qu'il lirait sont périmées : il **attend** qu'elles arrivent (en pratique quelques millisecondes).
- **Délai de sécurité de 3 s.** Il ne sert que si un onglet s'est fermé entre ses deux écritures de jeton. Les jetons sont alors réalignés pour ne plus attendre ensuite.
  - Une modification ordinaire s'enregistre comme avant.
  - Une action stricte (assistant, annulation d'un déplacement) est refusée une fois avec le message habituel, et peut être relancée.
- Les écritures faites hors de ce verrou (synchronisation du compte, restauration) ne laissent pas de jeton, et personne ne les attend : rien ne change pour elles.
- Sans IndexedDB, tout se comporte exactement comme avant.

Le verrou est appliqué à :
- `src/hooks/useTravelState.ts` : la sauvegarde ordinaire du carnet, l'assistant (strict) et l'annulation d'un déplacement d'étape (strict) ;
- `src/components/JourneysApp.tsx` : la modification d'un voyage depuis l'accueil (même verrou que le carnet ouvert) et l'enregistrement de Mon monde.

La clé `detours-fresh-v1:` n'entre ni dans les sauvegardes (`backup.ts` ne garde que les clés de voyage, de monde, de préférences et de sources), ni dans les listes de voyages, ni dans les écouteurs `storage` (tous filtrent par clé).

## Tests

### Tests propres au lot

| Vérification | Résultat |
|---|---|
| `tests/fresh-lock.test.mjs` (8 tests unitaires : lecture immédiate sans écriture protégée ; attente d'une écriture en retard ; abandon après le délai ; refus strict puis réalignement ; écriture ordinaire après délai ; jeton inchangé si rien n'est écrit ; clé qui ne ressemble jamais à une clé de voyage ; sans IndexedDB) | ✅ 8/8 |
| `tests/e2e/ship-lot11.spec.ts`, 10 passages de chaque cas | ✅ 20/20 (8 échecs sur 10 avant le lot) |
| `assistant.spec.ts:79`, 15 passages | ✅ 15/15 (13 à 15 échecs sur 15 avant) |
| Specs e2e voisins (assistant, multi-onglets, sauvegarde, souvenirs, Mon monde, lots 6, 7 et 9, voyage, L6, `travel-delight`) | ✅ 113 réussis. Les 8 échecs connus de HEAD dans `travel-delight` restent identiques. Celui de l'annulation de déplacement (`:112`) échoue sur la même assertion sur HEAD. |

### `npm run verify:local` : trois passages

Chacun des deux premiers passages a trouvé un vrai problème causé par le lot. Les deux sont corrigés :

1. **Passage 1** : échec à l'étape « états L4/L5/L6 ». Un test liste les clés qui finissent par la clé d'un voyage. Mon repère `detours-fresh-v1:<verrou>` finissait de la même façon, avec une valeur qui n'est pas du JSON. Le repère finit maintenant par `:token`, et un test unitaire le garantit. Aucun code de l'application ne filtre les clés de cette façon.
2. **Passage 2** : 33 étapes sur 35 réussies, puis échec à « mise à jour Chrome et WebKit ». Ce contrôle exige que `localStorage` reste identique pendant une mise à jour de l'app. Or un enregistrement qui n'écrivait rien renouvelait quand même le repère. Maintenant `write()` indique s'il a vraiment écrit, et le repère n'est renouvelé que dans ce cas. Le contrôle passe ensuite, seul.
3. **Passage 3** : **en échec** (`globalGatePassed=false`, `sourceUnchanged: true`).
   - Les étapes 1 à 8 réussissent.
   - L'étape 9 « tests navigateur retenus » échoue : 92 réussis, 1 échec, `fluid-navigation.spec.ts:27` (« Resulting promise was garbage collected » pendant la mesure de l'animation du dock).
   - **Cet échec n'est pas lié au lot** : 4 échecs sur 10 sur le code du lot, et 4 sur 10 sur une copie du code d'avant le lot, avec la même erreur. Les passages 1 et 2 l'avaient réussi. C'est une instabilité de ce test, à traiter à part.
   - Les 26 étapes suivantes, que la porte n'a pas atteintes, ont été lancées à part en diagnostic sur le code final : **26/26 réussies**, dont l'assistant, la mise à jour Chrome **et WebKit**, la PWA, les souvenirs et la restauration. Un diagnostic ne remplace pas une porte verte.

Preuves : `mesures/verify-local-passage-1.log`, `-2.log`, `-3.log`, `mesures/verify-local-passage-3-validation.json` et `mesures/diagnostic-26-etapes.log`.

### Préservation

- Les fichiers `docs/` régénérés par les tests ont été archivés dans `gate-regenerated/` de la copie de secours, puis remis en état.
- Le contrôle d'application à l'envers de `tracked.diff` passe.
- La liste des fichiers non suivis est identique à celle d'avant le lot, plus les 4 nouveaux fichiers du lot.
- Le dossier `test-results/` (sortie Playwright ignorée par git) a été vidé.

## Fichiers

`lot-ship-11.patch` : 5 fichiers, depuis la copie de secours.
- SHA256 : `0E4E1D6DE62032A5E25029EC86E20B68C7392C61AF07B3CBA9378ACEED5B604C`
- Contrôle `git apply -R --check` : OK.

Contenu :
- **Nouveaux fichiers** : `src/fresh-lock.ts`, `tests/fresh-lock.test.mjs`, `tests/e2e/ship-lot11.spec.ts`.
- **Fichiers modifiés** : `src/hooks/useTravelState.ts`, `src/components/JourneysApp.tsx`.

## Limites

- **La restauration d'une sauvegarde** écrit les voyages sous les verrous `detours-restore` et `WORLD_KEY`, pas sous le verrou de chaque voyage. Elle ne laisse pas de jeton. Ce n'est pas nouveau ; à reprendre à part si tu veux la protéger aussi.
- **Une clé `detours-fresh-v1:` minuscule** (un identifiant) reste dans `localStorage` par voyage modifié, et n'est pas effacée quand le voyage est supprimé.
- **Testé dans Chromium seulement** (Playwright). Non testés : Safari/WebKit en deux onglets, iPhone réel, vrai compte Supabase.
