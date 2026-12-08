# Publication bêta — 7 novembre 2026

Demande explicite de l'utilisateur : mettre à jour la bêta avec la version fusionnée. Production (`app-vacances-27.vercel.app`, `main` du 2 octobre), `main` et Supabase inchangés.

## Version publiée

- Alias `app-vacances-27-beta-eliottle.vercel.app` réassigné à `dpl_84HGMh3rL92FeZHHao5UQAhDnLkC` (`app-vacances-27-ox8c622t3-eliottle.vercel.app`). Ce déploiement est le build Git de Vercel pour `codex/carnets-universels` au commit de fusion `5f706d7` (PR #10).
- Build servi `0cdbad5c86ad0b5825298fc4c31d3448f849603c08fa8a1d89333bdf9b828ef2`, `baseRevision` `5f706d7`, entrée `/assets/index-BUg8MmMF.js`.
- Écart applicatif avec la bêta précédente : uniquement `src/apple-design.css` (cibles tactiles de 44 px). Aucune migration, aucun changement de données.

## Contrôles après bascule

- HTTP 200 sur la bêta publique.
- 115/115 fichiers de `build-info.json` servis avec la taille et le SHA-256 attendus.
- Même projet Supabase et même clé publique que la bêta précédente (`ehvgecfakbxeatrcnfhm`, préfixe `sb_publishable_gsHYzy`) ; aucune configuration factice dans l'entrée.
- La règle CSS `any-pointer: coarse` des cibles de 44 px est présente.
- Accueil affiché à 375 px (émulation Chromium), sans erreur console.

Avant publication : gate `npm run verify:local` en local, toutes étapes réussies en deux passages (31 étapes, puis les 3 dernières relancées après installation de WebKit et correction du smoke d'import). Non vérifiés : compte réel, OAuth, synchronisation distante, iPhone/Safari réels.

## Retour arrière

Réassigner uniquement l'alias bêta à `dpl_8NJY36kLyvDStPkvzEDkVVtotSW7` (`app-vacances-27-ntueig5tx-eliottle.vercel.app`, build `1d8c1bdb…`). Aucune donnée à restaurer ; refaire ensuite la préparation hors ligne sur l'appareil.
