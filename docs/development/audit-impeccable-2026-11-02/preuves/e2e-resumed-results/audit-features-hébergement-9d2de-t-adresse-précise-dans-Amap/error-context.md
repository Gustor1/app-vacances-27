# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: audit-features.spec.ts >> hébergement conserve nom chinois et adresse précise dans Amap
- Location: tests\e2e\audit-features.spec.ts:75:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.getAttribute: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('article').filter({ has: getByRole('heading', { name: 'Shenzhen 深圳', exact: true }) }).getByRole('link', { name: /Amap/ })

```

# Page snapshot

```yaml
- generic [ref=f1e1]:
  - generic [ref=f1e3]:
    - link "Aller au contenu" [ref=f1e4] [cursor=pointer]:
      - /url: "#main"
    - complementary [ref=f1e5]:
      - link "détours. LES BEAUX DÉTOURS" [ref=f1e6] [cursor=pointer]:
        - /url: "#"
        - generic [ref=f1e9]:
          - text: détours.
          - generic [ref=f1e10]: LES BEAUX DÉTOURS
      - button "Mes voyages" [ref=f1e11] [cursor=pointer]:
        - generic [ref=f1e12]: 中
        - generic [ref=f1e13]:
          - strong [ref=f1e14]: Chine 2027
          - generic [ref=f1e15]: Mes voyages
      - paragraph [ref=f1e18]: MON VOYAGE
      - navigation "Navigation principale" [ref=f1e19]:
        - button "Maintenant" [ref=f1e20] [cursor=pointer]
        - button "Mon planning" [ref=f1e25] [cursor=pointer]
        - button "Vue d’ensemble" [ref=f1e29] [cursor=pointer]
        - button "La carte du voyage" [ref=f1e34] [cursor=pointer]
        - button "Mes envies & bonus ♡" [ref=f1e38] [cursor=pointer]:
          - generic [ref=f1e41]: Mes envies & bonus
          - generic [ref=f1e42]: ♡
        - button "Mes transports" [ref=f1e43] [cursor=pointer]
        - button "Mon carnet pratique" [ref=f1e52] [cursor=pointer]
        - button "Mes outils sur place" [active] [ref=f1e56] [cursor=pointer]
      - generic [ref=f1e62]:
        - generic [ref=f1e63]:
          - generic [ref=f1e64]: LE FIL DU VOYAGE
          - generic [ref=f1e65]: 7 étapes
        - button "Shenzhen 3 j" [ref=f1e66] [cursor=pointer]:
          - generic [ref=f1e68]: Shenzhen
          - generic [ref=f1e69]: 3 j
        - button "Guangzhou 3 j" [ref=f1e70] [cursor=pointer]:
          - generic [ref=f1e72]: Guangzhou
          - generic [ref=f1e73]: 3 j
        - button "Yangshuo 3 j" [ref=f1e74] [cursor=pointer]:
          - generic [ref=f1e76]: Yangshuo
          - generic [ref=f1e77]: 3 j
        - button "Chongqing & Wulong 4 j" [ref=f1e78] [cursor=pointer]:
          - generic [ref=f1e80]: Chongqing & Wulong
          - generic [ref=f1e81]: 4 j
        - button "Chengdu 3 j" [ref=f1e82] [cursor=pointer]:
          - generic [ref=f1e84]: Chengdu
          - generic [ref=f1e85]: 3 j
        - button "Shanghai à venir" [ref=f1e86] [cursor=pointer]:
          - generic [ref=f1e88]: Shanghai
          - generic [ref=f1e89]: à venir
        - button "Suzhou 1 j Dernière étape" [ref=f1e90] [cursor=pointer]:
          - generic [ref=f1e92]: Suzhou
          - generic [ref=f1e93]: 1 j
          - generic [ref=f1e94]: Dernière étape
        - button "Ajouter une ville" [ref=f1e95] [cursor=pointer]
      - generic [ref=f1e97]:
        - generic [ref=f1e98]:
          - text: 慢慢来
          - paragraph [ref=f1e99]: Prendre le temps.Garder l’envie de découvrir.
        - generic [ref=f1e102]: Carnet sauvegardé sur cet appareil
    - generic [ref=f1e104]:
      - banner [ref=f1e105]:
        - generic [ref=f1e106]:
          - generic [ref=f1e107]: Mon carnet de voyage
          - strong [ref=f1e110]: Chine 2027
        - generic [ref=f1e111]:
          - generic [ref=f1e112]:
            - textbox "Rechercher dans le carnet" [ref=f1e116]:
              - /placeholder: Retrouver un lieu, une envie…
            - generic [ref=f1e117]: ⌕
          - button "Informations pratiques" [ref=f1e118] [cursor=pointer]
          - button "Préférences" [ref=f1e122] [cursor=pointer]
          - button "Connexion" [ref=f1e125] [cursor=pointer]
      - main [ref=f1e132]:
        - region "Partage et synchronisation" [ref=f1e133]:
          - generic [ref=f1e134]:
            - generic [ref=f1e135]: Mon voyage · Propriétaire
            - button "Partager" [ref=f1e143] [cursor=pointer]
          - generic [ref=f1e149]:
            - status [ref=f1e150]: Enregistré sur cet appareil
            - button "Voir la synchronisation" [ref=f1e154] [cursor=pointer]
          - paragraph [ref=f1e155]: Internet disponible. Cela ne confirme ni un envoi ni une sauvegarde externe.
        - button "Assistant du carnet" [ref=f1e157] [cursor=pointer]
        - button "Voir Maintenant" [ref=f1e158] [cursor=pointer]
        - generic [ref=f1e159]:
          - generic [ref=f1e160]:
            - generic [ref=f1e161]: LE VOYAGE COMMENCE ICI
            - heading "Les petits outils des grands voyages." [level=1] [ref=f1e163]
            - paragraph [ref=f1e164]: Hébergements, budget, valise et quelques mots pour se comprendre.
          - generic [ref=f1e165]:
            - button "Reprendre" [ref=f1e166] [cursor=pointer]
            - button "Exporter le carnet" [ref=f1e169] [cursor=pointer]
        - generic [ref=f1e173]:
          - generic [ref=f1e175]:
            - generic [ref=f1e176]: Votre compagnon de voyage
            - heading "Pratique" [level=2] [ref=f1e177]
            - paragraph [ref=f1e178]: Adresses, dépenses et essentiels à garder sous la main.
          - tablist "Outils pratiques" [ref=f1e179]:
            - tab "Hébergements" [selected] [ref=f1e180] [cursor=pointer]
            - tab "Budget" [ref=f1e181] [cursor=pointer]
            - tab "Dans ma valise" [ref=f1e182] [cursor=pointer]
            - tab "Phrases utiles" [ref=f1e183] [cursor=pointer]
          - tabpanel "Hébergements" [ref=f1e184]:
            - generic [ref=f1e185]:
              - article [ref=f1e186]:
                - heading "Shenzhen 深圳" [level=3] [ref=f1e187]
                - heading "Mon hôtel" [level=4] [ref=f1e188]
                - paragraph [ref=f1e189]: 深圳酒店
                - paragraph [ref=f1e190]: 福田区 101号
                - generic [ref=f1e191]:
                  - link "Google Maps — nouvel onglet" [ref=f1e192] [cursor=pointer]:
                    - /url: https://www.google.com/maps/search/?api=1&query=%E6%B7%B1%E5%9C%B3%E9%85%92%E5%BA%97+%E7%A6%8F%E7%94%B0%E5%8C%BA+101%E5%8F%B7+%E6%B7%B1%E5%9C%B3
                    - text: Google Maps
                    - generic [ref=f1e196]: — nouvel onglet
                  - button "Copier l’adresse" [ref=f1e197] [cursor=pointer]
                - button "Modifier" [ref=f1e201] [cursor=pointer]
              - article [ref=f1e202]:
                - heading "Guangzhou 广州" [level=3] [ref=f1e203]
                - paragraph [ref=f1e204]: Votre adresse pour cette étape reste à compléter.
                - button "Ajouter un hébergement" [ref=f1e205] [cursor=pointer]
              - article [ref=f1e206]:
                - heading "Yangshuo 阳朔" [level=3] [ref=f1e207]
                - paragraph [ref=f1e208]: Votre adresse pour cette étape reste à compléter.
                - button "Ajouter un hébergement" [ref=f1e209] [cursor=pointer]
              - article [ref=f1e210]:
                - heading "Chongqing & Wulong 重庆 · 武隆" [level=3] [ref=f1e211]
                - paragraph [ref=f1e212]: Votre adresse pour cette étape reste à compléter.
                - button "Ajouter un hébergement" [ref=f1e213] [cursor=pointer]
              - article [ref=f1e214]:
                - heading "Chengdu 成都" [level=3] [ref=f1e215]
                - paragraph [ref=f1e216]: Votre adresse pour cette étape reste à compléter.
                - button "Ajouter un hébergement" [ref=f1e217] [cursor=pointer]
              - article [ref=f1e218]:
                - heading "Shanghai 上海" [level=3] [ref=f1e219]
                - paragraph [ref=f1e220]: Votre adresse pour cette étape reste à compléter.
                - button "Ajouter un hébergement" [ref=f1e221] [cursor=pointer]
              - article [ref=f1e222]:
                - heading "Suzhou 苏州" [level=3] [ref=f1e223]
                - paragraph [ref=f1e224]: Votre adresse pour cette étape reste à compléter.
                - button "Ajouter un hébergement" [ref=f1e225] [cursor=pointer]
        - generic [ref=f1e226]:
          - generic [ref=f1e227]: Le monde, au gré des envies.
          - generic [ref=f1e229]: Ton voyage évolue. Ton carnet aussi.
  - button "Ouvrir les raccourcis de la mascotte" [ref=f1e232]
```

# Test source

```ts
  1   | import { test, expect, type Page } from './fixtures';
  2   | import { readFile } from 'node:fs/promises';
  3   | 
  4   | async function nav(page: Page, name: string) {
  5   |   const menu = page.getByRole('button', { name: 'Ouvrir le menu', exact: true });
  6   |   if (await menu.isVisible()) await menu.click();
  7   |   await page.getByRole('navigation', { name: 'Navigation principale' }).getByRole('button', { name, exact: name !== 'Mes envies & bonus' }).click();
  8   | }
  9   | async function downloadedText(page: Page, action: () => Promise<unknown>) {
  10  |   const waiting = page.waitForEvent('download');
  11  |   await action();
  12  |   return readFile((await (await waiting).path())!, 'utf8');
  13  | }
  14  | test.beforeEach(async ({ page }) => { await page.goto('/'); });
  15  | 
  16  | test('deux onglets conservent des notes distinctes et une visite après rechargement', async ({ page, context }) => {
  17  |   const second = await context.newPage(); await second.goto('/');
  18  |   await page.getByLabel('Ma note pour Shenzhen', { exact: true }).fill('Note dans le premier onglet');
  19  |   await second.locator('main').getByRole('button', { name: /Guangzhou/ }).click();
  20  |   await second.getByLabel('Ma note pour Guangzhou', { exact: true }).fill('Note dans le second onglet');
  21  |   await page.getByRole('button', { name: 'Marquer comme visité : Arrivée à Shenzhen', exact: true }).click();
  22  |   await page.reload();
  23  |   await expect(page.getByLabel('Ma note pour Shenzhen', { exact: true })).toHaveValue('Note dans le premier onglet');
  24  |   await expect(page.getByRole('button', { name: 'Marquer à faire : Arrivée à Shenzhen', exact: true })).toHaveAttribute('aria-pressed', 'true');
  25  |   await page.locator('.city-tabs').getByRole('button', { name: /Guangzhou/ }).click();
  26  |   await expect(page.getByLabel('Ma note pour Guangzhou', { exact: true })).toHaveValue('Note dans le second onglet');
  27  |   await second.close();
  28  | });
  29  | 
  30  | test('sauvegarde corrompue télécharge exactement les octets originaux', async ({ page }) => {
  31  |   const raw = '{bad-json\n  "notes": "à récupérer 中文"';
  32  |   await page.evaluate(value => localStorage.setItem('a-l-est-trip-v2:china-legacy', value), raw);
  33  |   await page.reload();
  34  |   await expect(page.getByRole('alert')).toContainText('La source est conservée');
  35  |   expect(await downloadedText(page, () => page.getByRole('button', { name: 'Télécharger le fichier original', exact: true }).click())).toBe(raw);
  36  |   expect(await page.evaluate(() => localStorage.getItem('a-l-est-trip-v2:china-legacy'))).toBe(raw);
  37  | });
  38  | 
  39  | test('nouvelle ville sans coordonnées n’invente aucun repère', async ({ page }) => {
  40  |   await page.locator('main').getByRole('button', { name: 'Ajouter une ville', exact: true }).click();
  41  |   const dialog = page.getByRole('dialog');
  42  |   await dialog.getByLabel('Ville, région ou lieu de séjour', { exact: true }).fill('Hangzhou');
  43  |   await dialog.getByRole('button', { name: 'Enregistrer la ville', exact: true }).click();
  44  |   await expect(page.locator('.leaflet-marker-icon')).toHaveCount(0);
  45  |   await nav(page, 'La carte du voyage');
  46  |   await page.getByRole('button', { name: 'Tout le voyage', exact: true }).click();
  47  |   await expect(page.locator('.leaflet-marker-icon[title*="Hangzhou"]')).toHaveCount(0);
  48  |   await page.reload();
  49  |   await page.getByRole('button', { name: 'Hangzhou', exact: true }).click();
  50  |   await expect(page.locator('.leaflet-marker-icon')).toHaveCount(0);
  51  | });
  52  | 
  53  | test('budget garde les devises séparées puis convertit au taux manuel', async ({ page }) => {
  54  |   await page.route('https://api.frankfurter.dev/v2/rates?**', route => route.fulfill({status:503,json:{message:'fixture-unavailable'}}));
  55  |   await nav(page, 'Mes outils sur place'); await page.getByRole('tab', { name: 'Budget', exact: true }).click();
  56  |   for (const [label, amount, currency] of [['Taxi', '70', 'CNY'], ['Billet', '10', 'EUR']]) {
  57  |     await page.getByLabel('Libellé', { exact: true }).fill(label);
  58  |     await page.getByLabel('Montant', { exact: true }).fill(amount);
  59  |     await page.getByRole('combobox', { name: 'Devise', exact: true }).fill(currency);
  60  |     await page.getByRole('button', { name: 'Ajouter la dépense', exact: true }).click();
  61  |   }
  62  |   const summary = page.locator('.practical-card').filter({ has: page.getByRole('heading', { name: 'Mes dépenses', exact: true }) });
  63  |   await expect(summary).toContainText('Taux manquants');
  64  |   await expect(summary).not.toContainText('Total en CNY');
  65  |   await page.getByLabel('1 unité de cette devise = combien de CNY ?', { exact: true }).fill('7,5');
  66  |   await page.getByRole('button', { name: 'Enregistrer les réglages', exact: true }).click();
  67  |   await expect(summary).toContainText(/Total en CNY :\s*145,00/);
  68  |   await page.reload(); await nav(page, 'Mes outils sur place'); await page.getByRole('tab', { name: 'Budget', exact: true }).click();
  69  |   await expect(summary).toContainText(/Total en CNY :\s*145,00/);
  70  |   await page.getByLabel('1 unité de cette devise = combien de CNY ?', { exact: true }).fill('');
  71  |   await page.getByRole('button', { name: 'Enregistrer les réglages', exact: true }).click();
  72  |   await expect(summary).toContainText(/Total en CNY :\s*145,00/);
  73  | });
  74  | 
  75  | test('hébergement conserve nom chinois et adresse précise dans Amap', async ({ page }) => {
  76  |   await nav(page, 'Mes outils sur place');
  77  |   const card = page.locator('article').filter({ has: page.getByRole('heading', { name: 'Shenzhen 深圳', exact: true }) });
  78  |   await card.getByRole('button', { name: 'Ajouter un hébergement', exact: true }).click();
  79  |   await card.getByLabel('Nom de l’hébergement', { exact: true }).fill('Mon hôtel');
  80  |   await card.getByLabel('Nom local (facultatif)', { exact: true }).fill('深圳酒店');
  81  |   await card.getByLabel('Adresse', { exact: true }).fill('福田区 101号');
  82  |   await card.getByRole('button', { name: 'Enregistrer', exact: true }).click();
  83  |   await page.reload(); await nav(page, 'Mes outils sur place');
> 84  |   const href = await card.getByRole('link', { name: /Amap/ }).getAttribute('href');
      |                                                               ^ Error: locator.getAttribute: Test timeout of 30000ms exceeded.
  85  |   const keyword = new URL(href!).searchParams.get('keyword');
  86  |   expect(keyword).toContain('深圳酒店'); expect(keyword).toContain('福田区 101号');
  87  | });
  88  | 
  89  | test('trajet garde référence billet et heures chinoises après rechargement', async ({ page }) => {
  90  |   await nav(page, 'Mes transports'); await page.getByRole('button', { name: 'Ajouter un trajet', exact: true }).click();
  91  |   await page.getByLabel('Nom du trajet (facultatif)', { exact: true }).fill('Train audit');
  92  |   await page.getByLabel('Départ · heure locale (facultatif)', { exact: true }).fill('2027-05-02T09:15');
  93  |   await page.getByLabel('Arrivée · heure locale (facultatif)', { exact: true }).fill('2027-05-02T10:30');
  94  |   await page.getByLabel('Référence du billet (facultative)', { exact: true }).fill('E123456789');
  95  |   await page.getByRole('checkbox', { name: 'Billet réservé', exact: true }).check();
  96  |   await page.getByRole('button', { name: 'Enregistrer le trajet', exact: true }).click();
  97  |   await page.reload(); await nav(page, 'Mes transports');
  98  |   const card = page.locator('article').filter({ has: page.getByRole('heading', { name: 'Train audit', exact: true }) });
  99  |   await expect(card).toContainText('02/05/2027 09:15'); await expect(card).toContainText('02/05/2027 10:30');
  100 |   await expect(card).toContainText('E123456789'); await expect(card.getByText('Réservé', { exact: true })).toBeVisible();
  101 | });
  102 | 
  103 | test('valise coche un essentiel et garde une liste vide après suppression', async ({ page }) => {
  104 |   await nav(page, 'Mes outils sur place'); await page.getByRole('tab', { name: 'Dans ma valise', exact: true }).click();
  105 |   await page.getByLabel('Ajouter un essentiel', { exact: true }).fill('Lunettes audit');
  106 |   await page.getByRole('button', { name: 'Ajouter', exact: true }).click();
  107 |   await page.getByRole('checkbox', { name: 'Lunettes audit', exact: true }).check();
  108 |   await page.reload(); await nav(page, 'Mes outils sur place'); await page.getByRole('tab', { name: 'Dans ma valise', exact: true }).click();
  109 |   await expect(page.getByRole('checkbox', { name: 'Lunettes audit', exact: true })).toBeChecked();
  110 |   await page.getByRole('button', { name: 'Retirer Lunettes audit', exact: true }).click();
  111 |   await page.getByRole('button', { name: 'Retirer', exact: true }).click();
  112 |   await page.reload(); await nav(page, 'Mes outils sur place'); await page.getByRole('tab', { name: 'Dans ma valise', exact: true }).click();
  113 |   await expect(page.getByRole('checkbox')).toHaveCount(0);
  114 |   await expect(page.getByRole('button', { name: 'Commencer avec les essentiels suggérés', exact: true })).toHaveCount(0);
  115 | });
  116 | 
  117 | test('phrases chinoises s’agrandissent et se copient', async ({ page, context }) => {
  118 |   await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  119 |   await nav(page, 'Mes outils sur place'); await page.getByRole('tab', { name: 'Phrases utiles', exact: true }).click();
  120 |   const phrase = page.locator('article').filter({ has: page.getByRole('heading', { name: 'Peu de piment, s’il vous plaît.', exact: true }) });
  121 |   await phrase.getByRole('button', { name: 'Afficher en grand', exact: true }).click();
  122 |   await expect(phrase).toHaveClass(/is-large/); await expect(phrase.getByRole('button', { name: 'Réduire', exact: true })).toHaveAttribute('aria-expanded', 'true');
  123 |   await phrase.getByRole('button', { name: 'Copier', exact: true }).click();
  124 |   expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('请少放辣椒。');
  125 | });
  126 | 
  127 | test('vue d’ensemble exporte seulement les journées explicitement datées', async ({ page }) => {
  128 |   await nav(page, 'Mon carnet pratique'); await page.getByLabel(/Date de départ/).fill('2027-05-01');
  129 |   await nav(page, 'Vue d’ensemble');
  130 |   await expect(page.getByRole('button', { name: 'Exporter le calendrier (0)', exact: true })).toBeDisabled();
  131 |   await page.getByLabel('Date de Arrivée', { exact: true }).fill('2027-05-02');
  132 |   const ics = await downloadedText(page, () => page.getByRole('button', { name: 'Exporter le calendrier (1)', exact: true }).click());
  133 |   expect(ics.match(/BEGIN:VEVENT/g)).toHaveLength(1); expect(ics).toContain('DTSTART;VALUE=DATE:20270502'); expect(ics).toContain('DTEND;VALUE=DATE:20270503');
  134 |   expect(ics).not.toContain('Musée et panorama');
  135 |   await page.reload(); await nav(page, 'Vue d’ensemble');
  136 |   await expect(page.getByLabel('Date de Arrivée', { exact: true })).toHaveValue('2027-05-02');
  137 | });
  138 | 
  139 | test('adresse personnelle ajoutée au programme conserve sa recherche Amap', async ({ page }) => {
  140 |   await nav(page, 'Mes envies & bonus'); await page.getByRole('button', { name: 'Ajouter une adresse', exact: true }).click();
  141 |   let dialog = page.getByRole('dialog');
  142 |   await dialog.getByLabel('Nom de l’adresse', { exact: true }).fill('Restaurant audit');
  143 |   await dialog.getByLabel('Nom local (facultatif)', { exact: true }).fill('测试餐厅');
  144 |   await dialog.getByLabel('Adresse précise', { exact: true }).fill('福田区 12号');
  145 |   await dialog.getByRole('button', { name: 'Enregistrer l’adresse', exact: true }).click();
  146 |   await page.getByRole('button', { name: 'Restaurant audit', exact: true }).click(); dialog = page.getByRole('dialog');
  147 |   await dialog.getByRole('button', { name: 'Ajouter', exact: true }).click(); await nav(page, 'Mon planning');
  148 |   const card = page.locator('article').filter({ has: page.getByRole('heading', { name: 'Restaurant audit', exact: true }) });
  149 |   await expect(card).toContainText('福田区 12号');
  150 |   const href = await card.getByRole('link', { name: 'Ouvrir dans Amap', exact: true }).getAttribute('href');
  151 |   expect(new URL(href!).searchParams.get('keyword')).toContain('福田区 12号');
  152 | });
  153 | 
  154 | test('mobile Escape ferme le menu et les favoris ne volent pas le focus du dialogue', async ({ page }) => {
  155 |   await page.setViewportSize({ width: 390, height: 844 });
  156 |   const menu = page.getByRole('button', { name: 'Ouvrir le menu', exact: true });
  157 |   await menu.click(); await page.keyboard.press('Escape');
  158 |   await expect(menu).toHaveAttribute('aria-expanded', 'false');
  159 |   await expect(menu).toBeFocused();
  160 |   await expect(page.getByRole('button', { name: 'Ajouter un jour', exact: true })).toBeVisible();
  161 |   await nav(page, 'Mes envies & bonus');
  162 |   await page.locator('.bonus-card-title').first().click();
  163 |   const dialog = page.getByRole('dialog');
  164 |   await dialog.getByRole('button', { name: 'Garder cette envie', exact: true }).click();
  165 |   await expect(dialog.getByRole('button', { name: 'Dans mes favoris', exact: true })).toBeFocused();
  166 |   await page.keyboard.press('Escape'); await expect(dialog).toHaveCount(0);
  167 | });
  168 | 
  169 | 
  170 | test('une nouvelle activité peut être ajoutée directement dans une autre journée', async ({ page }) => {
  171 |   await page.getByRole('button', { name: 'Ajouter une étape à cette journée', exact: true }).click();
  172 |   const dialog = page.getByRole('dialog');
  173 |   await dialog.getByLabel('Lieu ou activité', { exact: true }).fill('Activité du deuxième jour');
  174 |   await dialog.getByRole('combobox', { name: /Journée de cette étape/ }).selectOption({ index: 1 });
  175 |   await dialog.getByRole('button', { name: 'Enregistrer l’étape', exact: true }).click();
  176 |   await expect(page.getByRole('heading', { name: 'Activité du deuxième jour', exact: true })).toBeVisible();
  177 |   await page.getByRole('button', { name: 'Jour 1', exact: true }).click();
  178 |   await expect(page.getByRole('heading', { name: 'Activité du deuxième jour', exact: true })).toHaveCount(0);
  179 |   await page.getByRole('button', { name: 'Jour 2', exact: true }).click();
  180 |   await expect(page.getByRole('heading', { name: 'Activité du deuxième jour', exact: true })).toBeVisible();
  181 | });
  182 | 
```