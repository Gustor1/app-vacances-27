# Lot ship 04 — Données extrêmes

Date : 2026-12-05. Branche : `claude/live-activity-video` (HEAD `708cf72`), par-dessus les lots 1, 2 et 3 non commités. Source : [audit-ship-2026-12-05.md](../../audit-ship-2026-12-05.md), lot 4 (🟠 n°6, 🟡 n°16).

**Aucun commit, push, déploiement ni changement distant.**

## Le jeu de données extrêmes

Gardé comme fixture : `tests/e2e/worst-case-data.ts`. Chaque valeur est quelque chose qu'une vraie personne peut coller ou taper :

- une URL de réservation de 168 caractères sans espace, utilisée comme titre de carnet, de ville, de journée, d'étape, de bonus et d'hébergement ;
- des emojis, de l'arabe, du chinois ;
- du balisage (`<img src=x onerror=…>Musée`), qui doit rester du texte ;
- 31 villes, une journée de 300 étapes, 30 trajets, 20 bonus ;
- 150 carnets sur l'accueil.

## Ce qui a changé

| Constat | Reproduit avant | Maintenant |
|---|---|---|
| n°6 Les textes longs élargissent la page et poussent les actions hors de l'écran | Oui, sur 5 vues sur 8. Largeur de page à 390 px : planning 525 px, bonus 421 px (1454 px à 1440), outils 410 px, vue d'ensemble 409 px ; transport à 320 px. Les boutons modifier et supprimer de la journée sortaient de l'écran (jusqu'à 503 px). La cause, dans la plupart des cas : le texte dépassait de sa boîte, pas la boîte elle-même. Trouvé en plus : à côté d'un nom de ville sans espace, la pastille « 0 / 306 étapes vécues » était écrasée en une colonne d'une lettre. | Aucun défilement horizontal sur les 8 vues du carnet (planning, vue d'ensemble, transport, bonus, carnet, outils, maintenant, carte), à 1440, 390 et 320 px. Les titres, adresses et descriptions vont à la ligne, même au milieu d'une URL. Les actions de journée, le bouton d'aperçu et la pastille de progression gardent leur taille. Les bandeaux qui défilent exprès (onglets de villes, récits, filtres) sont inchangés. |
| n°6 (suite) Longueur des champs libres | 14 champs sans limite : ville (nom local, sous-titre, fuseau, notes), étape (nom local, adresse, moment, description), bonus (titre, nom local, adresse, description, budget, conseil). | Limites alignées sur celles qui existaient : 200 pour les noms locaux et le sous-titre, 300 pour les adresses, 180 pour le titre d'un bonus, 80 pour le moment et le budget, 64 pour le fuseau, 2000 pour le conseil, 4000 pour les notes et les descriptions. Une valeur plus longue déjà enregistrée reste affichée et n'empêche pas d'enregistrer le formulaire (le navigateur ne la signale que si on la modifie). |
| n°16 Retrouver un carnet parmi beaucoup | Avec 150 carnets, tout s'affiche correctement (aucun débordement), mais il n'y avait que les filtres statut, pays et accès. | Au-delà de 12 carnets, un champ « Rechercher un carnet » apparaît avant les filtres. Il cherche dans le titre et les destinations, sans tenir compte des accents ni des majuscules (« MUSEE » trouve « Musée »), et se combine avec les filtres. Sans résultat : « Aucun carnet ne correspond à « … ». » et un bouton « Effacer la recherche ». Traduit dans les 4 langues. |

Le balisage collé dans les titres reste du texte partout : aucune exécution, aucune boîte de dialogue.

### Fichiers

- `src/theme.css` (bloc « Lot ship 04 ») :
  - `overflow-wrap: anywhere` sur les textes de contenu (titres, paragraphes, listes, libellés) de `#main` et `#journeys-main`. Les boutons et les `span` ne sont pas concernés, pour ne pas casser les libellés courts ;
  - `min-width: 0` sur la colonne de texte de l'en-tête de journée et sur le titre cliquable d'une journée dans la vue d'ensemble ;
  - `flex-shrink: 0` sur les actions de journée et sur la pastille de progression de la ville.
- `src/App.tsx` : `maxLength` sur les 14 champs listés ci-dessus.
- `src/components/JourneysApp.tsx` : recherche sur l'accueil.
- `src/locales/audit-corrections.ts` : 2 libellés, en anglais, chinois et espagnol. « Effacer la recherche » existait déjà.
- Nouveaux `tests/e2e/worst-case-data.ts` et `tests/e2e/worst-case-layout.spec.ts` (10 cas) :
  - aucun défilement horizontal ni élément hors de l'écran, sur 8 vues à 3 largeurs, avec un contrôle que le balisage n'est pas exécuté ;
  - actions de journée visibles à 390 px, pastille de progression d'au moins 90 px ;
  - limites de longueur dans le formulaire d'étape (on tape 50 caractères de trop, ils sont refusés) ;
  - recherche : insensible aux accents, résultat vide, bouton pour effacer ; pas de champ avec un seul carnet ;
  - accueil avec 150 carnets sans débordement à 3 largeurs.

  Avant le correctif, ces tests échouaient : 4 sur 7 pour la mise en page (les 3 tests de l'accueil passaient déjà). Les tests de recherche et de limites ont été écrits avec le correctif.

## Non-régression avec des données ordinaires

La règle de retour à la ligne s'applique partout. Pour vérifier qu'elle ne change rien quand les textes sont normaux, j'ai comparé au pixel près chaque écran du carnet d'exemple (accueil, planning, vue d'ensemble, transport, bonus, outils, carnet), avec et sans les règles du lot, à 1440, 390 et 320 px. Résultat : 21 captures identiques. Contrôle de la méthode : avec les données extrêmes, la même comparaison détecte bien une différence.

## Statut des vérifications

| Vérification | Résultat |
|---|---|
| `tsc` app et tests, `eslint . --max-warnings 0` | ✅ |
| `node --test tests/*.test.mjs` | ✅ 345/345 |
| Nouveau `worst-case-layout.spec.ts` | ✅ 10/10 |
| Comparaison au pixel avec des données ordinaires (7 écrans × 3 largeurs) | ✅ identiques |
| Suite e2e complète | ⏹ arrêtée à ta demande après 165 tests sur 287, sur le code final. 163 passent ; les 2 échecs existent déjà sans ce lot : `iphone-glass.spec.ts:31` (échoue sur HEAD) et `assistant.spec.ts:78` (instable sur HEAD). Les 122 tests restants n'ont pas tourné : ce n'est donc pas une suite complète validée. Une seule suite complète est prévue à la fin des lots. |
| Tests ciblés sur les écrans touchés | ✅ accueil, formulaires, navigation, mascotte et vue d'ensemble passés dans la partie exécutée de la suite ; planning (6 specs) et lot 4 relancés : 43/43 |
| Captures (`captures/`), avant et après : planning 390, bonus 390, vue d'ensemble 320, outils 320, ville 390 ; accueil avec recherche, trouvée et vide, à 1440 et 390 | ✅ |
| `npm run verify:local`, Safari/WebKit, appareil réel | ⏸ pas lancés |

Les captures « avant » sont prises sur le code final, en désactivant les règles du lot dans la page : elles montrent exactement ce que le lot corrige.

## Ce qui reste hors de ce lot

- Une valeur plus longue que la nouvelle limite, déjà enregistrée ou importée, n'est pas raccourcie : elle s'affiche entière et va à la ligne.
- La recherche ne lit pas le contenu des étapes, seulement le titre et les destinations du carnet. La recherche dans un carnet ouvert existait déjà.

## Préservation

- Instantané d'avant le lot : `C:\Users\eliot\Documents\detours-lot-ship-04-recovery-20261205\` (statut, diff binaire réversible, copie de `src/` et `tests/`, empreintes).
- La suite a réécrit 53 fichiers de preuves d'anciens lots, et la relance ciblée 2 de plus. Ils sont archivés dans l'instantané (`gate-regenerated`, `gate-regenerated-targeted`) puis restaurés : retour à HEAD pour ceux qui étaient propres. Les 16 qui étaient déjà modifiés avant le lot retrouvent leurs octets d'origine. Vérification inverse de l'instantané, hors fichiers du lot : ✅.
- `lot-ship-04.patch` contient uniquement ce lot, par rapport à l'état après le lot 3. Code et tests seulement (6 fichiers), sans le rapport ni les captures. `git apply -R --check` : ✅. SHA256 `5A7C908ECAAF4169C5750D3C9816DE593BD93DA7144D7B348F0522708CA9F445`.

## Report sur la version avec la fresque

La branche de la fresque ne touche aucun fichier de ce lot, sauf `JourneysApp.tsx`. Elle y remplace l'illustration de l'en-tête (imports, état du relief, ligne de l'intro) ; ce lot modifie d'autres lignes (état de la recherche, filtres, état vide). Les deux changements ne se chevauchent pas.
