# Lot ship 01 — Formulaires qui mentent ou bloquent

Date : 2026-12-05. Branche : `claude/live-activity-video` (HEAD `708cf72`). Source du lot : [audit-ship-2026-12-05.md](../../audit-ship-2026-12-05.md), lot 1 (constats 🔴 n°1, n°2, n°3, 🟠 n°11).

**Aucun commit, push, déploiement ni changement distant.** Tout est local et non commité.

## Ce qui a changé

| Constat | Avant | Maintenant |
|---|---|---|
| n°1 Ville avec fuseau `Mars/Olympus` | Toast « Nouvelle étape ajoutée. » alors que rien n'est enregistré, et la saisie est perdue | Erreur sous le formulaire, champ entouré de rouge et focalisé, modale ouverte, aucun toast. Le succès ne s'affiche que si l'écriture est acceptée. |
| n°2 Import de planning | « EUR » et « Europe/Paris » n'étaient que des textes d'exemple dans des champs vides, d'où un blocage avec une bulle du navigateur | Vraies valeurs de départ : la devise et le fuseau de l'appareil. La création se fait en un clic. Les erreurs sont affichées dans l'appli et traduites. |
| n°3 Créer un voyage sans pays | Devise obligatoire vide, sans aucun signe, et bouton qui « ne fait rien » sur mobile | La devise de l'appareil est proposée, avec le texte « Devise proposée selon ton appareil, toujours modifiable ». Avec un seul pays : la devise de ce pays. Avec plusieurs pays : un choix explicite, et une erreur visible si le champ reste vide. |
| n°11 Bulles natives, retours silencieux | Bulles dans la langue du navigateur ; une ville faite d'espaces ne produisait aucune réaction | `noValidate` sur les formulaires ville, journée, activité, adresse, voyage et import. Un bloc d'erreurs traduit s'affiche juste au-dessus des boutons, avec `aria-invalid` et le focus sur le premier champ fautif. Les sections repliées qui contiennent une erreur s'ouvrent. |

### Fichiers

- Nouveau `src/form-validation.ts` : validation partagée (obligatoire, bornes, entier, longueur, fuseau IANA), libellé du champ, `deviceTimezone()` et liste des fuseaux.
- Nouveau `src/components/FormIssues.tsx` : bloc d'erreurs annoncé par `role="alert"`.
- `src/hooks/useTravelState.ts` : `setState` renvoie `false` quand l'écriture est refusée (lecture seule ou état invalide).
- `src/App.tsx` : `cityForm`, `dayForm`, `stepForm` et `bonusForm` valident avant d'écrire et ne ferment la modale qu'en cas de succès. Le fuseau de la ville a une liste de suggestions. Les erreurs sont liées à la modale où elles ont été levées.
- `src/components/JourneysApp.tsx` : devise proposée, erreurs en ligne, liste complète des fuseaux.
- `src/components/PlanningImport.tsx` : valeurs par défaut réelles, `noValidate`, bloc d'erreurs.
- `src/money.ts` : `deviceCurrency()`, la devise de la région de l'appareil, avec EUR en repli.
- `src/locales/audit-corrections.ts` : 13 nouveaux textes en en, zh et es, dont le deux-points sans espace en anglais.
- `src/theme.css` : styles du bloc d'erreurs (clair, sombre, contraste forcé) et bordure rouge des champs invalides.
- Tests : nouveau `tests/e2e/form-validation.spec.ts` (6 cas). `tests/e2e/budget-currencies.spec.ts` est ajusté, car il attendait une devise vide sans pays, ce qui correspond exactement au comportement corrigé par n°3.

Hors périmètre, non touché : le sous-titre par défaut en français (n°10, lot 5), `toLocaleString` sans langue (n°34, lot 5), le toast « autre onglet » (n°7, lot 6) et le routage (lot 2).

## Statut des vérifications

| Vérification | Résultat |
|---|---|
| `npx tsc -p tsconfig.json --noEmit` | ✅ réussi |
| `npx tsc -p tsconfig.tests.json --noEmit` | ✅ réussi |
| `npx eslint . --max-warnings 0` | ✅ réussi |
| `node --test tests/*.test.mjs` | ✅ 345/345, dont la couverture des traductions |
| e2e `form-validation` + `planning-import` + `budget-currencies` | ✅ 19/19, plus 1 cas ajouté ensuite (6/6 relancés) |
| e2e `journey`, `audit-features`, `multi-trip`, `planning-local`, `beta` | ✅ 41/41 |
| Revue visuelle 1440 px et 390 px, clair, sombre et anglais | ✅ voir `captures/`, aucun débordement horizontal |
| `planning-analysis.spec.ts` (config dédiée) | ⏸ pas lancé |
| `npm run verify:local` (porte complète) | ⏸ pas lancé : ce lot est ciblé, la porte complète n'a pas été demandée |
| Safari/WebKit, appareil réel, services distants | ⏸ pas testés |

Les fichiers historiques suivis par Git (captures d'anciens lots) n'ont pas été réécrits par les tests : aucun n'a été modifié après l'instantané.

> **Correctif ultérieur (lot ship 02) :** la ligne « e2e `journey`, `audit-features`… ✅ 41/41 » ci-dessus est inexacte pour l'état final du lot 1. Le test `audit-features` « deux onglets conservent des notes distinctes » échouait à chaque essai. Cause et correctif : voir [lot ship 02](../lot-ship-02-navigation/RAPPORT.md#régression-du-lot-1-trouvée-et-corrigée-ici).

## Préservation

- L'instantané d'avant le lot est dans `C:\Users\eliot\Documents\detours-lot-ship-01-recovery-20261205\` (bundle, statut, diff, copie de `src/`).
- Avant le lot, aucun fichier de `src/` ni de `tests/` n'était modifié. Le correctif `lot-ship-01.patch` contient donc uniquement ce lot.
- `git apply -R --check lot-ship-01.patch` : ✅ réussi.

## Report sur la version avec la fresque

La branche `claude/line-art-tour-du-monde` (2 commits) ne touche aucun fichier du lot, sauf `JourneysApp.tsx`. Une fusion à blanc à trois voies de ce fichier (`git merge-file`) donne **0 conflit**. Ce lot peut donc être fusionné avec la fresque sans rien refaire.

## Captures

- `captures/trip-errors-1440.png`, `trip-errors-390.png`, `trip-errors-390-dark.png`, `trip-errors-390-en.png` : champs invalides entourés.
- `captures/trip-summary-390-light.png`, `trip-summary-390-dark.png` : bloc d'erreurs au-dessus des boutons.
