# Publication bêta — 12 novembre 2026

Demande explicite de l'utilisateur : mettre en ligne les cartes « En direct du carnet » de la vue Maintenant. Production (`app-vacances-27.vercel.app`, `main` du 2 octobre), `main`, la base partagée `codex/carnets-universels` et Supabase inchangés. Aucune migration.

## Version publiée

- Alias `app-vacances-27-beta-eliottle.vercel.app` réassigné à `dpl_ANqKU6VQ9yPeaEieHYFCsbbKz66T` (`app-vacances-27-rkdjao6ni-eliottle.vercel.app`) : build Git de Vercel pour la branche `claude/live-activity-video`, commit `708cf72` (PR #12, **non fusionnée** dans `codex/carnets-universels` au moment de la bascule).
- Build servi `007f3eed533f90ca6481bba09f8be79e32aa7396978bea8e0e8ac58d7ec453c3`, `baseRevision` `708cf72`, entrée `/assets/index-BnadfX5s.js`.
- Écart applicatif avec la bêta précédente (`5f706d7`) : `src/live-activities.ts`, `src/components/LiveActivities.tsx` et `.css`, branchement dans `src/components/NowView.tsx`, 21 lignes de `src/locales/now.ts`, test `tests/live-activities.test.mjs`. Aucune donnée, aucun format de sauvegarde modifié.
- Variables Vercel de preview (URL Supabase, clé publique, collaboration) communes à toutes les branches : même configuration que la bêta précédente.

## Contrôles avant bascule

- `npm run verify:local` dans une copie propre (worktree détaché à `708cf72`, fins de ligne LF) : **35/35 contrôles réussis**, `exitCode 0`, `sourceUnchanged true`, aucune étape non exécutée (rapport `detours-verify-NrSXsQ/validation.json`).
- Deux essais précédents ont échoué et ne sont pas comptés comme réussis : le premier dans le checkout principal, où une autre session modifiait en parallèle `JourneysApp.tsx` (2 tests PDF en dépassement de délai) ; le deuxième dans la copie propre, avec 3 `page.goto` au-delà de 30 s sous charge (companion, multi-trip ×2), qui passent relancés seuls. Un premier essai de la copie propre avait aussi échoué à cause d'une extraction CRLF, corrigée avant le passage réussi.
- Avant cela : `npm test` 345/345, `npm run lint`, `npm run typecheck`, e2e `l5-now` 4/4 (fr, en, zh-CN, es), revue visuelle desktop et viewport iPhone 17 Pro (402×874 @3x, émulation Chromium) clair/sombre, 7 palettes.

## Contrôles après bascule

- HTTP 200 sur la bêta publique.
- 115/115 fichiers de `build-info.json` servis avec la taille et le SHA-256 attendus ; entrée HTML correcte.
- Projet Supabase `ehvgecfakbxeatrcnfhm` présent, aucune configuration factice.
- Vue Maintenant ouverte sur la bêta publique à 402×874 avec un carnet fictif local (retiré ensuite) : 3 cartes affichées, aucun débordement horizontal, aucune erreur console.

Non vérifiés : compte réel, OAuth, synchronisation distante, iPhone/Safari réels.

## Retour arrière

Réassigner uniquement l'alias bêta à `dpl_84HGMh3rL92FeZHHao5UQAhDnLkC` (`app-vacances-27-ox8c622t3-eliottle.vercel.app`, build `0cdbad5c…`, commit `5f706d7`). Aucune donnée à restaurer ; refaire ensuite la préparation hors ligne sur l'appareil.

## Suite

Fusionner la PR #12 dans `codex/carnets-universels` pour que la base partagée corresponde à la bêta servie, ou revenir en arrière si la PR est refusée.
