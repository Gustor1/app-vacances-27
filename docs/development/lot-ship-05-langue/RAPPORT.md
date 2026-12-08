# Lot ship 05 — Langue et vocabulaire

Date : 2026-12-05. Branche : `claude/live-activity-video` (HEAD `708cf72`), par-dessus les lots 1 à 4 non commités. Source : [audit-ship-2026-12-05.md](../../audit-ship-2026-12-05.md), lot 5 (🟠 n°10, 28, 29, 30 ; 🟡 n°31, 33, 34, 38, 44).

**Aucun commit, push, déploiement ni changement distant.**

## Ce qui a changé

| Constat | Reproduit avant | Maintenant |
|---|---|---|
| n°29 Pluriels faux | Oui. Les compteurs étaient écrits « nombre + mot au pluriel » : « 1 étapes », « 1 journées », « 1 résultats affichés », « ses 1 étapes seront retirées », « 151 Mes voyages ». L'import écrivait « 0 journées · 0 propositions », faux en français. | Une fonction `translatePlural` choisit la forme avec les règles de la langue affichée (`Intl.PluralRules`) : « 0 activité » et « 1 activité » en français, « 0 activities » et « 1 activity » en anglais, une seule forme en chinois. Elle remplace les compteurs du planning, de la vue d'ensemble, de l'accueil, de la recherche, de la carte, du suivi en direct, de Mon monde, des souvenirs, du partage et de l'import. L'accueil affiche « 151 carnets ». |
| n°28 « Étape » veut dire deux choses | Oui : « Étape 01 Tokyo » (une ville) et « Ajouter une étape à cette journée » (une activité). En anglais, « 3 étapes » de la journée devenait « 3 stops ». | « Étape » reste pour les villes : fil du voyage, « Ajouter une étape au voyage », compteurs de l'accueil. Ce qui remplit une journée s'appelle « activité » : formulaire (ajouter, modifier, retirer, enregistrer), en-tête de journée, pastille « activités vécues », carte d'une ville, suivi en direct, « Prochaine activité du planning ». L'anglais, le chinois et l'espagnol suivent. |
| n°10 Texte français enregistré dans les données | Oui : une ville ajoutée sans description enregistrait « Une nouvelle étape à imaginer », qui restait en français dans les autres langues. | La description vide est enregistrée vide, et l'écran affiche le texte traduit à la place. Les villes déjà enregistrées avec ce texte sont lues comme vides : écran, partage, export, recherche. Leur formulaire s'ouvre avec un champ vide, et la prochaine modification enregistre la valeur vide. Le chargement des carnets n'est pas modifié (voir plus bas). |
| n°30 Vocabulaire de développeur | Oui, dans 3 blocs. | Une phrase utile par bloc, les détails dans « En savoir plus » : <br>• hors ligne : « L'application elle-même », « La carte du monde, sans les rues », « Ce contrôle vérifie ce qui est enregistré sur cet appareil. Ce n'est pas une sauvegarde. » ; <br>• sauvegarde : « Seuls les carnets présents sur cet appareil sont sauvegardés. » ; <br>• import : « Ces passages n'ont pas pu être rangés avec certitude. Vérifie-les avant de créer le carnet. » |
| n°31 Titres en double | Oui. Bug trouvé : la vue « Maintenant » n'avait pas de titre prévu et affichait « Mon carnet pratique ». | Le titre de chaque vue est celui de son entrée de menu. Les sous-titres qui le répétaient (« Vue d'ensemble », « Maintenant », « Pratique ») sont remplacés par leur phrase d'accroche. La barre du bas garde ses libellés courts (« Outils »). |
| n°33 « Vendredi 2 Avril 2027 » | Oui, à cause de `text-transform: capitalize`. | « Vendredi 2 avril 2027 » : seule la première lettre prend une majuscule. |
| n°34 « 0 / 50,000 caractères » | Oui : le séparateur suivait la langue du navigateur. | Les nombres suivent la langue de l'appli : « 50 000 » en français. |
| n°38 Le « ? » n'ouvre pas d'aide | Oui. | L'icône est celle du carnet et le bouton s'appelle « Ouvrir mon carnet pratique ». Il mène au même endroit que l'entrée de menu, avec un nom distinct pour que les deux ne se confondent pas. Il ne promet plus une aide qui n'existe pas. |
| n°44 Espagnol | « Ver Ahora » | « Ver ahora ». « Asistente del cuaderno » est gardé : « cuaderno » est le mot utilisé partout dans l'espagnol de l'appli. Une relecture par une personne de langue maternelle espagnole ou chinoise n'a pas été faite. |

### Fichiers

- `src/locale-utils.ts` : `translatePlural` et `upperFirst`.
- `src/i18n.tsx` : `tp(n, forme1, formePlurielle)` disponible partout avec `t`.
- `src/lib.ts` : `citySubtitle`, qui lit l'ancien texte par défaut comme vide.
- `src/App.tsx` et 13 composants, `src/assistant.ts`, `src/styles.css` (règle `capitalize` retirée), `src/locales/now.ts`.
- `src/locales/audit-corrections.ts` : 51 textes sources, chacun en anglais, chinois et espagnol.
- Tests :
  - `tests/locale.test.mjs` : 4 cas de plus. Pluriels 0, 1 et 2 dans les 4 langues, présence des 3 traductions pour chaque forme, majuscule de date, ancien sous-titre ;
  - nouveau `tests/e2e/language-vocabulary.spec.ts` (8 cas) : singulier dans les 4 langues sur le planning et l'accueil, ville ajoutée sans texte français, date, un titre par vue, recherche « 1 résultat affiché », textes du hors-ligne et de la sauvegarde, compteur de l'import ;
  - 8 specs existantes mises à jour pour les nouveaux libellés (« Enregistrer l'activité », « Ajouter une activité à cette journée », « Journée de cette activité ») et pour « 0 journée · 0 proposition ».

  Les nouveaux tests ont été écrits avec le correctif. Je ne les ai pas lancés sur l'ancien code ; les constats ont été reproduits en lisant le code et les traductions.

## Ce qui reste hors de ce lot

- Les messages techniques écrits avec « (s) » restent tels quels : sauvegarde (« 3 carnet(s) à retrouver »), souvenirs, envois en attente. C'est une forme française correcte, moins élégante.
- Les anciennes clés de traduction (« Modifier cette étape »…) restent dans les dictionnaires, inutilisées. Les retirer toucherait 4 fichiers de traductions sans rien changer à l'écran.
- Pourquoi le chargement des carnets n'est pas modifié pour le n°10 : réécrire les données au chargement passerait par la fusion et la synchro entre onglets et comptes. Lire l'ancien texte comme vide donne le même résultat à l'écran, sans risque pour les données.

## Statut des vérifications

| Vérification | Résultat |
|---|---|
| `tsc` app et tests, `eslint . --max-warnings 0` | ✅ |
| `node --test tests/*.test.mjs` | ✅ 349/349 (4 nouveaux) |
| Nouveau `language-vocabulary.spec.ts` | ✅ 8/8 |
| Tests e2e ciblés (24 specs : écrans et libellés touchés) | ✅ après correction. Premier passage : 144/159. Les 15 échecs venaient tous de ce lot et sont corrigés : <br>• le bouton d'en-tête portait le même nom que l'entrée de menu (6 tests), il s'appelle maintenant « Ouvrir mon carnet pratique » ; <br>• le « En savoir plus » de l'import était rangé parmi les passages à vérifier (4 tests), il est maintenant placé juste après ; <br>• 3 tests attendaient l'ancien pluriel (« 0 visites »), et l'un d'eux aussi « 1 visites confirmées », qui passe au pluriel automatique ; <br>• le test espagnol attendait « viernes » en minuscule en début de date. <br>Les 8 specs concernées, relancées sur le code final : 43/43. Les 16 autres specs avaient réussi au premier passage, avant ces dernières corrections, et n'ont pas été relancées. |
| Suite e2e complète | ⏸ pas lancée, comme convenu : une seule à la fin des lots |
| Captures (`captures/`) : planning à 390 px dans les 4 langues avec 1 activité, bloc hors-ligne, sauvegarde avec « En savoir plus » ouvert | ✅ |
| `npm run verify:local`, Safari/WebKit, appareil réel, relecture native ES et ZH | ⏸ pas faits |

## Préservation

- Instantané d'avant le lot : `C:\Users\eliot\Documents\detours-lot-ship-05-recovery-20261205\` (statut, diff binaire réversible, copie de `src/`, `tests/` et du dossier du lot 4, empreintes).
- Les tests ont réécrit 18 fichiers de preuves d'anciens lots (captures du compteur de voyage et des souvenirs). Ils sont archivés dans l'instantané (`gate-regenerated`) puis remis à HEAD. Les 16 qui étaient déjà modifiés avant le lot retrouvent leurs octets d'origine. Vérification inverse de l'instantané, hors fichiers du lot : ✅.
- `lot-ship-05.patch` : code et tests de ce lot, par rapport à l'état après le lot 4. 32 fichiers, sans le rapport ni les captures. `git apply -R --check` : ✅. SHA256 `A2AF3734EB69C764DD15C4ED137D5EBDB40777B78C714801F4E0983CF676A251`.

## Report sur la version avec la fresque

La branche de la fresque touche 2 fichiers de ce lot :

- `JourneysApp.tsx` : elle remplace la ligne de l'en-tête de l'accueil, juste au-dessus de la ligne des compteurs modifiée ici. Ces deux lignes se suivent : un conflit est probable à la fusion. Il se règle à la main en gardant les deux changements.
- `tests/e2e/travel-delight.spec.ts` : elle modifie les lignes 126 et suivantes, ce lot la ligne 122 (« Enregistrer l'activité »). Pas de chevauchement.

Après la fusion, il faudra chercher dans les tests de la fresque les anciens libellés (« Enregistrer l'étape », « Ajouter une étape à cette journée »).
