# Lot ship 03 — Mascotte, focus et contrastes

Date : 2026-12-05. Branche : `claude/live-activity-video` (HEAD `708cf72`), par-dessus les lots 1 et 2 non commités. Source : [audit-ship-2026-12-05.md](../../audit-ship-2026-12-05.md), lot 3 (🟠 n°5, 19, 20).

**Aucun commit, push, déploiement ni changement distant.**

## Ce qui a changé

| Constat | Reproduit avant | Maintenant |
|---|---|---|
| n°5 La mascotte couvre des contrôles et du texte | Oui, sur ordinateur : à 1440 px elle couvrait « Agrandir » et la carte ; à 1280 px, du texte et le haut du filtre « Statut ». Sur mobile, sa place dans l'en-tête collant était déjà sûre : ce qui défile dessous est caché par l'en-tête. | Tant qu'on ne la déplace pas, la mascotte reste dans un coin réservé de l'en-tête collant, à toutes les largeurs (64 px). L'en-tête lui garde 88 px à droite sur les écrans larges ; sur mobile, la place existante est conservée. Mesure : rien de visible sous elle à 1440, 1280, 1024, 900, 768, 761, 760, 390 et 320 px, sur l'accueil et sur un carnet, en haut, au milieu et en bas de page. Déplacée à la main, elle reste là où on la pose, comme avant. |
| n°19 Focus invisible | Oui, mais pas pour la raison indiquée par l'audit : `outline: none` était déjà annulé par la règle globale de focus. La vraie cause : `sprites.js` découpe le bouton à la forme du personnage (`clip-path`, pour que les coins vides restent cliquables), et ce découpage effaçait tout contour. | L'anneau de focus du projet (`var(--focus)`, 3 px) est dessiné sur le conteneur, qui n'est pas découpé. En contraste forcé, il utilise `Highlight`. Vérifié sur capture, en clair et en sombre. |
| n°20 Textes trop pâles en sombre | Oui : « · 3 étapes » à 3,03:1. La date de journée vient d'une teinte codée en dur sans version sombre. Trouvé en plus : les noms chinois de la vue d'ensemble étaient à 3,65:1 en sombre et 3,74:1 en clair. | Ces trois éléments utilisent le jeton `--muted`, garanti à 4,5:1 au moins sur tous les fonds de toutes les palettes (déjà vérifié par `tests/palettes.test.mjs`). Un balayage de tout le texte de la page de planning, de la vue d'ensemble et de l'accueil trouve 0 texte sous le seuil, en clair comme en sombre. |

### Fichiers

- `src/components/FloatingMascot.tsx` : mascotte ancrée dans l'en-tête à toutes les largeurs, alignée sur le bord droit de l'en-tête.
- `src/components/FloatingMascot.css` : place réservée dans l'en-tête sur les écrans larges ; anneau de focus sur le conteneur.
- `src/theme.css` : `.day-date`, `.day-heading .eyebrow span` et `.overview-city h2 small` passent au jeton `--muted`.
- Nouveau `tests/e2e/mascot-placement-contrast.spec.ts` (7 cas) :
  - rien de visible sous la mascotte à 1440, 1280, 390 et 320 px, sur 3 écrans et 3 positions de défilement ;
  - anneau de focus présent sur le conteneur non découpé, et des pixels qui changent réellement autour de la mascotte ;
  - contraste d'au moins 4,5:1 pour la date, le compteur et les noms chinois, en clair et en sombre.

  Avant le correctif, ces tests échouaient : 5 sur 7. Les deux restants (390 et 320 px) passaient déjà, ce qui confirme que le mobile était sûr.

## Statut des vérifications

| Vérification | Résultat |
|---|---|
| `tsc` app et tests, `eslint . --max-warnings 0` | ✅ |
| `node --test tests/*.test.mjs` | ✅ 345/345 |
| Nouveau `mascot-placement-contrast.spec.ts` | ✅ 7/7 |
| Suite e2e complète (277 tests, sur le code final) | ✅ 266 / ❌ 11. Les 11 échecs existent tous déjà sans ce lot : 10 sur HEAD (`iphone-glass` ×1, `travel-delight` ×8, `travel-delight-visibility` ×1), plus `assistant.spec.ts:78`, déjà instable sur HEAD (2 échecs sur 6). `floating-mascot.spec.ts` et `mascot.spec.ts` passent. |
| Captures (`captures/`) : 1440, 1280, 768, 390, 320 px ; focus en clair et en sombre | ✅ |
| `npm run verify:local`, Safari/WebKit, appareil réel | ⏸ pas lancés |

## Préservation

- Instantané d'avant le lot : `C:\Users\eliot\Documents\detours-lot-ship-03-recovery-20261205\` (statut, diff binaire réversible, copie de `src/` et `tests/`, empreintes).
- La suite complète a réécrit 92 fichiers de preuves d'anciens lots. Ils sont archivés dans l'instantané (`gate-regenerated`) puis restaurés : retour à HEAD pour 76 d'entre eux. Les 16 qui étaient déjà modifiés avant le lot retrouvent leurs octets d'origine (`git apply -R --check` : ✅).
- `lot-ship-03.patch` contient uniquement ce lot, par rapport à l'état après le lot 2. `git apply -R --check` : ✅. SHA256 `A56123F4A386481A23FA5205A841CE91F80018C0E146E7EE3981AA33FD95C051`.

## Report sur la version avec la fresque

La branche de la fresque ne touche aucun des fichiers de ce lot.
