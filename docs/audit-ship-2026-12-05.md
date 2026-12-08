# Audit avant mise en ligne — Détours — 5 décembre 2026

Audit seulement : aucun fichier de code modifié, aucun commit, push, déploiement ni changement distant.
Captures : [`docs/audit-ship-2026-12-05/`](audit-ship-2026-12-05/).

## Verdict : **pas encore prêt à mettre en ligne**

Le socle est solide : types, lint et 345 tests unitaires passent. Le mode local et le hors-ligne marchent, les 4 langues s'affichent, le partage simulé fonctionne et il n'y a aucune faille d'injection de code. Mais **quatre parcours de base peuvent bloquer ou tromper un nouvel utilisateur** dès le premier jour. Il faut les corriger avant toute ouverture publique.

### Les 5 problèmes les plus graves

1. 🔴 **Ajouter une ville avec un fuseau mal écrit affiche « Nouvelle étape ajoutée. » alors que rien n'est enregistré.** Le formulaire se ferme, la saisie est perdue et l'état passe à « Enregistrement local impossible » (n°1).
2. 🔴 **Créer un carnet depuis un planning est bloqué sans explication.** « EUR » et « Europe/Paris » ressemblent à des valeurs déjà remplies : ce sont des textes d'exemple dans des champs obligatoires vides. Le bouton « Créer et ouvrir le carnet » ne fait rien de visible (n°2).
3. 🔴 **Créer un voyage sans choisir de pays est bloqué.** La devise devient obligatoire, sans aucun signe. Sur téléphone, le bouton « Créer le carnet » semble ne rien faire : l'erreur est cachée plus haut dans le formulaire (n°3).
4. 🔴 **Le bouton « retour » du navigateur ou du téléphone fait quitter l'appli**, depuis n'importe quel écran. Aucun écran n'a d'adresse propre (n°4).
5. 🟠 **La mascotte recouvre du contenu et des boutons** (« Agrandir » de la carte, textes des cartes de droite, en-tête sur mobile). Au clavier, son focus est invisible (n°5).

### Réserve sur la version auditée

- Dépôt audité : `C:\Users\eliot\Documents\app-vacances-27`, branche **`claude/live-activity-video`** (HEAD `708cf72`). Le dossier de la session (`Documents\GitHub\app-vacances-27`) est l'ancien prototype « Carnet de Chine » : il n'a pas été audité.
- **Fresque** : tu m'as signalé en cours d'audit que la version finale aura la fresque sur l'accueil, absente de cette branche. Elle se trouve probablement sur `claude/line-art-tour-du-monde`, ouverte dans un autre dossier de travail ; je ne l'ai pas vérifié. Tout ce qui touche à **l'en-tête de l'accueil** (relief topographique, bouton « Mettre le relief en pause », place des deux boutons de création) est donc à relire sur la version avec fresque. Le reste de l'appli n'est pas concerné.
- `git status` au départ : 16 captures de docs modifiées et 9 éléments non suivis, appartenant à des lots précédents. Je n'y ai pas touché. À la fin, seuls deux éléments sont nouveaux : `docs/audit-ship-2026-12-05.md` et `docs/audit-ship-2026-12-05/`.
- Ce que j'ai créé en dehors de ces deux éléments : `node_modules/` (via `npm ci`, ignoré par Git, nécessaire pour lancer l'appli) et un build de test **dans mon dossier temporaire**, pas dans `dist/`.

---

## Comment l'audit a été fait

- Serveur de dev sur `127.0.0.1:5173` avec une **configuration Supabase factice** (`auditfactice.supabase.co`). Le navigateur de test **bloquait toute adresse externe**, donc rien n'a pu toucher ton vrai projet Supabase ni tes vrais carnets.
- Build de production dans un dossier temporaire, servi sur `127.0.0.1:4173`, pour tester le service worker et le hors-ligne.
- Données : uniquement des carnets créés pendant le test (« Test audit Japon », « Carnet hors ligne », « Week-end à Lisbonne »…), l'exemple Chine du projet et des données extrêmes injectées dans des profils navigateur jetables. Les comptes ont été **simulés** : session factice et réponses Supabase imitées, comme dans `scripts/smoke-common-sharing.mjs`.
- Navigateur : Chromium headless (Playwright Python). Largeurs : 1440, 640, 390 et 320 px.
- Skills appliqués, dans l'ordre : webapp-testing → break-ui → better-accessibility → better-interface (avec better-writing et better-typography) → unslop, thinkui-anti-slop et make-interfaces-feel-better (diagnostic seulement) → web-design-guidelines.

---

## Tableau de tous les problèmes

Gravité : 🔴 bloquant pour la mise en ligne · 🟠 important · 🟡 finition.
Les captures sont dans `docs/audit-ship-2026-12-05/`.

### A. Parcours et données

| # | Gravité | Écran | Étapes pour reproduire | Ce qui se passe → ce qui devrait se passer | Capture | Fichier probable | Correction proposée | Skill |
|---|---|---|---|---|---|---|---|---|
| 1 | 🔴 | Planning → ajouter une ville | Ouvrir un carnet → « Ajouter une étape au voyage » → Ville `Tokyo`, Fuseau `Mars/Olympus` → « Enregistrer la ville » | Le formulaire se ferme, le toast dit « Nouvelle étape ajoutée. », mais **rien n'est ajouté** (« 0 étapes »). Une bannière **verte** dit « Une modification contient des informations invalides », et l'état passe à « Enregistrement local impossible ». La saisie est perdue. → Le fuseau devrait être vérifié dans le formulaire, avec un message sous le champ, et le formulaire devrait rester ouvert. Le toast de succès ne doit s'afficher qu'après un enregistrement réussi. | `raw-trip-with-city.png` | `src/App.tsx:172-183` (le toast part toujours, ligne 182), rejet dans `src/hooks/useTravelState.ts:64` | Valider le fuseau avec `Intl.supportedValuesOf('timeZone')`, ou proposer une liste. Faire renvoyer un succès ou un échec par `setState`, et n'afficher le toast qu'en cas de succès. La bannière d'erreur ne doit pas être verte. | rea:surgical-patch + better-writing |
| 2 | 🔴 | Créer depuis un planning, étape 2 | Accueil → « Créer depuis un planning » → coller un programme → « Reconnaître mon programme » → remplir la ville → « Créer et ouvrir le carnet » | Rien ne se passe à l'écran. Seule une bulle du navigateur (« Please fill out this field », dans la langue du navigateur) pointe la devise, qui **affiche déjà « EUR »**. Ce « EUR » et « Europe/Paris » sont des textes d'exemple dans des champs obligatoires vides. → Préremplir avec de vraies valeurs (devise et fuseau déduits du pays, ou ceux de l'appareil), ou afficher des champs clairement vides, avec une erreur en français sous le champ. | `planning-import-created.png` (bulle sur « EUR »), `planning-import-review.png` | `src/components/PlanningImport.tsx:234` (`required placeholder="EUR"`, même chose pour le fuseau) | Mettre la valeur par défaut dans `value`, pas dans `placeholder`. Résumer les erreurs en haut de l'étape et mettre le focus sur le premier champ en erreur. | break-ui + better-accessibility (formulaires) |
| 3 | 🔴 | Accueil → Créer un voyage | « Créer un voyage » → titre seulement, aucun pays → « Créer le carnet » (surtout à 390 px) | Le formulaire ne se valide pas. La devise est devenue obligatoire sans aucun signe, et l'erreur est un champ hors écran. Sur mobile, le bouton semble cassé. → Une devise par défaut, ou un champ marqué « obligatoire » avec un message visible près du bouton. | `offdbg-after-create.png` | `src/components/JourneysApp.tsx:230-233` | Devise facultative avec repli (EUR ou celle de l'appareil), ou message d'erreur et défilement jusqu'au champ. Le formulaire est aussi très long pour « un premier détour » : déplacer devise, fuseau, dates et couverture dans « Plus d'options ». | better-writing + better-layout |
| 4 | 🔴 | Tous les écrans (surtout mobile/PWA) | Ouvrir un carnet → « Vue d'ensemble » → bouton retour du navigateur | L'adresse reste `/` partout. Le retour **quitte Détours** (`about:blank` dans le test). Sur Android ou en PWA installée, ça ressemble à un plantage. → Le retour devrait revenir à la vue ou au carnet précédent. | — (mesure : `history.length` inchangé, URL identique) | `src/App.tsx` (vues via `setView`, aucun `pushState`), `src/components/JourneysApp.tsx` | Écrire la vue dans l'URL (`#/carnet/<id>/planning`) avec `pushState` et écouter `popstate`. Cela donne aussi des liens partageables vers une vue. | rea:safe-refactor + test-driven-development |
| 5 | 🟠 | Tous les écrans de carnet, accueil mobile | Ouvrir un carnet à 1440 px ou 390 px | La mascotte flotte **par-dessus** le bouton « Agrandir » de la carte, le texte « repère précis », « compléter cette étape » et l'en-tête mobile (à côté des boutons). → Elle ne doit jamais couvrir un contrôle ni du texte : coin libre réservé, ou masquée quand elle chevauche. | `raw-day-added.png`, `raw-scrolled-bottom.png`, `a11y-focus-mascot.png`, `raw-home-390.png` | `src/components/FloatingMascot.tsx`, `FloatingMascot.css` | Réserver une zone (marge du contenu) ou ancrer la mascotte en bas, dans l'espace de la barre mobile. La replier en pastille quand elle chevauche un élément interactif. | better-layout |
| 6 | 🟠 | Planning, Vue d'ensemble, Transports | Données longues : titre de journée sans espace (168 caractères, comme une URL collée) | La **page entière défile horizontalement** (largeur jusqu'à 2712 px). Les boutons modifier/supprimer de la journée sortent de l'écran. → Le texte doit passer à la ligne. | `break-trip-1440.png`, `break-trip-390.png`, `break-Vue d-1440.png`, `break-Mes t-1440.png` | `.day-date`, `h3` de journée, `.overview-day-link`, en-têtes de `TransportView` (`src/styles.css`, `src/apple-design.css`) | `overflow-wrap:anywhere` et `min-width:0` sur les colonnes de texte, `flex-shrink:0` sur les actions. Limiter aussi la longueur de l'adresse, du nom local et de la description, aujourd'hui sans limite (`src/App.tsx:240-242`). | break-ui |
| 7 | 🟠 | Toute l'appli (connecté) | Session simulée → créer un carnet, un seul onglet ouvert | Toast « **Carnet actualisé depuis un autre onglet.** » alors qu'il n'y a qu'un seul onglet. → Aucun message, ou « Carnet synchronisé ». *Vu avec l'API simulée : à confirmer avec le vrai Supabase.* | `account-trip-signedin.png`, `share-panel-390.png` | `src/hooks/useTravelState.ts:135` | Ne déclencher ce toast que sur un vrai événement `storage` venant d'un autre onglet, pas après l'écriture de la synchro elle-même. | antigravity-awesome-skills:systematic-debugging |
| 8 | 🟠 | Accueil → Supprimer | Avoir deux carnets au même nom (ex. après « Dupliquer ») → « Supprimer » | La fenêtre dit « Supprimer ce carnet ? » **sans dire lequel**, et les boutons sont « Supprimer / Annuler ». Après la suppression, l'ancien toast « Copie indépendante créée… » reste affiché et rien ne confirme la suppression. → Titre « Supprimer « Test audit Japon » ? », bouton « Supprimer le carnet », puis toast « Carnet supprimé » avec « Annuler ». | `delete-trip-confirm.png`, `delete-trip-after.png` | `src/components/JourneysApp.tsx:228` | Nommer l'objet, mettre un verbe et un objet sur le bouton, et proposer d'annuler (une copie de récupération existe déjà). | better-writing |
| 9 | 🟠 | Connexion | Sans réseau (ou serveur injoignable) → Connexion → « Se connecter avec Google » | Le navigateur quitte l'appli pour une **page d'erreur Chrome** (`chrome-error://`). → Vérifier `navigator.onLine` avant la redirection et afficher « Connexion impossible hors ligne ». | `account-signin-unreachable.png` | `src/components/AccountPanel.tsx`, `src/cloud/CloudProvider.tsx` | Garde réseau avant `signInWithOAuth`. | rea:surgical-patch |
| 10 | 🟠 | Ville, 4 langues | Ajouter une ville sans remplir « En quelques mots », puis passer en anglais, chinois ou espagnol | « **Une nouvelle étape à imaginer** » reste en français : ce texte par défaut est **enregistré dans les données**. → Laisser le champ vide en données et afficher un texte traduit seulement à l'écran. | `raw-lang-zh-trip-390.png`, `raw-lang-es-trip-320.png` | `src/App.tsx:177` | `subtitle: ''` en données et un texte de remplacement traduit au rendu. Migrer les anciennes valeurs identiques. | better-writing |
| 11 | 🟠 | Formulaires (ville, journée, activité, voyage, import) | Soumettre une valeur invalide (nuits `-3`, latitude `200`) | Seules les **bulles natives du navigateur** apparaissent, dans la langue du navigateur et non celle de l'appli, sans texte sous le champ. Une ville faite seulement d'espaces ne fait **rien**, sans message. → Erreurs en ligne, traduites, avec `aria-invalid` et focus sur le premier champ. | `raw-city-invalid.png`, `raw-city-invalid2.png` | `src/App.tsx:178` (retour silencieux), formulaires de `App.tsx:238-242` | Un petit composant d'erreur de champ partagé et `noValidate` avec validation au submit. | better-accessibility (formulaires) + better-writing |
| 12 | 🟠 | Import de planning (qualité) | Programme d'exemple (`# Week-end à Lisbonne`, « Jour 1 — samedi 10 avril 2027 : Alfama », « 9h00 Petit-déjeuner à…, Rua … 10 ») | La ville n'est pas trouvée alors que le titre la donne. Le titre de journée garde tout le texte brut (« Jour 1 — samedi 10 avril 2027 : Alfama »). L'adresse reste collée au titre, « Soir : » disparaît et le fuseau proposé est Europe/Paris pour Lisbonne. → Titre « Alfama », adresse dans le champ adresse, moment « Soir », ville proposée « Lisbonne ». | `planning-import-review.png`, `planning-import-created.png` | `src/planning-import/parser.ts`, `src/planning-import/draft.ts` | Ajouter ce cas au corpus `tests/fixtures/planning/` et améliorer l'extraction du titre de journée, de l'adresse et du moment. | test-driven-development |
| 13 | 🟡 | Activité | Mettre `**Arriver tôt**` dans « Détails » | Les astérisques s'affichent tels quels. → Soit rendre le Markdown simple (react-markdown est déjà dans le projet), soit ne pas suggérer ce format. | `raw-lang-zh-trip-390.png` | rendu des étapes, `src/App.tsx:218` | Décider : texte brut assumé, ou Markdown limité. | — |
| 14 | 🟡 | Planning | Rechargement pendant la saisie d'une activité | Le brouillon est perdu sans avertissement (les notes, elles, sont bien gardées ✔). → Avertir avant de quitter, ou garder le brouillon. | — | modales de `src/App.tsx` | `beforeunload` quand une modale contient du texte. | — |
| 15 | 🟡 | Voyage | Créer un carnet « Japon » | Le fuseau du voyage reste `UTC` même avec le pays Japon (la ville, elle, a `Asia/Tokyo`). « Maintenant » peut se tromper de jour pour les étapes sans fuseau. *À confirmer sur un vrai scénario de dates.* | — (données) | `src/components/JourneysApp.tsx:233` | Déduire le fuseau du pays quand il n'y en a qu'un. | — |
| 16 | 🟡 | Accueil, 150 carnets | Profil avec 150 carnets | Tout s'affiche (2 s), sans recherche par nom ni pagination. Il n'y a que les filtres Statut et Pays. | `break-home-1440-full.png` | `src/components/JourneysApp.tsx` | Recherche par titre au-delà d'environ 12 carnets. | — |
| 17 | 🟡 | Accueil, Mon monde | Importer le planning « Lisbonne » | Le carnet importé n'a **aucun pays**, donc Mon monde ne montre pas le Portugal. | `mon-monde-1440.png` | `src/planning-import/draft.ts` | Proposer le pays à l'étape « Vérifier ». | — |
| 18 | 🟡 | Hors ligne, mode local | Couper le réseau dans un carnet sans compte | Le message dit « Les changements peuvent rester enregistrés ici en attendant l'envoi », alors qu'il n'y a **aucun envoi** sans compte. | `offline-carte-390.png` | `src/components/OfflineStatus.tsx` (probable) | Deux textes : avec compte / sans compte. | better-writing |

### B. Accessibilité

| # | Gravité | Écran | Étapes | Ce qui se passe → ce qui devrait se passer | Capture | Fichier | Correction | Skill |
|---|---|---|---|---|---|---|---|---|
| 19 | 🟠 | Toutes les vues | Tab jusqu'à la mascotte | **Focus invisible** : `outline:none` et une ombre de 2 px presque invisible (WCAG 2.4.7). | `a11y-focus-mascot.png` | `src/components/FloatingMascot.css:5-6` | Anneau de focus standard du projet (`var(--focus)`). | better-accessibility |
| 20 | 🟠 | Thème sombre, planning | Préférences → Sombre → ouvrir un carnet | Texte trop pâle : date de journée **3,16:1** (12 px), « · 1 étapes » **3,03:1** (11 px). Il faut 4,5:1 (WCAG 1.4.3). | `a11y-dark-trip.png` | `.day-date` (`src/styles.css`, couleur `#66764f`) et ses surcharges sombres dans `src/theme.css` | Éclaircir ces tons en sombre. | better-colors |
| 21 | 🟠 | Toute l'appli | Mesure des tailles de texte | Beaucoup de texte entre **9 et 11,7 px** : mentions, compteurs, actions des cartes de l'accueil (« Modifier le voyage », « Supprimer » à 11,4 px), « LES BEAUX DÉTOURS » à **6,75 px**. Lecture pénible sur téléphone. | `raw-home-1440.png`, `raw-sec-planning-390.png` | `src/styles.css` (554 `font-size` en px) | Minimum 12 px pour les mentions, 13 à 14 px pour les actions. Tailles en `rem`. | better-typography |
| 22 | 🟠 | Mobile (iPhone) | Taper dans la recherche du carnet | Le champ fait **12,6 px** : iOS Safari zoome toute la page. *Déduit du code et de la mesure : pas testé sur un vrai iPhone.* | — | `src/styles.css` ligne 1 (`.search-box input{font-size:10px}`) et ses surcharges | 16 px sur les écrans tactiles. | better-typography |
| 23 | 🟡 | Changement de vue | Ouvrir un carnet, changer de section | Le titre de l'onglet change ✔, mais **le focus reste sur `body`**. Un lecteur d'écran n'annonce pas le nouvel écran. | — | `src/App.tsx` | Focus sur le `h1` de la vue après navigation. | better-accessibility |
| 24 | 🟡 | Import de planning | Liste des activités reconnues | Des dizaines de boutons « Monter » / « Descendre » ont **le même nom**, sans dire quelle activité ils déplacent. | — | `src/components/PlanningImport.tsx` | `aria-label="Monter « {titre} »"`. | better-accessibility |
| 25 | 🟡 | Toast « Activité déplacée » | Déplacer une activité | Le toast avec « Annuler » disparaît après 8 s (il se met en pause au survol et au focus ✔). Il est difficile à atteindre au clavier ou au lecteur d'écran. | — | `src/components/TravelInteractions.tsx:73-90` | Garder un toast à action jusqu'à sa fermeture, ou mettre l'annulation ailleurs. | better-accessibility |
| 26 | 🟡 | Formulaire activité | « Placer un repère sur la carte » | Les champs latitude et longitude n'ont pas d'étiquette visible distincte (seulement `name=lat`/`lng`). | `raw-activity-dialog.png` | `src/App.tsx:240` | Étiquettes « Latitude » et « Longitude » comme dans le formulaire ville. | better-accessibility |

### C. Mise en page, textes et finitions

| # | Gravité | Écran | Constat | Capture | Fichier | Correction | Skill |
|---|---|---|---|---|---|---|---|
| 27 | 🟠 | Tous les écrans de carnet (surtout mobile) | **Trop de barres avant le contenu** : dates, carte partage/synchro, « Voir Maintenant », « Assistant », H1, « Reprendre », « Exporter », titre du carnet, « Voir la couverture ». Sur 390 px, la première journée commence vers **600 px** sous le haut. | `raw-sec-planning-390.png` | `src/App.tsx:209-216` | Une seule barre d'outils compacte (partage + menu « ⋯ » pour Exporter, Assistant, Reprendre). Synchro réduite à une pastille d'état. | better-layout |
| 28 | 🟠 | Toute l'appli | **« Étape » veut dire deux choses** : une ville (« Étape 01 Tokyo », « Ajouter une étape au voyage ») et une activité (« Ajouter une étape à cette journée », « 0 étapes »). L'anglais dit déjà « stops » d'un côté et « activities » de l'autre. | `raw-day-added.png` | `src/locales/*`, `src/App.tsx` | En français : « ville » ou « étape » pour les villes, « activité » pour le contenu d'une journée. | better-writing |
| 29 | 🟠 | Toute l'appli | **Pluriels faux** à de nombreux endroits : « 1 étapes », « 1 journées », « 1 villes », « 1 résultats affichés », « ses 1 étapes seront retirées », « 2 Mes voyages », « 150 Mes voyages ». | `raw-sec-densemble-1440.png`, `break-home-1440.png`, `raw-day-added.png` | `src/App.tsx:218` (`{n} {t("étapes")}`), `src/components/TripOverview.tsx:126`, `src/components/TravelInteractions.tsx:16`, `src/components/JourneysApp.tsx:208,219` | `Intl.PluralRules` dans `src/locale-utils.ts` et des clés `one`/`other` (le chinois n'en a qu'une). | better-writing |
| 30 | 🟠 | Carnet pratique, sauvegarde, import, partage | **Vocabulaire de développeur visible** : « Application, polices et vues différées », « Contours locaux du monde », « Le cache hors ligne se prépare dans la version publiée ou la version de production », « Blocs non traités, conflits, rattachements incomplets ou champs ambigus », « Seuls les carnets téléchargés de l'espace ouvert sont sauvegardés. Comptes, droits, ressources externes et caches réseau sont exclus ». | `raw-sec-pratique-1440.png`, `raw-home-1440-full.png`, `planning-import-review.png` | `src/components/PracticalView.tsx`, `src/components/BackupPanel.tsx`, `src/components/PlanningImport.tsx` | Une phrase utile par bloc, et les détails dans un « En savoir plus ». | better-writing |
| 31 | 🟡 | Vue d'ensemble, Maintenant, Outils | **Titres en double ou incohérents** : H1 « Vue d'ensemble » puis H2 « Vue d'ensemble ». « Maintenant » s'affiche sous le H1 « Mon carnet pratique ». La barre mobile dit « Outils », le H1 « Mes outils sur place » et le H2 « Pratique ». | `raw-sec-densemble-1440.png`, `raw-sec-maintenant-1440.png`, `raw-sec-place-390.png` | `src/App.tsx`, `TripOverview.tsx`, `NowView.tsx`, `TravelTools.tsx` | Un seul titre par vue, le même que l'entrée de navigation. | better-writing |
| 32 | 🟡 | En-têtes de vue (desktop) | Les boutons « Reprendre / Exporter le carnet » s'arrêtent au milieu de la ligne (vers x = 1125 sur 1410), ni alignés à droite ni sous le titre. | `raw-sec-pratique-1440.png` | `src/App.tsx:212` (en-tête de vue) | Aligner à droite du titre. | better-layout |
| 33 | 🟡 | Planning | Dates écrites « Vendredi 2 **Avril** 2027 » : en français et en espagnol, le mois prend une minuscule. | `raw-day-added.png` | `src/styles.css` `.day-date{text-transform:capitalize}` | Ne mettre la majuscule qu'au premier caractère, en JS. | better-typography |
| 34 | 🟡 | Import, nombres | « 0 / 50,000 caractères » (séparateur anglais, qui suit la langue du **navigateur** et non celle de l'appli). | `planning-import-start.png` | `src/components/PlanningImport.tsx:182` (`toLocaleString()` sans langue) | `toLocaleString(locale)`. | better-writing |
| 35 | 🟡 | Accueil vide | Trois boutons de création (« Créer depuis un planning », « Créer un voyage », « Créer mon premier carnet »). Les filtres Statut et Pays s'affichent alors qu'il n'y a aucun carnet. | `raw-home-1440-full.png` | `src/components/JourneysApp.tsx:207-214` | Cacher les filtres sous 2 carnets. Une seule action principale dans l'état vide. *À revoir avec la fresque.* | better-layout |
| 36 | 🟡 | Accueil 320 px | Le bouton « Télécharger ma sauvegarde complète » **dépasse de sa carte**. La liste déroulante « Tous les statuts » est coupée en « Tous les statu ». | `raw-home-320-full.png` | `src/components/BackupPanel.tsx`, `JourneysApp.css` | Boutons en pleine largeur sous 360 px. | better-layout |
| 37 | 🟡 | Carte d'un carnet (accueil) | 6 actions en petits liens de 11 px (souvenirs, modifier, dupliquer, repartir ici, partager, supprimer). « Supprimer » ressemble aux autres. Texte de remplissage « Les beaux détours commencent ici. ». | `planning-import-created.png` (bas) | `src/components/JourneysApp.tsx:219` | Ouvrir, plus un menu « ⋯ », avec la suppression isolée en rouge discret. | better-ui |
| 38 | 🟡 | Barre du haut | L'icône « ? » s'appelle « Informations pratiques » et ouvre seulement « Mon carnet pratique », alors qu'un « ? » promet de l'aide. | `help-dialog.png` | `src/App.tsx:209` | Retirer le doublon, ou en faire une vraie aide. | better-writing |
| 39 | 🟡 | Carnet pratique | Icône « wifi barré » alors que le texte dit « Internet disponible ». | `raw-sec-pratique-1440.png` | `src/components/PracticalView.tsx` | Icône selon l'état. | — |
| 40 | 🟡 | Vues Carte et Planning | Le bloc « Souvenir personnel » apparaît **tout en haut** du carnet, hors d'une journée, y compris sur la Carte. | `raw-trip-new-1440.png`, `offline-carte-390.png` | `src/components/Souvenirs.tsx:87`, placement dans `App.tsx` | Le laisser seulement dans la carte de chaque journée. | better-layout |
| 41 | 🟡 | Mon monde | La carte du monde a deux **lignes horizontales parasites** (fermeture de polygones à l'antiméridien). Le sélecteur « Palette » se confond avec les palettes de l'appli. | `mon-monde-1440.png` | `src/components/WorldView.tsx` | Couper les polygones à l'antiméridien. Renommer en « Couleurs de la carte ». | — |
| 42 | 🟡 | Double clic | Un double clic sur un bouton sélectionne son texte (« Ajouter » surligné). | `raw-day-added.png` | styles des `.btn` | `user-select:none` **uniquement** sur les boutons. | make-interfaces-feel-better |
| 43 | 🟡 | Messages | Le message « Aucune journée datée ne correspond… » est collé au bord gauche de son cadre, sans marge intérieure. | `raw-sec-maintenant-1440.png` | `src/components/NowView.tsx` / `NowView.css` | Marge intérieure du composant message. | better-layout |
| 44 | 🟡 | Espagnol | « Ver Ahora » (majuscule en trop), « Asistente del cuaderno ». Les boutons longs passent juste à 320 px. | `raw-lang-es-trip-320.png` | `src/locales/es.ts` | Relecture native ES et ZH. | better-writing |
| 45 | 🟡 | Code CSS (dette) | 217 Ko de CSS sur 30 fichiers, `styles.css` minifié à la main (19 lignes), 42 `!important`, sélecteurs `html:root:root` pour gagner en priorité, **38 tailles de police différentes** sur un seul écran. Chaque correction visuelle risque d'en casser une autre. | — | `src/styles.css`, `src/apple-design.css`, `src/theme.css`, `src/components/TravelDelight.css` | Après les lots bloquants : réduire à une échelle de 6 à 7 tailles et 4 rayons en variables, puis supprimer les surcouches. | better-typography + better-ui |

### D. Performance (constats, pas de mesure Lighthouse)

| # | Gravité | Constat | Fichier | Correction |
|---|---|---|---|---|
| 46 | 🟡 | Fichiers JS lourds : `document-pdf` **574 Ko** (chargé seulement pour l'import PDF ✔), `index` 445 Ko, `translations` 199 Ko (les 3 langues étrangères dans un seul fichier), `cloud` 217 Ko chargé même sans compte. | `vite.config.ts` (manualChunks) | Une langue par fichier. Charger `cloud` seulement si une session existe. |
| 47 | 🟡 | `world-geography.json` (≈1 Mo) est demandé puis annulé (`ERR_ABORTED`) à chaque changement de vue avec carte. | `src/components/TripMap.tsx` | Mettre en cache le chargement au niveau du module. |

---

## « Look IA » à enlever (diagnostic, rien n'est corrigé)

Direction proposée (unslop) :
- **Produit** : un carnet de voyage personnel qui marche hors ligne.
- **Caractère** : calme, précis, un peu chaleureux.
- **Monde** : papier, cartes, encre.
- **Moments** : la fresque de l'accueil et la carte du voyage.
- **Signature** : l'hirondelle.

Le reste devrait se taire.

**Transversal**
- **Effet « verre dépoli »** (`backdrop-filter: blur(24-26px) saturate(1.4-1.8)`) sur la barre latérale, la barre du haut, la barre mobile et les étiquettes de couverture, avec un dégradé sur la sélection (`glass-selection`). C'est la signature de beaucoup d'applis générées. Sur un fond beige uni, il n'apporte rien et coûte en performance sur mobile.
- **Pilules partout** : 21 éléments en `border-radius: 999px` sur un écran, plus 13 rayons différents (5, 6, 10, 12, 14, 15, 16, 20, 22, 26 px…). Les boutons, onglets, compteurs, cartes de ville et la barre mobile ont tous la même forme molle.
- **Sur-titres en capitales espacées** au-dessus de chaque titre : « À GARDER, À RETROUVER », « LES INFORMATIONS DU CARNET, AU BON ENDROIT », « TOUT LE VOYAGE EN UN REGARD », « MON VOYAGE », « LE FIL DU VOYAGE », « ÉTAPE 01 », « PERSONNALISE TON CARNET », « LES VOYAGES LAISSENT UNE TRACE », « LA LISTE DES « ET POURQUOI PAS ? » », « VOTRE COMPAGNON DE VOYAGE ». Le procédé est répété au point de devenir un gabarit.
- **Phrases d'ambiance creuses** qui ne disent rien sur le carnet : « Prendre le temps. Garder l'envie de découvrir. » (bas de la barre latérale), « Le monde, au gré des envies. », « Ton voyage évolue. Ton carnet aussi. ♡ », « Un itinéraire qui grandit avec tes envies », « Les beaux détours commencent ici. », « Une nouvelle étape à imaginer », « De nouveaux détours à imaginer », « Une journée à imaginer », « Pas d'horaires imposés. Profite à ton rythme. », « Et s'il reste un peu de temps ? ». Une ou deux, ça fait une voix. Dix, ça sonne généré.
- **Emoji-symbole dans la navigation** : « Mes envies & bonus ♡ » et le cœur du pied de page.
- **Trop de graisses** : 400, 500, 600, 650, 700 et 800 sur le même écran. La hiérarchie vient du gras plutôt que de la taille et de l'espace.
- **Tout en cartes** : chaque bloc est un panneau arrondi à fine bordure et ombre très légère. Rien ne domine, il n'y a pas d'élément « gagnant » par écran (test thinkui).
- **Même illustration pour tout** : la colline verte avec un soleil (`/travel-landscape.svg`) sert de couverture à chaque carnet et à chaque ville. Avec 3 carnets, l'accueil montre trois fois la même image.
- **Petits textes explicatifs partout** (11 px gris) : l'appli parle beaucoup d'elle-même (stockage, cache, exclusions) au lieu de parler du voyage.

**Accueil** *(à relire sur la version avec fresque)*
- Relief topographique animé avec un bouton « Mettre le relief en pause » flottant sous les CTA : décor qui réclame son propre contrôle.
- État vide : une pastille de texte au-dessus d'une icône livre dans un carré vert, puis un titre, un paragraphe et un bouton. C'est le gabarit d'état vide classique.
- Statistiques « 2 Mes voyages · 2 étapes · 3 journées » : chiffres sans intérêt pour l'utilisateur, et mal formulés.

**Carnet (planning)**
- Cartes de droite « Le petit pense-bête » (teinte jaune, olive en sombre) et « Et s'il reste un peu de temps ? » avec une icône étincelles : remplissage, même sur un carnet vide.
- Compteur « ✓✓ 0 / 0 étapes vécues » en pilule verte, affiché même quand il n'y a rien.
- « Préparer cette journée — Plan initial » : un grand bloc vide pour une option avancée.

**Vue d'ensemble**
- « Les souvenirs du voyage » : une boîte à photos inclinée avec « 0 photos », placée au-dessus des étapes réelles. C'est un moment décoratif sans contenu.

**Carnet pratique**
- Liste d'états techniques alignée à droite avec des statuts en petites capitales (« Disponible ici », « À vérifier », « Internet requis ») : on dirait un tableau de bord de développeur.

**Préférences**
- Sur-titre « PERSONNALISE TON CARNET », puis le titre « Afficher la mascotte » répété en case à cocher. 13 palettes : choix pléthorique pour une appli de carnet.

**Ce qui manque pour avoir l'air d'une vraie appli**
- Une vraie hiérarchie par écran : un élément principal (la journée, la carte) et une barre d'outils discrète.
- Des adresses (URL) par écran et un retour arrière qui marche.
- Des erreurs placées sous les champs, dans la langue de l'appli.
- Des couvertures propres à chaque carnet (couleur du pays, photo choisie, ou carte miniature des étapes) au lieu de la même colline.
- Une échelle typographique courte et constante.

*Étape « références » de thinkui-anti-slop non faite : son serveur MCP n'est pas configuré. Pas de comparaison avec des écrans de référence.*

---

## Statut précis de chaque test

| Domaine | Test | Statut | Détail |
|---|---|---|---|
| Préparation | `git status`, branche | ✅ Réussi | `claude/live-activity-video`, état noté et inchangé |
| Code | `tsc -p tsconfig.json --noEmit` | ✅ Réussi | 0 erreur |
| Code | `tsc -p tsconfig.tests.json --noEmit` | ✅ Réussi | 0 erreur |
| Code | `eslint . --max-warnings 0` | ✅ Réussi | 0 avertissement |
| Code | `node --test tests/*.test.mjs` | ✅ Réussi | 345/345 |
| Code | `npm run test:e2e` (Playwright du projet) | ⬜ Pas fait | Écrit des captures dans le dépôt, hors du périmètre audit |
| Code | `npm run verify:local` (gate complet) | ⬜ Pas fait | Remplace `dist/` et écrit des preuves, interdit par la règle n°1. PGlite non configuré |
| Build | `vite build` + `build-sw.mjs` (dans le dossier temporaire) | ✅ Réussi | 117 fichiers en cache hors ligne. Avertissement : fichiers JS de plus de 500 Ko |
| Arrivée | Accueil 1440 / 390 / 320 | ⚠️ Réussi avec défauts | n°35, 36 |
| Compte | Bouton Connexion → Google | ❌ Échoué (cas hors ligne) | n°9. Vraie connexion Google **bloquée** : compte réel interdit et OAuth non testable en local |
| Compte | Session simulée, synchro, menu compte | ⚠️ Réussi avec défaut | n°7 (toast « autre onglet ») |
| Compte | Erreur serveur 500 pendant la synchro | ✅ Réussi | Message « Synchronisation indisponible… », données gardées |
| Compte | Inscription | ⬜ Sans objet | Pas d'inscription : uniquement Google |
| Carnet | Créer un voyage avec pays | ✅ Réussi | |
| Carnet | Créer un voyage sans pays | ❌ Échoué | n°3 |
| Carnet | Champs vides (titre) | ✅ Réussi | Bloqué par le navigateur, focus sur le titre |
| Carnet | Double clic sur « Créer », « Enregistrer la journée », « Créer un lien » | ✅ Réussi | Pas de doublon |
| Étapes | Ajouter ville / journée / activité | ✅ Réussi | |
| Étapes | Valeurs invalides (nuits négatives, latitude 200) | ⚠️ Réussi avec défaut | Bloqué, mais bulles natives seulement (n°11) |
| Étapes | Fuseau invalide | ❌ Échoué | n°1 |
| Étapes | Nom de ville fait d'espaces | ⚠️ Défaut | Rien ne se passe, aucun message (n°11) |
| Photos | Souvenir JPEG 2400×1600 + légende avec emoji | ✅ Réussi | Gardé après rechargement |
| Photos | Fichier texte renommé `.jpg` | ✅ Réussi | Refus clair |
| Import | Fichier de sauvegarde exporté puis réimporté | ✅ Réussi | Copie indépendante ouverte |
| Import | JSON cassé | ✅ Réussi | « Ce fichier ne contient pas un JSON valide. » |
| Import | Planning texte (Markdown) | ❌ Échoué puis ⚠️ | Bloqué tant que devise et fuseau ne sont pas tapés à la main (n°2). Ensuite créé, avec une qualité d'extraction moyenne (n°12) |
| Import | Planning PDF / DOCX | ⬜ Pas fait | Pas de fichier de test fourni ; non testé |
| Exemple | « Ajouter l'exemple Chine » | ✅ Réussi | Ajouté et ouvert |
| Personnalisation | Thème clair / sombre | ✅ Réussi | Contraste sombre insuffisant (n°20) |
| Personnalisation | Palettes et logos | ⚠️ Partiel | Liste des palettes ouverte et nommée correctement. **Le changement de couleur du logo pour chacune des 13 palettes n'a pas été vérifié visuellement** |
| Personnalisation | Mascotte (raccourcis) | ⚠️ Réussi avec défaut | n°5, 19 |
| Partage | Panneau partage 1440 / 390 / 320 | ✅ Réussi | Pas de débordement (API simulée) |
| Partage | Créer un lien privé (double clic) | ✅ Réussi | Une seule invitation |
| Partage | Accepter une invitation avec un 2ᵉ compte, rôles, révocation | ⬜ Pas fait | Couvert par `scripts/smoke-common-sharing.mjs`, non relancé (il écrit dans `docs/sync/screenshots`) |
| Suppression | Activité, journée, carnet | ⚠️ Réussi avec défaut | Confirmations présentes ; n°8 |
| Hors ligne | SW installé, rechargement hors ligne, modification hors ligne, rechargement | ✅ Réussi | Build de production local |
| Hors ligne | Navigation Carte / Outils / Bonus hors ligne | ✅ Réussi | Messages clairs ; n°18 |
| Hors ligne | Retour en ligne et synchro d'un compte | ⬜ Pas fait | Le retour en ligne a été testé en mode local seulement. La synchro réelle demande le vrai Supabase |
| Hors ligne | Ouverture à froid sans visite préalable | ✅ Comportement attendu | Erreur navigateur normale |
| Langues | FR / EN / ZH / ES : accueil et carnet, 390 et 320 | ⚠️ Réussi avec défaut | `lang` correct, pas de débordement ; n°10, 44. Relecture des traductions par un natif **pas faite** |
| Mobile | 390 et 320 px, toutes les sections | ⚠️ Réussi avec défauts | n°5, 27, 36 |
| Rechargement | En pleine saisie (activité) | ⚠️ Défaut | n°14 |
| Rechargement | Juste après la saisie d'une note | ✅ Réussi | Note gardée |
| Retour arrière | Bouton retour | ❌ Échoué | n°4 |
| Console | Erreurs JS (`pageerror`) | ✅ Aucune | Sur tous les parcours |
| Réseau | Requêtes en échec | ✅ Attendu | Uniquement les tuiles OpenStreetMap (bloquées volontairement) et `world-geography.json` annulé (n°47). Plus un 500 provoqué exprès |
| Break-ui | 150 carnets, 31 villes, 300 activités dans une journée, titres de 140 caractères, emojis, `<img onerror>`, arabe, chinois | ⚠️ Partiel | Aucune injection ✅, chargement en 2 s ✅ ; débordement horizontal ❌ (n°6). **Interrupteur « Démo / Pire cas » pas installé** : il aurait fallu modifier le code |
| A11y | Tabulation clavier (accueil, carnet, fenêtres) | ⚠️ Réussi avec défaut | Ordre logique, piège de focus dans les fenêtres ✅, Échap rend le focus ✅ ; n°19 |
| A11y | Noms accessibles | ✅ Réussi | Aucun contrôle visible sans nom ; n°24, 26 |
| A11y | Contrastes (clair) | ✅ Réussi | Calcul automatique sur le texte visible |
| A11y | Contrastes (sombre) | ❌ Échoué | n°20 |
| A11y | Reflow 320 px et équivalent zoom 200 % (640 px) | ✅ Réussi | Fenêtres atteignables en défilant |
| A11y | Texte agrandi à 200 % | ✅ Réussi | Pas de débordement |
| A11y | Mouvement réduit | ⚠️ Partiel | Aucune animation CSS active avec `reduce` ✅, et 7 règles dédiées. **Animations en canvas (relief, mascotte) pas vérifiées image par image** |
| A11y | Vrai lecteur d'écran (NVDA, VoiceOver) | ⬜ Pas fait | Non disponible dans cet environnement ; seul l'arbre d'accessibilité a été lu |
| Appareils | iPhone / Safari réel, Android réel | ⬜ Pas fait | Chromium seulement ; n°22 est déduit |
| Performance | Lighthouse / Web Vitals / réseau lent | ⬜ Pas fait | Seulement les tailles de build et le temps de chargement local (environ 1 s) |

---

## Plan de correction en lots

Chaque lot est indépendant et vérifiable. Donne-les-moi un par un. Pour chacun, je suivrai `detours-local-lot-delivery` : vérifier l'état, faire une correction bornée, des tests ciblés, puis un rapport local, sans rien envoyer.

**Lot 1 — Formulaires qui mentent ou bloquent (🔴 n°1, 2, 3, 11)**
Fichiers : `src/App.tsx` (cityForm, stepForm, dayForm), `src/hooks/useTravelState.ts:64`, `src/components/PlanningImport.tsx:234`, `src/components/JourneysApp.tsx:230-233`.
Faire : valider le fuseau, n'afficher le succès qu'après une écriture réussie, garder la modale ouverte en cas d'erreur, mettre de vraies valeurs par défaut pour la devise et le fuseau (import et création), ajouter des erreurs en ligne traduites.
Accepté si : fuseau `Mars/Olympus` → erreur sous le champ, modale ouverte, aucun toast de succès ; import Markdown créé en un clic après avoir donné la ville ; création d'un voyage sans pays possible.
Vérifier : nouveaux tests e2e ciblés (`tests/e2e/planning-import.spec.ts`, un nouveau test pour le formulaire ville), puis `npm run typecheck`, `npm run lint`, `npm test`.
Skills : rea:surgical-patch, better-accessibility, better-writing.

**Lot 2 — Retour arrière et adresses par écran (🔴 n°4, 🟡 n°23)**
Fichiers : `src/App.tsx`, `src/components/JourneysApp.tsx`, nouveau petit module de routage par hash.
Accepté si : accueil → carnet → vue → retour, retour revient à l'accueil puis reste dans l'appli ; le focus va sur le `h1` ; les invitations `#invite=` marchent toujours.
Vérifier : nouveau test e2e de navigation, `smoke-common-sharing` en profil jetable, hors-ligne (`smoke-pwa-mobile`).
Skills : rea:safe-refactor, test-driven-development.

**Lot 3 — Mascotte, focus et contrastes (🟠 n°5, 19, 20)**
Fichiers : `src/components/FloatingMascot.tsx`, `FloatingMascot.css`, `src/theme.css`.
Accepté si : la mascotte ne chevauche aucun contrôle à 1440, 390 et 320 px ; focus visible ; contraste ≥ 4,5:1 sur la date et les compteurs en sombre.
Vérifier : captures avant/après, tests `floating-mascot.spec.ts` et `mascot.spec.ts`.
Skills : better-layout, better-accessibility, better-colors.

**Lot 4 — Textes longs et données extrêmes (🟠 n°6, 🟡 n°16)**
Fichiers : CSS des journées, de la vue d'ensemble et des transports, limites `maxLength` dans `src/App.tsx:240-242`.
Accepté si : le jeu « pire cas » de cet audit (titres sans espace, emojis, 300 activités) ne crée aucun défilement horizontal à 1440, 390 et 320 px.
Vérifier : relancer le script break-ui (je peux l'ajouter comme fixture de test si tu veux).
Skills : break-ui.

**Lot 5 — Langue et vocabulaire (🟠 n°10, 28, 29, 30 ; 🟡 n°31, 33, 34, 38, 44)**
Fichiers : `src/locale-utils.ts` (pluriels), `src/locales/*`, `src/App.tsx:177`, composants cités.
Accepté si : « 1 étape », « 1 journée », « 1 résultat » dans les 4 langues ; « activité » distincte de « étape » ; pas de texte français enregistré dans les données ; vocabulaire technique déplacé dans « En savoir plus ».
Vérifier : `tests/locale.test.mjs` étendu, `world-languages.spec.ts`.
Skills : better-writing.

**Lot 6 — Fiabilité secondaire (🟠 n°7, 8, 9 ; 🟡 n°14, 15, 17, 18)**
Toast « autre onglet », fenêtre de suppression nommée avec annulation, garde hors ligne avant Google, avertissement de brouillon, fuseau et pays déduits.
Vérifier : tests ciblés, puis **`npm run verify:local`**, puisque ce lot touche la persistance et la synchro.
Skills : antigravity-awesome-skills:systematic-debugging, rea:surgical-patch.

**Lot 7 — Clarifier les écrans (🟠 n°21, 22, 27 ; 🟡 n°32, 35, 36, 37, 40, 42, 43)**
Barre d'outils de carnet compacte, tailles de texte minimales, recherche à 16 px sur mobile, cartes de l'accueil avec un menu « ⋯ ». **Fait sur la version avec fresque.**
Vérifier : revue visuelle 1440, 390 et 320 px dans les 4 langues, puis `apple-design.spec.ts` et `editorial-ui.spec.ts`.
Skills : better-layout, better-typography, make-interfaces-feel-better.

**Lot 8 — Retirer le look IA (section « Look IA »)**
Moins de verre dépoli et de pilules, moins de sur-titres en capitales, phrases d'ambiance réduites à 1 ou 2 signées, couvertures propres à chaque carnet, échelle de 6 à 7 tailles et 4 rayons.
Vérifier : captures avant/après par écran, pas de régression de contraste ni de mouvement réduit.
Skills : unslop (direction déjà proposée plus haut), better-ui, better-typography.

**Lot 9 — Dette CSS et performance (🟡 n°45, 46, 47, 41)**
Un fichier de traduction par langue, `cloud` chargé à la demande, cache de la géographie, ménage des surcouches CSS et des `!important`.
Vérifier : taille des fichiers avant/après, `npm run build`, `smoke-production`, gate complet.
Skills : vercel-agent-skills:vercel-optimize, rea:safe-refactor.

**Avant la mise en ligne (après les lots 1 à 6)** : faire sur de vrais appareils (iPhone Safari, Android Chrome) les tests marqués « Pas fait » : vraie connexion Google sur un compte de test, invitation avec un 2ᵉ compte réel, synchro après retour en ligne, lecteur d'écran (VoiceOver), puis `npm run verify:local` en entier.
