# Lot ship 07 — Clarifier les écrans

Date : 2026-12-06. Branche : `claude/live-activity-video` (HEAD `708cf72`), par-dessus les lots 1 à 6 non commités. Source : [audit-ship-2026-12-05.md](../../audit-ship-2026-12-05.md), lot 7 (🟠 n°21, 22, 27 ; 🟡 n°32, 35, 36, 37, 40, 42, 43).

**Aucun commit, push, déploiement, `git merge` ni changement distant.** Les mesures ont utilisé l'exemple Chine fourni par l'appli et des carnets fabriqués par les tests.

## 1. Version avec la fresque

L'audit demande de faire ce lot sur la version avec la fresque. Avec ton accord (« option 1 »), j'ai appliqué la branche `claude/line-art-tour-du-monde` (`03b2d3a`, 29 fichiers) **dans la copie de travail, sans commit ni `git merge`** :

- 28 fichiers se sont appliqués tels quels ;
- `JourneysApp.tsx` a été fusionné à la main. La fresque y remplace le relief animé de l'accueil par `WorldLineArt` et son réglage d'animation. Les changements des lots 1 à 6 sont gardés, y compris le `tabIndex={-1}` du titre.

Tests après l'application de la fresque, avant le lot 7 : 77 réussis. Les 9 échecs sont exactement ceux déjà connus sur HEAD (`travel-delight` ×8, `travel-delight-visibility:56`) : la fresque ne les crée pas et ne les corrige pas.

## 2. Ce qui a changé dans le lot 7

| Constat | Mesuré avant | Maintenant |
|---|---|---|
| n°21 Texte trop petit | Accueil : « LES BEAUX DÉTOURS » 6,8 px, statut 10,5 px, actions des cartes 11,4 px. Carnet : 25 styles de texte sous 12 px (en-têtes de journée, pastilles, barre du bas 9,6 px, sélecteur de ville de la carte 10 px…). | Plus aucun texte de lecture sous 12 px sur l'accueil, le planning, la vue d'ensemble, la carte, Maintenant, les outils et les bonus, à 390 et 1440 px. Les actions font 13 px ou plus, et les entrées des menus 15 px. Les tailles sont en `rem`, pour suivre la taille de texte choisie par le lecteur. Exceptions volontaires : l'attribution de la carte, l'icône ♡ et le tampon décoratif de l'illustration de couverture (replié par défaut). |
| n°22 Recherche à 12,6 px sur mobile | Oui : iOS zoome la page. | Les champs, listes et zones de texte font 16 px sur écran tactile et sous 760 px. Contrôlé dans un navigateur de bureau aux dimensions d'un téléphone, pas sur un iPhone. |
| n°27 Trop de barres avant le contenu | À 390 px, la journée commençait à 909 px du haut. | Le titre de la vue, « Reprendre » et un menu « ⋯ » tiennent sur une ligne. Le menu contient « Voir Maintenant », « Assistant du carnet » et « Exporter le carnet ». Le bloc de partage tient en une ligne : rôle, état d'enregistrement, « Voir la synchronisation », « Partager ». « Enregistrement et connexion » n'apparaît que s'il y a quelque chose à signaler (hors ligne, envoi en attente, conflit, erreur). À 390 px, la journée commence à 783 px, et ses onglets (« Jour 1, 2, 3 ») sont visibles dès le premier écran. |
| n°32 Actions arrêtées au milieu de la ligne | Oui (vers x = 1125 sur 1410). | Les actions sont alignées à droite du titre. |
| n°35 Accueil vide | 3 boutons de création, filtres affichés sans aucun carnet. | Une seule action principale : le bouton en double « Créer mon premier carnet » est retiré, le message reste, et « Créer un voyage » est juste au-dessus. Les filtres n'apparaissent qu'à partir de 2 carnets, ou quand un filtre est actif. |
| n°36 Accueil à 320 px | « Télécharger ma sauvegarde complète » dépassait de sa carte. | Sous 360 px, les boutons des cartes prennent toute la largeur et les filtres s'empilent. Plus rien ne dépasse. |
| n°37 Six petits liens par carte | Oui, en 11,4 px, avec « Supprimer » pareil que les autres, et un texte de remplissage. | Un menu « ⋯ » par carte, nommé « Actions pour « titre » » : Mes souvenirs, Modifier le voyage, Dupliquer, Repartir ici, Partager et historique, puis, séparé, « Supprimer » en rouge discret. Le titre et la couverture ouvrent toujours le carnet, sans bouton « Ouvrir » en double. « Les beaux détours commencent ici. » n'est plus affiché quand le voyage n'a pas de description. Les questions utiles restent visibles (« Ce voyage est-il terminé ? », « Confirmer mes visites », participation). |
| n°40 « Souvenir personnel » en haut de toutes les vues | Oui, quand la ville n'a pas de journée, y compris sur la Carte. | Il n'apparaît plus que dans le Planning, sous le titre, à la place de la journée qui manque. Les tests ont montré qu'il ne pouvait pas disparaître : quand toutes les journées sont supprimées, c'est le seul accès aux souvenirs détachés (téléchargement du paquet, nettoyage). |
| n°42 Double clic qui sélectionne le texte d'un bouton | Oui. | `user-select: none` sur les boutons et les onglets seulement. Le texte des carnets reste sélectionnable. |
| n°43 Message de Maintenant collé au bord | Oui. | Marge intérieure de 1 rem par 1,25 rem. |

### Le menu « ⋯ »

Nouveau composant `ActionMenu`. Il ouvre une liste de boutons ordinaires, sans rôle ARIA « menu » :

- le bouton est nommé et indique s'il est ouvert ou fermé ;
- à l'ouverture, le focus va sur la première entrée ;
- Échap ou un clic à l'extérieur ferme le menu et rend le focus au bouton « ⋯ » ;
- après le choix d'une entrée qui ouvre une fenêtre (assistant, suppression…), le focus revient au bouton « ⋯ » quand la fenêtre se ferme ;
- le panneau se décale pour rester dans l'écran : vérifié à 320 px en anglais, chinois et espagnol, en thème clair et sombre.

### Trouvé et corrigé pendant le lot

- La carte de l'accueil masquait ce qui dépassait : le menu était coupé. Maintenant, la carte laisse dépasser le menu, et la couverture garde ses coins arrondis.
- À 320 px, quand l'en-tête passe sur deux lignes, le menu sortait de l'écran. Il se décale maintenant pour rester visible.
- À 12 px, l'espagnol « Herramientas » ne tenait plus dans la barre du bas. Chaque colonne prend désormais au moins la largeur de son libellé : vérifié de 320 à 390 px dans les 4 langues.
- Avec les données extrêmes du lot 4, deux éléments débordaient :
  - à 390 px, une adresse web sans espace, dans une ligne en capitales de la vue Transport ;
  - à 320 px, un nom de ville très long dans le sélecteur de la Carte.

  Les capitales peuvent maintenant passer à la ligne. Le sélecteur défile sur le côté, avec le nom complet en infobulle.
- Déjà présent avant le lot : les deux boutons de création de l'accueil se touchaient. Ils sont maintenant espacés.
- Constat n°18 du lot 6, oublié : le bloc de partage disait encore « en attendant l'envoi » sans compte. Il a maintenant les mêmes textes que le bloc hors ligne.

### Fichiers

- Nouveaux : `src/components/ActionMenu.tsx` et `.css`, `src/ship-lot07.css` (chargé en dernier, sans `!important`).
- Modifiés : `src/App.tsx`, `src/components/JourneysApp.tsx`, `GuidedAssistant.tsx` (peut s'ouvrir depuis le menu), `TripCollaboration.tsx`, `NowView.tsx`, `src/main.tsx`, `src/locales/audit-corrections.ts` (2 textes, 4 langues).
- Tests :
  - nouveau `tests/e2e/ship-lot07.spec.ts` (8 cas) ;
  - nouveau `tests/e2e/menus.ts` : deux aides, « ouvrir le menu du carnet » et « ouvrir le menu d'une carte » ;
  - 11 specs adaptées pour passer par les menus : `assistant`, `companion`, `l5-now`, `map-preferences`, `places`, `planning-import`, `multi-trip`, `beta`, `ship-lot06`, `travel-delight` et `palette-claire`. Cette dernière a maintenant 2 carnets, puisque les filtres sont masqués en dessous.

## Ce qui reste hors de ce lot

- La ligne « Chine 2027 · Voir la couverture » et le titre de la vue restent deux lignes distinctes. Les fusionner changerait la couverture du carnet, qui appartient à l'identité visuelle.
- Sur l'accueil à 1440 px, l'illustration de la fresque laisse un grand espace vide au premier affichage, le temps que le dessin apparaisse. C'est le comportement de la branche de la fresque, non modifié ici. À regarder au lot 8.
- La spec `editorial-ui.spec.ts` citée par l'audit n'existe pas dans le dépôt. Elle n'a donc pas été lancée.

## Statut des vérifications

| Vérification | Résultat |
|---|---|
| `tsc` app et tests, `eslint . --max-warnings 0` | ✅ |
| `node --test tests/*.test.mjs` | ✅ 351/351 |
| Nouveau `ship-lot07.spec.ts` | ✅ 8/8 |
| Tests e2e ciblés sur le code final (37 specs : accueil, carnet, menus, assistant, compagnon, Maintenant, cartes, import, sauvegarde, souvenirs, langues, thèmes, accessibilité, données extrêmes, fresque) | 239 réussis, 11 échecs. 10 sont les échecs déjà connus sur HEAD (`iphone-glass:31`, `travel-delight` ×8, `travel-delight-visibility:56`). Le 11ᵉ, `palette-claire:7`, venait de ce lot (filtres masqués) : test adapté, puis spec relancée, 8/8. |
| Revue visuelle à 1440, 390 et 320 px, menus ouverts, dans les 4 langues, en thème clair et sombre, avec focus et débordement horizontal vérifiés | ✅ relue (`captures/`) |
| `npm run verify:local` (laissé de côté au lot 6), suite e2e complète | ⏸ pas lancés, comme convenu : une seule grande vérification à la fin des lots |
| iPhone réel (zoom des champs), Safari/WebKit | ⏸ pas faits |

## Préservation

- Instantané d'avant la fresque et le lot : `C:\Users\eliot\Documents\detours-lot-ship-07-recovery-20261205\`. Il contient le statut, le diff binaire réversible, des copies de `src/`, `tests/` et des dossiers des lots 4 à 6, les empreintes, et le patch d'origine de la fresque (`fresque-03b2d3a.patch`).
- Les tests ont réécrit 61 captures d'anciens lots. Elles sont archivées dans l'instantané (`gate-regenerated`) puis remises à leur état d'avant : HEAD, ou les octets de l'instantané pour celles qui étaient déjà modifiées. Vérification inverse de l'instantané, hors fichiers de la fresque et du lot : ✅.
- `fresque-et-lot-ship-07.patch` : fresque appliquée plus le lot 7, par rapport à l'état après le lot 6. 50 fichiers, sans le rapport ni les captures. `git apply -R --check` : ✅. SHA256 `9CB14100BD6F3A7AFF2B0234EB0274026FC32B6C42233572C76FE6D9A737F916`. La fresque et le lot sont dans un seul patch, parce que le lot modifie aussi le fichier fusionné à la main.

Quand tu voudras committer, la branche de la fresque pourra être considérée comme intégrée : son contenu est déjà dans la copie de travail. Un `git merge` ultérieur entrerait en conflit avec ces mêmes changements non commités : il faudra choisir l'un ou l'autre.
