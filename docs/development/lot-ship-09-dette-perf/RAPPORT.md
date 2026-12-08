# Lot ship 09 — Dette CSS et performance

Date : 6 décembre 2026. Branche `claude/live-activity-video`, HEAD `708cf72`. Rien n'est commité, poussé ni déployé.
Audit source : `docs/audit-ship-2026-12-05.md`, lot 9 (🟡 n°45, 46, 47, 41).
Copie de secours d'avant le lot : `C:\Users\eliot\Documents\detours-lot-ship-09-recovery-20261206` (le contrôle d'application à l'envers passe).

## Ce qui change pour l'utilisateur

- **Premier chargement plus léger.** En français et sans compte, la première visite charge environ **563 Ko de JavaScript au lieu d'environ 1 115 Ko**. Les traductions et la bibliothèque cloud ne sont plus préchargées.
- **Une langue à la fois.** En anglais, en espagnol ou en chinois, seul le fichier de cette langue est chargé, avant le premier affichage : le texte arrive directement dans la bonne langue, sans passer par le français. Changer de langue charge le fichier de la nouvelle langue.
- **Le cloud à la demande.** La bibliothèque Supabase (≈ 218 Ko) ne se charge que si un compte est connu sur l'appareil, si l'adresse revient d'une connexion, ou au moment où l'on se connecte.
- **Carte du monde sans traits parasites (n°41).** Les deux lignes horizontales qui traversaient la carte ont disparu. Elles venaient de la Russie, des Fidji et de l'Antarctique, dont les contours passaient d'un bord de la carte à l'autre.
- **« Couleurs de la carte » (n°41).** Dans Mon monde, le sélecteur « Palette » s'appelle maintenant « Couleurs de la carte », dans les quatre langues, pour ne plus se confondre avec les palettes de l'application.
- **Contours du monde téléchargés une seule fois** par page (3,9 Mo), au lieu d'une fois par carte ouverte.

## Ce qui a été fait

### n°45 — Un fichier de traduction par langue

- `src/locale-core.ts` contient tout le moteur de langue sans les dictionnaires. Il les charge à la demande avec `loadLanguage()`, qui garde le résultat en mémoire et peut réessayer après un échec.
- Les nouveaux fichiers `src/locales/lang-en.ts`, `lang-zh.ts`, `lang-es.ts` et `shared.ts` assemblent les dictionnaires existants, dans le même ordre qu'avant.
- `src/locale-utils.ts` réexporte le moteur et enregistre les trois langues tout de suite. Il sert aux tests et aux scripts node, qui n'ont donc pas changé.
- `src/i18n.tsx` attend que la langue soit chargée avant le premier rendu, et garde l'ancienne langue affichée pendant un changement.
- Les composants importent `locale-core` au lieu de `locale-utils`.
- `vite.config.ts` remplace le bloc `translations` par `lang-en`, `lang-zh`, `lang-es` et `lang-shared`.
- Contrôle : 1 720 clés, aucune différence avec les dictionnaires d'avant le lot (`lot9-locales-check`).

### n°46 — `cloud` chargé à la demande

- `src/cloud/client.ts` n'importe plus `@supabase/supabase-js` au démarrage. `loadClient()` le charge une seule fois, avec les mêmes options d'authentification qu'avant. `cloudWanted()` décide si le chargement est utile dès le départ.
- `src/cloud/CloudProvider.tsx` ne démarre la session qu'en cas de besoin. Il la démarre aussi quand un autre onglet se connecte. `signIn`, `signOut`, `cloudRpc` et la requête du monde chargent le client à la demande.
- `src/components/SharePanel.tsx` utilise le client déjà chargé.

### n°47 — Cache de la géographie

- Nouveau `src/world-geography.ts` :
  - le fichier est téléchargé une seule fois par page ;
  - après un échec, le téléchargement est retenté ;
  - `splitAntimeridian` coupe les contours aux sauts de ±180°.
- `TripMap.tsx` et `WorldView.tsx` l'utilisent tous les deux.
- Dans les données d'origine, 5 contours sautaient d'un bord à l'autre. Après découpe, il n'en reste aucun. Les seuls bords restants sont les 2 fermetures voulues le long du pôle Sud.

### Ménage CSS

Selon le script de prunage, aucun composant n'affiche plus ces 13 classes :

`amap-link`, `assistant-entry`, `avatar`, `export-button`, `favorites-filter`, `heading-rule`, `heart-btn`, `map-mode`, `mini-note`, `share-members-heading`, `shared-step-address`, `terrain-toggle`, `tiny-line`.

Leurs sélecteurs ont été retirés. Dans une liste `:is()` / `:where()`, seule l'entrée morte est enlevée, et le reste de la règle demeure.

Les classes fabriquées à l'exécution restent volontairement : `bonus-count`, `category-*`, `live-sync-*`, `offline-ready`, `step-address`.

| CSS (src/) | Avant | Après |
|---|---|---|
| Taille totale (34 fichiers) | 238 749 octets | 235 252 octets |
| `html:root:root` | 630 | 621 |
| `!important` réels | 43 | 42 |
| Feuille principale du build | 187,77 Ko | 184,45 Ko |

**Les 42 `!important` restants sont gardés.** Un script a retiré le `!important` de chaque déclaration, puis comparé les styles calculés à 1440 et 390 px (`lot9-important.mjs`) :

- sur `.practical-packing-add` et `.transfer-stations`, l'enlever change l'affichage : ils sont porteurs ;
- `.practical-chinese` et `.currency-swap` n'ont pas pu être mesurés (éléments absents de l'exemple) ;
- les autres sont des cas où `!important` est l'outil prévu. Ils ont été relus un par un :
  - la coupure des animations sous `prefers-reduced-motion` (`styles.css`, `theme.css`, `apple-design.css`, `LiveActivities.css`, `TravelDelight.css`) ;
  - les feuilles d'impression (`@media print`) ;
  - les contrôles Leaflet (`TripMap.css`) ;
  - la couleur du halo SVG des activités en direct.
- Quatre de ceux de `TravelDelight.css` visent `.topographic-art`, qui appartient au composant mort mentionné plus bas. Ils partiront avec lui.

Les retirer à l'aveugle risquait une régression pour un gain nul.

## Tailles avant / après (`npm run build`)

| Fichier | Avant | Après |
|---|---|---|
| `index` (JS principal) | 471,53 Ko | 341,12 Ko |
| `translations` (toutes langues, préchargé) | 199,33 Ko | — |
| `lang-en` / `lang-zh` / `lang-es` | — | 49,34 / 47,40 / 51,54 Ko |
| `lang-shared` (chargé avec toute langue étrangère) | — | 182,97 Ko |
| `cloud` | 217,40 Ko, préchargé | 218,52 Ko, à la demande |
| `world-geography` | — | 1,23 Ko |
| `react` | 221,87 Ko | 221,87 Ko |
| CSS principale | 187,77 Ko | 184,45 Ko |
| `index.html`, modules préchargés | react, translations, index-B4, cloud | react seul |

Les relevés complets sont dans `mesures/build-avant.txt` et `mesures/build-apres.txt`. L'avertissement sur `sprites.js` existait avant le lot.

## Limites connues

- **`lang-shared` contient encore les quatre langues** des tables communes (souvenirs, assistant, mascotte, corrections d'audit…). Ces tables sont écrites ligne par ligne `[fr, en, zh, es]`. Une personne en anglais charge donc `lang-en` (49 Ko) **et** `lang-shared` (183 Ko). En français, rien n'est chargé. Pour séparer ces tables par langue, il faudrait réécrire une quinzaine de fichiers de traduction : c'est un chantier à part.
- **`src/components/TopographicArt.tsx` n'est plus utilisé nulle part.** Je ne l'ai pas supprimé : ce n'était pas demandé, et ça reste réversible. À supprimer si tu le confirmes.
- **Le script `scripts/smoke-production.mjs` a été corrigé.** Il attendait l'ancien pluriel espagnol, alors que l'application affiche `1 país · 1 visita confirmada` depuis le lot 5. Cet échec existait avant le lot 9.

## Captures

- Avant : `captures/avant-mon-monde-1440.png`, la capture de l'audit, avec les deux traits horizontaux.
- Après : `captures/apres-mon-monde-1440.png` et `captures/apres-mon-monde-390.png`. Il n'y a plus de trait.

## Tests

Résultat global : **la porte complète `npm run verify:local` est en échec** (`globalGatePassed=false`).

L'échec vient de problèmes **antérieurs au lot 9**, reproduits sur une copie du code d'avant le lot (`src`, `tests`, `vite.config.ts` et `index.html` de la copie de secours, mêmes scripts, même machine). Le détail des étapes est dans le tableau ci-dessous.

| Vérification | Résultat |
|---|---|
| Types (app et tests), lint | ✅ réussis |
| Tests unitaires (dont `world-geography.test.mjs`, 3 tests) | ✅ réussis |
| `npm run build`, service worker, intégrité du build | ✅ réussis |
| Compatibilité SQL L6 (PGlite 0.6.1 installé à part dans `Documents\detours-test-tools`, avec ton accord) | ✅ réussie |
| `tests/e2e/ship-lot09.spec.ts` (5 cas : pas de cloud ni de traduction en français sans compte ; anglais sans passage par le français ; cloud chargé avec un compte connu ; géographie téléchargée une fois ; « Couleurs de la carte ») | ✅ 5/5 |
| `smoke-production` (carte, hors ligne, quatre langues hors ligne, Mon monde ouvert hors ligne) | ✅ réussi |
| `verify:local`, étapes 1 à 9 | ✅ réussies (93 tests navigateur retenus) |
| `verify:local`, étape 10 « palettes, logo et préférences » | ❌ 36 réussis, 1 échec : `iphone-glass:32`. La sélection du dock s'arrête à 1,34 px du bouton Bonus (tolérance 1 px). **Même échec sur le code d'avant le lot 9** (1,24 px, 3 fois sur 3), y compris en remettant les CSS d'avant le lot. |
| `verify:local`, 25 étapes suivantes | Non lancées par la porte, qui s'arrête au premier échec. Je les ai lancées à part, en diagnostic. **Ce n'est pas une porte verte.** |
| Diagnostic : 15 de ces 25 étapes | ✅ réussies : planning simulé, états L4/L5/L6, `smoke-production`, sauvegarde, partage commun, L4 hors ligne et sur disque, L6, kit JSON, PDF/DOCX, souvenirs (navigateur et compilé), mascotte (navigateur et compilée), PWA mobile, titre d'installation |
| Diagnostic : `smoke-ui`, `smoke-l5-now`, `smoke-l8-release`, compagnon, assistant compilé, lieux, planning compilé | ❌ en échec, **à l'identique sur le code d'avant le lot 9**. Ces scripts n'ont pas suivi les lots précédents (raccourci `.now-shortcut`, bouton « Assistant du carnet », téléchargements, onglets). C'est à réparer à part. |
| Diagnostic : assistant navigateur | ❌ 13 réussis, 1 échec, sur un cas déjà connu pour être instable avant ce lot |
| Diagnostic : mise à jour Chrome et WebKit | ⛔ bloqué : la partie Chrome passe, mais WebKit n'est pas installé sur la machine (`npx playwright install` le téléchargerait) |
| Suite e2e complète (port 5215) | 313 réussis, 10 échecs : les 9 échecs connus de HEAD (`travel-delight` ×8, `travel-delight-visibility:56`) et `iphone-glass:32`, antérieur comme expliqué plus haut |
| Préservation | ✅ Les preuves `docs/` régénérées par les tests ont été archivées dans `gate-regenerated/` de la copie de secours, puis remises en état. Le contrôle d'application à l'envers de `tracked.diff` passe, et tous les fichiers non suivis d'avant le lot sont présents. |
| Safari/WebKit, iPhone réel, vrai compte Supabase, publication | ⏸ non faits |

Preuves : `mesures/verify-local.log` et `mesures/verify-local-validation.json` (`sourceUnchanged: true`).

## Fichiers du lot

Le patch `lot-ship-09.patch` couvre 40 fichiers. Il part de l'état d'avant le lot (copie de secours), ou de HEAD pour `scripts/smoke-production.mjs`.

- SHA256 : `1C14B964C643D6B627928570C495300EF4DD023932A226602AA9F5FAB7CCE503`
- Contrôle `git apply -R --check` : OK.

Contenu :
- **Nouveaux fichiers** : `src/locale-core.ts`, `src/locales/lang-en.ts`, `lang-es.ts`, `lang-zh.ts`, `shared.ts`, `src/world-geography.ts`, `tests/e2e/ship-lot09.spec.ts`, `tests/world-geography.test.mjs`.
- **Fichiers modifiés** :
  - `src/App.tsx`, `src/backup.ts`, `src/i18n.tsx`, `src/locale-utils.ts`, `src/locales/audit-corrections.ts`, `src/cloud/client.ts`, `src/cloud/CloudProvider.tsx` ;
  - les composants JourneysApp, LiveActivities, NowView, OfflineStatus, PlanningImport, Preferences, SharePanel, TravelMemories, TripMap, TripOverview, TripTiming, WorldView ;
  - 10 feuilles CSS ;
  - `tests/e2e/beta.spec.ts`, `vite.config.ts`, `scripts/smoke-production.mjs`.
