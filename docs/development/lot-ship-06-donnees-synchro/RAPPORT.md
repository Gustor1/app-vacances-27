# Lot ship 06 — Fiabilité secondaire

Date : 2026-12-05. Branche : `claude/live-activity-video` (HEAD `708cf72`), par-dessus les lots 1 à 5 non commités. Source : [audit-ship-2026-12-05.md](../../audit-ship-2026-12-05.md), lot 6 (🟠 n°7, 8, 9 ; 🟡 n°14, 15, 17, 18).

**Aucun commit, push, déploiement ni changement distant.** Les tests n'ont utilisé que des carnets fabriqués par les tests. Pour le test de connexion, toutes les requêtes vers le service de comptes ont été coupées dans le navigateur de test : rien n'est parti vers le vrai service.

## Ce qui a changé

| Constat | Reproduit avant | Maintenant |
|---|---|---|
| n°7 « Carnet actualisé depuis un autre onglet » avec un seul onglet | Par le code. La synchro du compte réécrit le carnet puis prévient la page, et chaque réception affichait ce message, même pour un contenu identique. | Le message n'apparaît que si le contenu a vraiment changé. Il dit d'où vient le changement : « Carnet mis à jour depuis ton compte. » ou « Carnet actualisé depuis un autre onglet. ». Les messages d'erreur suivent la même règle : « supprimé depuis ton compte », « La version de ton compte est illisible ». |
| n°8 Suppression sans nom ni retour | Oui : « Supprimer ce carnet ? », boutons « Supprimer / Annuler ». Après la suppression, l'ancien message restait affiché. | Titre « Supprimer « Printemps à Kyoto » ? », bouton « Supprimer le carnet ». L'ancien message est effacé, et un avis « Carnet « … » supprimé. » propose de revenir en arrière : <br>• **sans compte**, « Annuler » remet le carnet tel quel et retire sa copie de récupération (« « … » est de retour. ») ; <br>• **avec un compte**, la suppression peut déjà être envoyée, et l'enregistrement du compte refuse de réécrire un carnet supprimé. Le bouton s'appelle donc « Restaurer une copie » : il recrée le carnet comme un nouveau carnet indépendant, comme le fait déjà l'import d'une copie de récupération. <br>En cas d'échec : « Restauration impossible. La copie de récupération reste disponible. » |
| n°9 Connexion Google vers une page d'erreur Chrome | Par le code. Le contrôle `navigator.onLine` existait déjà. Il manquait le cas d'un serveur injoignable alors que le navigateur se croit en ligne. | L'appli demande l'adresse de connexion sans quitter la page, vérifie en 6 s au plus que le service répond, et seulement ensuite ouvre la page de Google. Sinon, elle reste dans l'appli et affiche « Le service de connexion ne répond pas. Réessaie plus tard ; tes carnets restent sur cet appareil. ». Le lien local vers le compte précédent est remis en place. Le message hors ligne devient « Connexion impossible hors ligne. Tes changements locaux sont conservés. ». |
| n°14 Brouillon perdu au rechargement | Par le code. | Quand une fenêtre de saisie du planning est ouverte **et** qu'un champ a été modifié, le navigateur demande une confirmation avant de quitter ou de recharger la page. Une fenêtre ouverte sans rien taper ne déclenche rien. Le brouillon lui-même n'est pas enregistré : voir plus bas. |
| n°15 Fuseau resté en UTC pour un voyage au Japon | Oui. | Quand un seul pays est choisi et qu'il n'a qu'un fuseau, celui-ci est proposé : Japon → Asia/Tokyo, France → Europe/Paris, Italie → Europe/Rome. Pour un pays à plusieurs fuseaux (Chine, États-Unis, Portugal), rien n'est proposé et le champ reste à choisir. Un fuseau tapé à la main n'est plus remplacé. La liste vient des données du navigateur (`Intl.Locale`) : pas de table maintenue à la main. |
| n°17 Carnet importé sans pays | Oui : le carnet créé n'avait aucun pays, donc Mon monde ne le montrait pas. | L'étape « Vérifier » de l'import propose un bloc replié « Pays du voyage (facultatif) » avec le même sélecteur que le formulaire de voyage. Les pays choisis sont enregistrés dans le brouillon (contrôlés au chargement : 50 au plus, codes connus seulement) puis dans le carnet créé. Le pays n'est pas deviné à partir des noms de villes : ce serait souvent faux (Lisbonne au Portugal, mais « Paris » existe aussi au Texas). |
| n°18 « en attendant l'envoi » sans compte | Oui. | Deux textes. Sans compte : « Internet disponible. Sans compte, tes carnets restent sur cet appareil. » et « Internet indisponible. Sans compte, rien n'est envoyé : tes changements restent sur cet appareil. ». Avec un compte, les textes d'avant restent. |

Les 15 nouveaux textes sont traduits en anglais, en chinois et en espagnol (`src/locales/audit-corrections.ts`).

### Fichiers

- `src/hooks/useTravelState.ts` : réception comparée au contenu actuel, messages selon l'origine.
- `src/components/JourneysApp.tsx` : suppression nommée, annulation, fuseau proposé.
- `src/form-validation.ts` : `countryTimezone(code)`.
- `src/cloud/CloudProvider.tsx`, `src/components/AccountPanel.tsx` : connexion vérifiée avant de quitter l'appli.
- `src/App.tsx` : avertissement avant de quitter une fenêtre de saisie modifiée.
- `src/planning-import/types.ts`, `persistence.ts`, `draft.ts`, `src/components/PlanningImport.tsx` : pays à l'import.
- `src/components/OfflineStatus.tsx` : textes avec et sans compte.
- Tests :
  - nouveau `tests/e2e/ship-lot06.spec.ts` (8 cas, un par comportement) ;
  - `tests/e2e/beta.spec.ts` : nouveau libellé « Supprimer le carnet » ;
  - `tests/journeys.test.mjs` : fuseaux proposés et non proposés ;
  - `tests/planning-import.test.mjs` : pays gardés jusqu'au carnet, codes inconnus refusés.

  Les nouveaux tests ont été écrits avec le correctif. Je ne les ai pas lancés sur l'ancien code.

## Trouvé et corrigé pendant le lot

Le premier passage des tests ciblés a trouvé une régression du lot : le sélecteur de pays ajoutait environ 250 cases visibles à l'étape « Vérifier » de l'import, qu'un test existant veut courte (moins de 25 champs). Le sélecteur est maintenant dans un bloc replié, et il n'est affiché qu'à l'ouverture de ce bloc.

## Ce qui reste hors de ce lot

- **n°14** : le brouillon n'est pas enregistré. L'appli prévient avant de quitter la page, mais si l'onglet est fermé de force ou si le téléphone le décharge, le texte en cours est perdu. Pour le garder, il faudrait enregistrer chaque fenêtre de saisie, ce qui touche toutes les fenêtres du planning.
- **n°7** : vérifié avec des événements simulés, pas avec le vrai service de comptes. L'audit le notait aussi.
- **n°8 avec un compte** : « Restaurer une copie » recrée un carnet indépendant, avec un nouvel identifiant. Les partages éventuels de l'ancien carnet ne sont pas recréés.
- **n°9** : le contrôle demande au serveur s'il répond. Un serveur qui répond mais dont la page Google échoue ensuite reste hors de portée de l'appli.

## Statut des vérifications

| Vérification | Résultat |
|---|---|
| `tsc` app et tests, `eslint . --max-warnings 0` | ✅ |
| `node --test tests/*.test.mjs` | ✅ 351/351 (2 nouveaux) |
| Nouveau `ship-lot06.spec.ts` | ✅ 8/8, test de connexion compris : il a bien été exécuté, pas sauté |
| Tests e2e ciblés (17 specs : accueil, compte, import, formulaires, langues, sauvegarde, minutage, navigation, données extrêmes) | ✅ après correction. Premier passage : 109/110. Le seul échec venait de ce lot (voir plus haut) et il est corrigé. Les 4 specs liées à l'import, relancées sur le code final : 28/28. Les 13 autres avaient réussi au premier passage ; elles ne touchent pas au fichier modifié ensuite et n'ont pas été relancées. |
| Captures (`captures/`) à 390 px et sur bureau : fuseau proposé, suppression nommée, avis « Annuler », retour du carnet, connexion injoignable, pays à l'import, texte hors ligne sans compte | ✅ relues |
| `npm run verify:local` | ⏸ **pas lancé**. L'audit le demande pour ce lot, qui touche la persistance et la synchro. Je l'ai laissé de côté pour suivre ton choix d'une seule grande vérification à la fin des lots. À décider : le lancer maintenant ou à la fin. |
| Suite e2e complète | ⏸ pas lancée, comme convenu : une seule à la fin des lots |
| Vrai service de comptes, Safari/WebKit, appareil réel | ⏸ pas faits |

## Préservation

- Instantané d'avant le lot : `C:\Users\eliot\Documents\detours-lot-ship-06-recovery-20261205\` (statut, diff binaire réversible, copies de `src/`, `tests/` et des dossiers des lots 4 et 5).
- Les tests ont réécrit 12 captures d'anciens lots (compteur de voyage, import fiable lot 01). Elles sont archivées dans l'instantané (`gate-regenerated`), puis remises à leur état d'avant : HEAD pour les 10 qui n'étaient pas modifiées, octets de l'instantané pour les 2 qui l'étaient déjà. Vérification inverse de l'instantané, hors fichiers du lot : ✅.
- `lot-ship-06.patch` : code et tests de ce lot, par rapport à l'état après le lot 5. 16 fichiers, sans le rapport ni les captures. `git apply -R --check` : ✅. SHA256 `CA87C0C773B650DBB0EBF46FF76041D711AFE9840EC95F9F3715BAB14832137B`.

## Report sur la version avec la fresque

Parmi les fichiers de ce lot, la branche de la fresque ne modifie que `JourneysApp.tsx`. Elle y change les imports, les réglages d'animation du relief et l'en-tête de l'accueil. Ce lot touche ailleurs : déclarations d'état du formulaire, fenêtre de suppression, avis sous les messages. Les déclarations d'état des deux branches sont proches : il faudra relire cet endroit à la fusion. Aucun test de la fresque ne clique sur « Supprimer ».
