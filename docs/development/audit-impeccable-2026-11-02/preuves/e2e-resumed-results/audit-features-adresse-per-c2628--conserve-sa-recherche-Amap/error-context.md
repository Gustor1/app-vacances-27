# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: audit-features.spec.ts >> adresse personnelle ajoutée au programme conserve sa recherche Amap
- Location: tests\e2e\audit-features.spec.ts:139:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.getAttribute: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('article').filter({ has: getByRole('heading', { name: 'Restaurant audit', exact: true }) }).getByRole('link', { name: 'Ouvrir dans Amap', exact: true })

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e3]:
    - link "Aller au contenu" [ref=e4] [cursor=pointer]:
      - /url: "#main"
    - complementary [ref=e5]:
      - link "détours. LES BEAUX DÉTOURS" [ref=e6] [cursor=pointer]:
        - /url: "#"
        - generic [ref=e9]:
          - text: détours.
          - generic [ref=e10]: LES BEAUX DÉTOURS
      - button "Mes voyages" [ref=e11] [cursor=pointer]:
        - generic [ref=e12]: 中
        - generic [ref=e13]:
          - strong [ref=e14]: Chine 2027
          - generic [ref=e15]: Mes voyages
      - paragraph [ref=e18]: MON VOYAGE
      - navigation "Navigation principale" [ref=e19]:
        - button "Maintenant" [ref=e20] [cursor=pointer]
        - button "Mon planning" [active] [ref=e25] [cursor=pointer]
        - button "Vue d’ensemble" [ref=e30] [cursor=pointer]
        - button "La carte du voyage" [ref=e35] [cursor=pointer]
        - button "Mes envies & bonus ♡" [ref=e39] [cursor=pointer]:
          - generic [ref=e42]: Mes envies & bonus
          - generic [ref=e43]: ♡
        - button "Mes transports" [ref=e44] [cursor=pointer]
        - button "Mon carnet pratique" [ref=e53] [cursor=pointer]
        - button "Mes outils sur place" [ref=e57] [cursor=pointer]
      - generic [ref=e62]:
        - generic [ref=e63]:
          - generic [ref=e64]: LE FIL DU VOYAGE
          - generic [ref=e65]: 7 étapes
        - button "Shenzhen 3 j" [ref=e66] [cursor=pointer]:
          - generic [ref=e68]: Shenzhen
          - generic [ref=e69]: 3 j
        - button "Guangzhou 3 j" [ref=e70] [cursor=pointer]:
          - generic [ref=e72]: Guangzhou
          - generic [ref=e73]: 3 j
        - button "Yangshuo 3 j" [ref=e74] [cursor=pointer]:
          - generic [ref=e76]: Yangshuo
          - generic [ref=e77]: 3 j
        - button "Chongqing & Wulong 4 j" [ref=e78] [cursor=pointer]:
          - generic [ref=e80]: Chongqing & Wulong
          - generic [ref=e81]: 4 j
        - button "Chengdu 3 j" [ref=e82] [cursor=pointer]:
          - generic [ref=e84]: Chengdu
          - generic [ref=e85]: 3 j
        - button "Shanghai à venir" [ref=e86] [cursor=pointer]:
          - generic [ref=e88]: Shanghai
          - generic [ref=e89]: à venir
        - button "Suzhou 1 j Dernière étape" [ref=e90] [cursor=pointer]:
          - generic [ref=e92]: Suzhou
          - generic [ref=e93]: 1 j
          - generic [ref=e94]: Dernière étape
        - button "Ajouter une ville" [ref=e95] [cursor=pointer]
      - generic [ref=e97]:
        - generic [ref=e98]:
          - text: 慢慢来
          - paragraph [ref=e99]: Prendre le temps.Garder l’envie de découvrir.
        - generic [ref=e102]: Carnet sauvegardé sur cet appareil
    - generic [ref=e104]:
      - banner [ref=e105]:
        - generic [ref=e106]:
          - generic [ref=e107]: Mon carnet de voyage
          - strong [ref=e110]: Chine 2027
        - generic [ref=e111]:
          - generic [ref=e112]:
            - textbox "Rechercher dans le carnet" [ref=e116]:
              - /placeholder: Retrouver un lieu, une envie…
            - generic [ref=e117]: ⌕
          - button "Informations pratiques" [ref=e118] [cursor=pointer]
          - button "Préférences" [ref=e122] [cursor=pointer]
          - button "Connexion" [ref=e125] [cursor=pointer]
      - main [ref=e132]:
        - region "Partage et synchronisation" [ref=e133]:
          - generic [ref=e134]:
            - generic [ref=e135]: Mon voyage · Propriétaire
            - button "Partager" [ref=e143] [cursor=pointer]
          - generic [ref=e149]:
            - status [ref=e150]: Enregistré sur cet appareil
            - button "Voir la synchronisation" [ref=e154] [cursor=pointer]
          - paragraph [ref=e155]: Internet disponible. Cela ne confirme ni un envoi ni une sauvegarde externe.
        - button "Assistant du carnet" [ref=e157] [cursor=pointer]
        - button "Voir Maintenant" [ref=e158] [cursor=pointer]
        - generic [ref=e159]:
          - generic [ref=e160]:
            - generic [ref=e161]: LE VOYAGE COMMENCE ICI
            - heading "Un grand voyage, de beaux détours." [level=1] [ref=e163]
            - paragraph [ref=e164]: Tout ton itinéraire au même endroit. Il ne reste qu’à en profiter.
          - generic [ref=e165]:
            - button "Reprendre" [ref=e166] [cursor=pointer]
            - button "Exporter le carnet" [ref=e169] [cursor=pointer]
        - generic [ref=e173]:
          - generic [ref=e175]:
            - generic [ref=e176]: MON ÉCHAPPÉE EN ASIE
            - heading "Cap sur la Chine中国之旅" [level=2] [ref=e178]
            - paragraph [ref=e179]: Des villes qui ne dorment jamais aux paysages qui invitent à ralentir.
            - generic [ref=e180]:
              - generic [ref=e181]: 7 villes & étapes
              - generic [ref=e186]: 17 journées préparées
              - generic [ref=e190]: "2027"
          - generic [ref=e191]: UN VOYAGEÀ MON RYTHME
          - generic [ref=e197]: L’esprit des paysages de Guilin · illustration
        - generic [ref=e198]:
          - generic [ref=e199]:
            - heading "Les étapes du voyage" [level=2] [ref=e200]
            - generic [ref=e201]: Un itinéraire qui grandit avec tes envies
          - generic "Choisir une ville" [ref=e202]:
            - button "01 Shenzhen 3 jours · 2 nuits" [pressed] [ref=e203] [cursor=pointer]:
              - generic [ref=e204]: "01"
              - generic [ref=e205]:
                - strong [ref=e206]: Shenzhen
                - generic [ref=e207]: 3 jours · 2 nuits
            - button "02 Guangzhou 3 jours · 2 nuits" [ref=e209] [cursor=pointer]:
              - generic [ref=e210]: "02"
              - generic [ref=e211]:
                - strong [ref=e212]: Guangzhou
                - generic [ref=e213]: 3 jours · 2 nuits
            - button "03 Yangshuo 3 jours · 2 nuits" [ref=e214] [cursor=pointer]:
              - generic [ref=e215]: "03"
              - generic [ref=e216]:
                - strong [ref=e217]: Yangshuo
                - generic [ref=e218]: 3 jours · 2 nuits
            - button "04 Chongqing & Wulong 4 jours · 3 nuits" [ref=e219] [cursor=pointer]:
              - generic [ref=e220]: "04"
              - generic [ref=e221]:
                - strong [ref=e222]: Chongqing & Wulong
                - generic [ref=e223]: 4 jours · 3 nuits
            - button "05 Chengdu 3 jours · 2 nuits" [ref=e224] [cursor=pointer]:
              - generic [ref=e225]: "05"
              - generic [ref=e226]:
                - strong [ref=e227]: Chengdu
                - generic [ref=e228]: 3 jours · 2 nuits
            - button "06 Shanghai À compléter" [ref=e229] [cursor=pointer]:
              - generic [ref=e230]: "06"
              - generic [ref=e231]:
                - strong [ref=e232]: Shanghai
                - generic [ref=e233]: À compléter
            - button "07 Suzhou 1 jour · excursion" [ref=e234] [cursor=pointer]:
              - generic [ref=e235]: "07"
              - generic [ref=e236]:
                - strong [ref=e237]: Suzhou
                - generic [ref=e238]: 1 jour · excursion
            - button "Ajouter une ville" [ref=e239] [cursor=pointer]
        - generic [ref=e241]:
          - generic [ref=e242]:
            - generic [ref=e243]:
              - generic [ref=e244]: ÉTAPE 01
              - heading "Shenzhen 深圳 Modifier Shenzhen" [level=2] [ref=e246]:
                - text: Shenzhen
                - generic [ref=e247]: 深圳
                - button "Modifier Shenzhen" [ref=e248] [cursor=pointer]
              - paragraph [ref=e252]: Premiers pas entre gratte-ciel et bord de mer
            - generic [ref=e253]: 0 / 16 étapes vécues
          - generic [ref=e257]:
            - generic [ref=e258]:
              - generic "Choisir une journée" [ref=e259]:
                - button "Jour 1" [pressed] [ref=e260] [cursor=pointer]
                - button "Jour 2" [ref=e263] [cursor=pointer]
                - button "Jour 3" [ref=e266] [cursor=pointer]
                - button "Ajouter un jour" [ref=e269] [cursor=pointer]
              - generic [ref=e272]:
                - generic [ref=e273]:
                  - generic [ref=e274]:
                    - paragraph [ref=e275]:
                      - text: JOUR 01
                      - generic [ref=e276]: · 4 étapes
                    - heading "Arrivée" [level=3] [ref=e277]
                  - generic [ref=e278]:
                    - button "Modifier le titre de la journée" [ref=e279] [cursor=pointer]
                    - button "Supprimer cette journée" [ref=e283] [cursor=pointer]
                - group [ref=e287]:
                  - generic "Préparer cette journée Plan initial" [ref=e288] [cursor=pointer]:
                    - text: Préparer cette journée
                    - generic [ref=e289]: Plan initial
                - group [ref=e290]:
                  - generic "Souvenir personnel" [ref=e291] [cursor=pointer]
                - generic [ref=e292]:
                  - article [ref=e293]:
                    - 'button "Marquer comme visité : Arrivée à Shenzhen" [ref=e295] [cursor=pointer]': "1"
                    - generic [ref=e297]:
                      - generic [ref=e298]: Transport
                      - heading "Arrivée à Shenzhen" [level=4] [ref=e307]
                      - paragraph [ref=e308]: Rejoindre Shenzhen ; horaire et point d’arrivée à compléter.
                      - button "Compléter ce lieu" [ref=e310] [cursor=pointer]
                      - button "Adresse à compléter" [ref=e311] [cursor=pointer]
                      - generic [ref=e313]:
                        - button "Monter Arrivée à Shenzhen" [disabled] [ref=e314]
                        - button "Descendre Arrivée à Shenzhen" [ref=e317] [cursor=pointer]
                        - button "Modifier Arrivée à Shenzhen" [ref=e320] [cursor=pointer]
                        - button "Supprimer Arrivée à Shenzhen" [ref=e324] [cursor=pointer]
                  - article [ref=e328]:
                    - 'button "Marquer comme visité : Installation à Futian" [ref=e330] [cursor=pointer]': "2"
                    - generic [ref=e332]:
                      - generic [ref=e333]: Hébergement
                      - heading "Installation à Futian" [level=4] [ref=e338]
                      - paragraph [ref=e339]:
                        - text: 福田区
                        - button "Copier 福田区" [ref=e340] [cursor=pointer]
                      - paragraph [ref=e344]: Rejoindre l’hôtel dans le quartier de Futian. Établissement à préciser.
                      - button "Compléter ce lieu" [ref=e346] [cursor=pointer]
                      - generic [ref=e347]:
                        - group [ref=e348]:
                          - generic "Actions pour 福田区" [ref=e349] [cursor=pointer]: 福田区
                        - button "Copier l’adresse" [ref=e356] [cursor=pointer]
                        - status [ref=e360]
                      - generic [ref=e362]:
                        - button "Monter Installation à Futian" [ref=e363] [cursor=pointer]
                        - button "Descendre Installation à Futian" [ref=e366] [cursor=pointer]
                        - button "Modifier Installation à Futian" [ref=e369] [cursor=pointer]
                        - button "Supprimer Installation à Futian" [ref=e373] [cursor=pointer]
                  - article [ref=e377]:
                    - 'button "Marquer comme visité : Dîner dans le quartier" [ref=e379] [cursor=pointer]': "3"
                    - generic [ref=e381]:
                      - generic [ref=e382]:
                        - generic [ref=e383]: À table
                        - generic [ref=e387]: Soir
                      - heading "Dîner dans le quartier" [level=4] [ref=e388]
                      - paragraph [ref=e389]: Première soirée et dîner près de l’hôtel, à Futian.
                      - button "Compléter ce lieu" [ref=e391] [cursor=pointer]
                      - button "Adresse à compléter" [ref=e392] [cursor=pointer]
                      - generic [ref=e394]:
                        - button "Monter Dîner dans le quartier" [ref=e395] [cursor=pointer]
                        - button "Descendre Dîner dans le quartier" [ref=e398] [cursor=pointer]
                        - button "Modifier Dîner dans le quartier" [ref=e401] [cursor=pointer]
                        - button "Supprimer Dîner dans le quartier" [ref=e405] [cursor=pointer]
                  - article [ref=e409]:
                    - 'button "Marquer comme visité : Restaurant audit" [ref=e411] [cursor=pointer]': "4"
                    - generic [ref=e413]:
                      - generic [ref=e414]: À table
                      - heading "Restaurant audit" [level=4] [ref=e419]
                      - paragraph [ref=e420]:
                        - text: 测试餐厅
                        - button "Copier 测试餐厅" [ref=e421] [cursor=pointer]
                      - paragraph
                      - button "Compléter ce lieu" [ref=e426] [cursor=pointer]
                      - generic [ref=e427]:
                        - group [ref=e428]:
                          - generic "Actions pour 福田区 12号" [ref=e429] [cursor=pointer]: 福田区 12号
                        - button "Copier l’adresse" [ref=e436] [cursor=pointer]
                        - status [ref=e440]
                      - generic [ref=e442]:
                        - button "Monter Restaurant audit" [ref=e443] [cursor=pointer]
                        - button "Descendre Restaurant audit" [disabled] [ref=e446]
                        - button "Modifier Restaurant audit" [ref=e449] [cursor=pointer]
                        - button "Supprimer Restaurant audit" [ref=e453] [cursor=pointer]
                - button "Ajouter une étape à cette journée" [ref=e457] [cursor=pointer]
                - generic [ref=e459]:
                  - generic [ref=e460]: Pas d’horaires imposés. Profite à ton rythme.
                  - generic [ref=e461]:
                    - button "Jour précédent" [disabled] [ref=e462]
                    - button "Jour suivant" [ref=e465] [cursor=pointer]
            - complementary [ref=e468]:
              - generic [ref=e469]:
                - generic [ref=e470]:
                  - heading "Les repères du jour" [level=3] [ref=e471]
                  - button "Agrandir" [ref=e475] [cursor=pointer]
                - region "Carte des étapes à Shenzhen" [ref=e480]:
                  - generic [ref=e481]:
                    - generic [ref=e482]:
                      - generic:
                        - button "·" [ref=e483] [cursor=pointer]
                        - generic:
                          - tooltip "Shenzhen · centre indicatif"
                      - generic:
                        - generic:
                          - generic [ref=e485]:
                            - button "Zoomer sur la carte" [ref=e486] [cursor=pointer]: +
                            - button "Dézoomer sur la carte" [ref=e487] [cursor=pointer]: −
                          - generic [ref=e488]:
                            - link "Leaflet" [ref=e489] [cursor=pointer]:
                              - /url: https://leafletjs.com
                            - text: "| ©"
                            - link "OpenStreetMap" [ref=e494] [cursor=pointer]:
                              - /url: https://www.openstreetmap.org/copyright
                            - text: ","
                            - link "Natural Earth" [ref=e495] [cursor=pointer]:
                              - /url: https://www.naturalearthdata.com/
                            - text: · domaine public
                    - status: Vue de Shenzhen · Ces étapes n’ont pas encore de repère précis.
                  - generic [ref=e496]:
                    - generic [ref=e498]: Repères indicatifs · itinéraires par liens externes
                    - generic [ref=e499]: 0 / 4 étapes repérées · autres adresses dans le planning
                  - status [ref=e500]:
                    - paragraph [ref=e501]: Fond détaillé indisponible · repères indicatifs, sans rues.
                    - generic [ref=e502]:
                      - link "Arrivée à Shenzhen ↗" [ref=e503] [cursor=pointer]:
                        - /url: https://www.google.com/maps/search/?api=1&query=Arriv%C3%A9e+%C3%A0+Shenzhen+%E6%B7%B1%E5%9C%B3
                      - link "Installation à Futian ↗" [ref=e504] [cursor=pointer]:
                        - /url: https://www.google.com/maps/search/?api=1&query=%E7%A6%8F%E7%94%B0%E5%8C%BA+%E6%B7%B1%E5%9C%B3
                      - link "Dîner dans le quartier ↗" [ref=e505] [cursor=pointer]:
                        - /url: https://www.google.com/maps/search/?api=1&query=D%C3%AEner+dans+le+quartier+%E6%B7%B1%E5%9C%B3
                      - link "Restaurant audit ↗" [ref=e506] [cursor=pointer]:
                        - /url: https://www.google.com/maps/search/?api=1&query=%E6%B5%8B%E8%AF%95%E9%A4%90%E5%8E%85+%E7%A6%8F%E7%94%B0%E5%8C%BA+12%E5%8F%B7+%E6%B7%B1%E5%9C%B3
                      - link "Carte de Shenzhen ↗" [ref=e507] [cursor=pointer]:
                        - /url: https://www.google.com/maps/search/?api=1&query=%E6%B7%B1%E5%9C%B3
              - generic [ref=e508]:
                - heading "Le petit pense-bête" [level=3] [ref=e513]
                - paragraph [ref=e514]: "Séjour prévu : 3 jours et 2 nuits. Dates et hôtel à compléter."
                - paragraph [ref=e515]: "À réserver : entrée du musée et train pour Guangzhou. Aucune réservation confirmée dans le document."
                - paragraph [ref=e516]: "Le musée d’histoire naturelle est indiqué à Pingshan dans le planning : vérifier le nom exact, l’adresse, l’ouverture et la billetterie avant de fixer le trajet."
                - paragraph [ref=e517]: Si Huaqiangbei prend plus de temps que prévu, supprimer Qianhai Stone Park.
                - generic [ref=e518]: Ma note pour Shenzhen
                - textbox "Ma note pour Shenzhen" [ref=e519]:
                  - /placeholder: Une idée, une adresse, un rappel…
                - generic [ref=e520]: Note personnelle · sauvegarde locale
              - generic [ref=e523]:
                - heading "Et s’il reste un peu de temps ?" [level=3] [ref=e527]
                - paragraph [ref=e528]: 26 idées de restaurants, balades et jolis détours t’attendent à Shenzhen.
                - button "Explorer les bonus" [ref=e529] [cursor=pointer]
        - generic [ref=e532]:
          - generic [ref=e533]: Le monde, au gré des envies.
          - generic [ref=e535]: Ton voyage évolue. Ton carnet aussi.
  - button "Ouvrir les raccourcis de la mascotte" [ref=e538]
```

# Test source

```ts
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
  84  |   const href = await card.getByRole('link', { name: /Amap/ }).getAttribute('href');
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
> 150 |   const href = await card.getByRole('link', { name: 'Ouvrir dans Amap', exact: true }).getAttribute('href');
      |                                                                                        ^ Error: locator.getAttribute: Test timeout of 30000ms exceeded.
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