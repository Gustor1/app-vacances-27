# Lot ship 08 — Retirer le « look IA »

Date : 2026-12-06. Branche : `claude/live-activity-video` (HEAD `708cf72`), par-dessus la fresque et les lots 1 à 7 non commités. Source : [audit-ship-2026-12-05.md](../../audit-ship-2026-12-05.md), lot 8.

**Aucun commit, push, déploiement, `git merge` ni changement distant.** Les mesures et les captures utilisent 4 carnets fabriqués pour l'occasion (Kyoto, Lisbonne, Islande, Lyon) et des carnets créés par les tests. Aucun vrai carnet n'a été utilisé.

## 1. Mesures avant / après

Les mêmes écrans ont été mesurés avant et après le lot : accueil, planning, vue d'ensemble, carte, carnet pratique, bonus, Maintenant et préférences, à 1440 et 390 px. Les captures sont dans `captures/avant/` et `captures/apres/`, et celles des langues et des thèmes dans `captures/langues/`.

| Signe | Avant | Après |
|---|---|---|
| Verre dépoli (`backdrop-filter`) | Jusqu'à 5 éléments par écran : barre du haut, barre latérale, barre du bas, en-tête de l'accueil, étiquette des couvertures. | 0. Seuls restent les 2 voiles posés sur des photos (boîte à souvenirs, récit en images), gardés exprès. |
| Pilules (coins entièrement arrondis) | 5 à 14 par écran : boutons, recherche, onglets, filtres, statuts, barre du bas. | 1 : le trait qui sépare les souvenirs. |
| Rayons d'angle | 7 à 11 valeurs par écran (4, 5, 7, 12, 14, 20, 24, 26, 28 px, pilule…). | 4 valeurs : 6, 10, 16 et 22 px. Restent à part : les boutons ronds à icône, le logo, les contrôles de la carte et les dessins. |
| Graisses | 400, 500, 600, 650, 700, 800 | 400, 500, 600. Le logo garde sa graisse. |
| Tailles de texte | 42 tailles différentes | 6 tailles de lecture (12, 13, 15, 18, 24, 30 px), plus 16 px pour les champs sur téléphone. Restent à part : les grands titres d'affichage (accueil, couverture), le logo, la carte et les dessins. |
| Sur-titres en capitales | 6 : « À GARDER, À RETROUVER », « ÉTAPE 01 », « JOUR 01 », « LA LISTE DES « ET POURQUOI PAS ? » », « MON VOYAGE », « LE FIL DU VOYAGE »… | 0 |

## 2. Ce qui a changé

**Surfaces**
- Les barres du haut gardent la couleur de la page, sans bord, comme avant, mais elles sont maintenant opaques.
- La barre du bas sur téléphone et la barre latérale sont pleines.
- La bulle qui glisse sous l'onglet choisi garde son mouvement, mais perd ses reflets.
- Les préférences « réduire la transparence » et « contraste renforcé » donnent toujours un fond plein.

**Pilules et rayons**
- Boutons, champs, onglets et filtres : 10 px.
- Statuts, étiquettes et puces : 6 px.
- Panneaux intérieurs et menus : 16 px.
- Cartes, panneaux et fenêtres : 22 px.
- Les boutons à icône seule restent ronds.

**Texte**
- Une échelle de 6 tailles, en `rem` pour suivre la taille de texte choisie par le lecteur. Les jetons du lot 7, calculés sur une racine de 14 px alors qu'elle fait 15 px, sont corrigés (12 px = 0,8 rem).
- Les graisses 650 à 800 passent à 600 ou 500.
- Les sur-titres restants sont en minuscules, sans espacement : « Étape 1 », « Jour 1 », « Mon voyage », « Le fil du voyage », « Dans ton carnet ».

**Sur-titres décoratifs retirés**
- « À GARDER, À RETROUVER » ;
- « LA LISTE DES « ET POURQUOI PAS ? » » ;
- « L'esprit tranquille » ;
- « D'une escale à l'autre » ;
- « Personnalise ton carnet » ;
- « LES VOYAGES LAISSENT UNE TRACE ».

**Phrases d'ambiance**

Elles sont réduites à une seule signature : « Le monde, au gré des envies. », en bas de page. La phrase d'introduction de l'accueil reste aussi. Les phrases retirées :
- « Prendre le temps. Garder l'envie de découvrir. » (barre latérale) ;
- « Ton voyage évolue. Ton carnet aussi. ♡ » ;
- « Un itinéraire qui grandit avec tes envies » ;
- « Pas d'horaires imposés. Profite à ton rythme. » ;
- les textes de remplissage quand une information manque : « Une nouvelle étape à imaginer » et « Les détails de cette étape restent à préciser… ».

**Rien d'affiché quand il n'y a rien à dire**
- Le compteur « 0 / 0 activité vécue » disparaît quand la ville n'a pas d'activité.
- L'encart « Et s'il reste un peu de temps ? » n'apparaît que s'il y a des bonus.
- Le ♡ affiché à la place d'un nombre de favoris nul est retiré.
- Le pense-bête a un fond neutre.
- Dans les préférences, le titre en double « Afficher la mascotte » devient « Mascotte ».

**Couvertures**

Un carnet sans image à lui avait la même colline que tous les autres. Il a maintenant sa propre couverture : des courbes de niveau et un itinéraire en pointillés, dans l'une de 6 palettes.
- La couverture est calculée à l'affichage à partir de l'identifiant du carnet. Elle ne change donc pas après une modification du titre, une synchronisation ou un export, et rien n'est ajouté aux données du carnet.
- Les images choisies et l'exemple Chine gardent leur couverture.
- Elle s'affiche sur les cartes de l'accueil et sur la couverture du carnet ouvert.

**Traductions**
- Nouveaux textes dans les 4 langues : « Le fil du voyage », « Dans ton carnet », « Mascotte ».
- « Jour 1 » réutilise la traduction déjà employée par les onglets des journées. En chinois, « 第1天 » remplace donc « 第几天 1 » (« quel jour 1 »), qui ne voulait rien dire.

### Trouvé et corrigé pendant le lot
- **En-tête sur téléphone.** Ma première version ajoutait un trait sous l'en-tête et l'éclaircissait. Cela cassait le contrat existant : aucune couture entre l'en-tête et la page. L'en-tête reprend donc la couleur de la page, et devient opaque.
- **Zoom à 200 %.** Le bouton « Télécharger ma sauvegarde complète », passé de 12,75 à 13 px, dépassait de 6 px. Les libellés trop longs passent maintenant à la ligne dans leur bouton.
- **Menu du compte.** Il garde sa surface adoucie validée en thème clair. Seul le flou est retiré.

## 3. Fichiers

- Nouveaux :
  - `src/ship-lot08.css`, chargé en dernier, sans `!important` ;
  - `src/generated-cover.ts` ;
  - `tests/e2e/ship-lot08.spec.ts` (7 cas).
- Modifiés :
  - `src/App.tsx` ;
  - `src/main.tsx` ;
  - `src/components/JourneysApp.tsx`, `TravelTools.tsx`, `Preferences.tsx` et `WorldView.tsx` ;
  - `src/locales/audit-corrections.ts`.
- Tests adaptés :
  - `language-vocabulary.spec.ts` : le texte de remplissage n'existe plus ; le test vérifie maintenant que l'ancien sous-titre français n'apparaît pas.
  - `iphone-glass.spec.ts` : il compare toujours la couleur de l'en-tête à celle de la page, mais il savait seulement lire une couleur semi-transparente.

## 4. Statut des vérifications

| Vérification | Résultat |
|---|---|
| `tsc` app et tests, `eslint . --max-warnings 0` | ✅ |
| `node --test tests/*.test.mjs` | ✅ 351/351 |
| Nouveau `ship-lot08.spec.ts` | ✅ 7/7. Il vérifie : pas de verre dépoli sur les barres ; une couverture différente par carnet, stable après rechargement et jamais enregistrée ; les images choisies gardées ; plus de capitales ni de phrases d'ambiance ; une seule signature ; rien d'affiché à 0 ; les libellés en anglais ; l'échelle des tailles, des rayons et des graisses à 390 et 1440 px. |
| Tests e2e ciblés sur le code final (31 specs, 227 tests : accueil, carnet, menus, glissement des onglets, verre et barres, contrastes, palettes, préférences, zoom à 200 %, mascotte, langues, données extrêmes, souvenirs, assistant, compagnon) | 218 réussis, 9 échecs. Ce sont exactement les 9 échecs déjà connus sur HEAD (`travel-delight` ×8, `travel-delight-visibility:56`). `iphone-glass:31` et `assistant:79`, connus pour échouer parfois, sont passés. |
| Un premier passage, sur une version intermédiaire | Il a trouvé 4 régressions venant de ce lot : `iphone-glass:5` (couture sous l'en-tête), `palette-claire:8` (surface du menu du compte), `palette-claire:117` et `palettes-personnalisees:107` (débordement à 200 % de zoom). Toutes sont corrigées (voir plus haut). `fluid-navigation:102` a échoué une fois, puis est passé à chaque relance. |
| Revue visuelle : 7 écrans plus les préférences, avant et après, à 1440 et 390 px ; puis accueil, planning et bonus dans les 4 langues, en clair et en sombre, avec le mouvement réduit en français | ✅ relue. Aucun débordement horizontal, aucune erreur de page (`captures/`). |
| Contraste | Les couleurs de texte ne changent pas. Les tests de contraste des palettes et de la mascotte passent (`palette-claire`, `palettes-personnalisees`, `mascot-placement-contrast`, `brand-palettes`). |
| Mouvement réduit | Inchangé : le lot n'ajoute aucune animation. La sélection qui glisse garde son comportement, et les specs `fluid-navigation`, `liquid-glass` et `travel-delight` (mouvement réduit) passent, hors échecs connus. |
| `npm run verify:local` et suite e2e complète | ⏸ Pas lancés, comme convenu : une seule grande vérification à la fin des lots. |
| iPhone réel, Safari/WebKit | ⏸ Pas faits. |

## 5. Préservation

**Instantané avant le lot**

`C:\Users\eliot\Documents\detours-lot-ship-08-recovery-20261206\`

Il contient le statut, le diff binaire réversible, des copies de `src/`, `tests/` et des dossiers des lots précédents, ainsi que les empreintes.

**Captures d'anciens lots réécrites par les tests**

Elles sont archivées dans l'instantané (`gate-regenerated`), puis remises dans leur état d'avant : celui de HEAD, ou les octets de l'instantané pour celles qui étaient déjà modifiées. La vérification inverse de l'instantané, hors fichiers du lot, réussit ✅.

**Patch du lot : `lot-ship-08.patch`**

- Il contient le lot 8 seul, par rapport à l'état d'après le lot 7.
- 12 fichiers. Le rapport, les captures et les mesures n'en font pas partie.
- `git apply -R --check` : ✅
- SHA256 : `084228162EA2A0ED821581CF968E1D1E8B62FAB73FAEECECAAA9725F57DEA7CA`

**Mesures brutes**

`mesures-avant.json` et `mesures-apres.json`. Ces chiffres comptent tout, y compris le logo, les contrôles de la carte et les dessins. Le tableau du §1 les met à part.

## Ce qui reste hors de ce lot

- La fresque de l'accueil reste dessinée telle quelle, y compris le mot « BOULANGERIE » en capitales dans le dessin, ainsi que le tampon décoratif de la couverture Chine.
- Il reste dans le code d'anciennes règles avec d'autres rayons et d'autres tailles. Elles sont maintenant écrasées pour tout ce qui est visible, mais pas supprimées. C'est la dette CSS du lot 9.

