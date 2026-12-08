# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: liquid-glass.spec.ts >> mobile glass dock stays compact, centred and touchable at 320px
- Location: tests\e2e\liquid-glass.spec.ts:4:3

# Error details

```
Error: expect(received).toMatch(expected)

Expected pattern: /, 0\.96\)$/
Received string:  "rgba(247, 242, 233, 0.98)"

Call Log:
- Timeout 5000ms exceeded while waiting on the predicate
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e3]:
    - link "Aller au contenu" [ref=e4] [cursor=pointer]:
      - /url: "#main"
    - generic [ref=e5]:
      - banner [ref=e6]:
        - generic [ref=e7]:
          - button "Ouvrir le menu" [ref=e8] [cursor=pointer]
          - strong [ref=e10]: Chine 2027
        - generic [ref=e11]:
          - textbox "Rechercher dans le carnet" [ref=e16]:
            - /placeholder: Retrouver un lieu, une envie…
          - button "Préférences" [ref=e17] [cursor=pointer]
          - button "Connexion" [ref=e20] [cursor=pointer]
      - main [ref=e24]:
        - region "Partage et synchronisation" [ref=e25]:
          - generic [ref=e26]:
            - generic [ref=e27]: Mon voyage · Propriétaire
            - button "Partager" [ref=e35] [cursor=pointer]
          - generic [ref=e41]:
            - status [ref=e42]: Enregistré sur cet appareil
            - button "Voir la synchronisation" [ref=e46] [cursor=pointer]
          - paragraph [ref=e47]: Internet disponible. Cela ne confirme ni un envoi ni une sauvegarde externe.
        - button "Assistant du carnet" [ref=e49] [cursor=pointer]
        - button "Voir Maintenant" [ref=e50] [cursor=pointer]
        - generic [ref=e51]:
          - generic [ref=e52]:
            - generic [ref=e53]: LE VOYAGE COMMENCE ICI
            - heading "Un grand voyage, de beaux détours." [level=1] [ref=e55]
            - paragraph [ref=e56]: Tout ton itinéraire au même endroit. Il ne reste qu’à en profiter.
          - generic [ref=e57]:
            - button "Reprendre" [ref=e58] [cursor=pointer]
            - button "Exporter le carnet" [ref=e61] [cursor=pointer]
        - generic [ref=e67]:
          - generic [ref=e68]: MON ÉCHAPPÉE EN ASIE
          - heading "Cap sur la Chine 中国之旅" [level=2] [ref=e70]:
            - text: Cap sur la Chine
            - generic [ref=e71]: 中国之旅
          - paragraph [ref=e72]: Des villes qui ne dorment jamais aux paysages qui invitent à ralentir.
          - generic [ref=e73]:
            - generic [ref=e74]: 7 villes & étapes
            - generic [ref=e79]: 17 journées préparées
            - generic [ref=e83]: "2027"
        - generic [ref=e84]:
          - generic [ref=e85]:
            - heading "Les étapes du voyage" [level=2] [ref=e86]
            - generic [ref=e87]: Un itinéraire qui grandit avec tes envies
          - generic "Choisir une ville" [ref=e88]:
            - button "01 Shenzhen 3 jours · 2 nuits" [pressed] [ref=e89] [cursor=pointer]:
              - generic [ref=e90]: "01"
              - generic [ref=e91]:
                - strong [ref=e92]: Shenzhen
                - generic [ref=e93]: 3 jours · 2 nuits
            - button "02 Guangzhou 3 jours · 2 nuits" [ref=e95] [cursor=pointer]:
              - generic [ref=e96]: "02"
              - generic [ref=e97]:
                - strong [ref=e98]: Guangzhou
                - generic [ref=e99]: 3 jours · 2 nuits
            - button "03 Yangshuo 3 jours · 2 nuits" [ref=e100] [cursor=pointer]:
              - generic [ref=e101]: "03"
              - generic [ref=e102]:
                - strong [ref=e103]: Yangshuo
                - generic [ref=e104]: 3 jours · 2 nuits
            - button "04 Chongqing & Wulong 4 jours · 3 nuits" [ref=e105] [cursor=pointer]:
              - generic [ref=e106]: "04"
              - generic [ref=e107]:
                - strong [ref=e108]: Chongqing & Wulong
                - generic [ref=e109]: 4 jours · 3 nuits
            - button "05 Chengdu 3 jours · 2 nuits" [ref=e110] [cursor=pointer]:
              - generic [ref=e111]: "05"
              - generic [ref=e112]:
                - strong [ref=e113]: Chengdu
                - generic [ref=e114]: 3 jours · 2 nuits
            - button "06 Shanghai À compléter" [ref=e115] [cursor=pointer]:
              - generic [ref=e116]: "06"
              - generic [ref=e117]:
                - strong [ref=e118]: Shanghai
                - generic [ref=e119]: À compléter
            - button "07 Suzhou 1 jour · excursion" [ref=e120] [cursor=pointer]:
              - generic [ref=e121]: "07"
              - generic [ref=e122]:
                - strong [ref=e123]: Suzhou
                - generic [ref=e124]: 1 jour · excursion
            - button "Ajouter une ville" [ref=e125] [cursor=pointer]
        - generic [ref=e127]:
          - generic [ref=e128]:
            - generic [ref=e129]:
              - generic [ref=e130]: ÉTAPE 01
              - heading "Shenzhen 深圳 Modifier Shenzhen" [level=2] [ref=e132]:
                - text: Shenzhen
                - generic [ref=e133]: 深圳
                - button "Modifier Shenzhen" [ref=e134] [cursor=pointer]
              - paragraph [ref=e138]: Premiers pas entre gratte-ciel et bord de mer
            - generic [ref=e139]: 0 / 15 étapes vécues
          - generic [ref=e143]:
            - generic [ref=e144]:
              - generic "Choisir une journée" [ref=e145]:
                - button "Jour 1" [pressed] [ref=e146] [cursor=pointer]
                - button "Jour 2" [ref=e149] [cursor=pointer]
                - button "Jour 3" [ref=e152] [cursor=pointer]
                - button "Ajouter un jour" [ref=e155] [cursor=pointer]
              - generic [ref=e157]:
                - generic [ref=e158]:
                  - generic [ref=e159]:
                    - paragraph [ref=e160]:
                      - text: JOUR 01
                      - generic [ref=e161]: · 3 étapes
                    - heading "Arrivée" [level=3] [ref=e162]
                  - generic [ref=e163]:
                    - button "Modifier le titre de la journée" [ref=e164] [cursor=pointer]
                    - button "Supprimer cette journée" [ref=e168] [cursor=pointer]
                - group [ref=e172]:
                  - generic "Préparer cette journée Plan initial" [ref=e173] [cursor=pointer]:
                    - text: Préparer cette journée
                    - generic [ref=e174]: Plan initial
                - group [ref=e175]:
                  - generic "Souvenir personnel" [ref=e176] [cursor=pointer]
                - generic [ref=e177]:
                  - article [ref=e178]:
                    - 'button "Marquer comme visité : Arrivée à Shenzhen" [ref=e180] [cursor=pointer]': "1"
                    - generic [ref=e182]:
                      - generic [ref=e183]: Transport
                      - heading "Arrivée à Shenzhen" [level=4] [ref=e192]
                      - paragraph [ref=e193]: Rejoindre Shenzhen ; horaire et point d’arrivée à compléter.
                      - button "Compléter ce lieu" [ref=e195] [cursor=pointer]
                      - button "Adresse à compléter" [ref=e196] [cursor=pointer]
                      - generic [ref=e198]:
                        - button "Monter Arrivée à Shenzhen" [disabled] [ref=e199]
                        - button "Descendre Arrivée à Shenzhen" [ref=e202] [cursor=pointer]
                        - button "Modifier Arrivée à Shenzhen" [ref=e205] [cursor=pointer]
                        - button "Supprimer Arrivée à Shenzhen" [ref=e209] [cursor=pointer]
                  - article [ref=e213]:
                    - 'button "Marquer comme visité : Installation à Futian" [ref=e215] [cursor=pointer]': "2"
                    - generic [ref=e217]:
                      - generic [ref=e218]: Hébergement
                      - heading "Installation à Futian" [level=4] [ref=e223]
                      - paragraph [ref=e224]:
                        - text: 福田区
                        - button "Copier 福田区" [ref=e225] [cursor=pointer]
                      - paragraph [ref=e229]: Rejoindre l’hôtel dans le quartier de Futian. Établissement à préciser.
                      - button "Compléter ce lieu" [ref=e231] [cursor=pointer]
                      - generic [ref=e232]:
                        - group [ref=e233]:
                          - generic "Actions pour 福田区" [ref=e234] [cursor=pointer]: 福田区
                        - button "Copier l’adresse" [ref=e241] [cursor=pointer]
                        - status [ref=e245]
                      - generic [ref=e247]:
                        - button "Monter Installation à Futian" [ref=e248] [cursor=pointer]
                        - button "Descendre Installation à Futian" [ref=e251] [cursor=pointer]
                        - button "Modifier Installation à Futian" [ref=e254] [cursor=pointer]
                        - button "Supprimer Installation à Futian" [ref=e258] [cursor=pointer]
                  - article [ref=e262]:
                    - 'button "Marquer comme visité : Dîner dans le quartier" [ref=e264] [cursor=pointer]': "3"
                    - generic [ref=e266]:
                      - generic [ref=e267]:
                        - generic [ref=e268]: À table
                        - generic [ref=e272]: Soir
                      - heading "Dîner dans le quartier" [level=4] [ref=e273]
                      - paragraph [ref=e274]: Première soirée et dîner près de l’hôtel, à Futian.
                      - button "Compléter ce lieu" [ref=e276] [cursor=pointer]
                      - button "Adresse à compléter" [ref=e277] [cursor=pointer]
                      - generic [ref=e279]:
                        - button "Monter Dîner dans le quartier" [ref=e280] [cursor=pointer]
                        - button "Descendre Dîner dans le quartier" [disabled] [ref=e283]
                        - button "Modifier Dîner dans le quartier" [ref=e286] [cursor=pointer]
                        - button "Supprimer Dîner dans le quartier" [ref=e290] [cursor=pointer]
                - button "Ajouter une étape à cette journée" [ref=e294] [cursor=pointer]
                - generic [ref=e296]:
                  - generic [ref=e297]: Pas d’horaires imposés. Profite à ton rythme.
                  - generic [ref=e298]:
                    - button "Jour précédent" [disabled] [ref=e299]
                    - button "Jour suivant" [ref=e302] [cursor=pointer]
            - complementary [ref=e305]:
              - generic [ref=e306]:
                - generic [ref=e307]:
                  - heading "Les repères du jour" [level=3] [ref=e308]
                  - button "Agrandir" [ref=e312] [cursor=pointer]
                - region "Carte des étapes à Shenzhen" [ref=e317]:
                  - generic [ref=e318]:
                    - generic [ref=e319]:
                      - generic:
                        - button "·" [ref=e320] [cursor=pointer]
                        - generic:
                          - tooltip "Shenzhen · centre indicatif"
                      - generic:
                        - generic:
                          - generic [ref=e322]:
                            - button "Zoomer sur la carte" [ref=e323] [cursor=pointer]: +
                            - button "Dézoomer sur la carte" [ref=e324] [cursor=pointer]: −
                          - generic [ref=e325]:
                            - link "Leaflet" [ref=e326] [cursor=pointer]:
                              - /url: https://leafletjs.com
                            - text: "| ©"
                            - link "OpenStreetMap" [ref=e331] [cursor=pointer]:
                              - /url: https://www.openstreetmap.org/copyright
                            - text: ","
                            - link "Natural Earth" [ref=e332] [cursor=pointer]:
                              - /url: https://www.naturalearthdata.com/
                            - text: · domaine public
                    - status: Vue de Shenzhen · Ces étapes n’ont pas encore de repère précis.
                  - generic [ref=e333]:
                    - generic [ref=e335]: Repères indicatifs · itinéraires par liens externes
                    - generic [ref=e336]: 0 / 3 étapes repérées · autres adresses dans le planning
                  - status [ref=e337]:
                    - paragraph [ref=e338]: Fond détaillé indisponible · repères indicatifs, sans rues.
                    - generic [ref=e339]:
                      - link "Arrivée à Shenzhen ↗" [ref=e340] [cursor=pointer]:
                        - /url: https://www.google.com/maps/search/?api=1&query=Arriv%C3%A9e+%C3%A0+Shenzhen+%E6%B7%B1%E5%9C%B3
                      - link "Installation à Futian ↗" [ref=e341] [cursor=pointer]:
                        - /url: https://www.google.com/maps/search/?api=1&query=%E7%A6%8F%E7%94%B0%E5%8C%BA+%E6%B7%B1%E5%9C%B3
                      - link "Dîner dans le quartier ↗" [ref=e342] [cursor=pointer]:
                        - /url: https://www.google.com/maps/search/?api=1&query=D%C3%AEner+dans+le+quartier+%E6%B7%B1%E5%9C%B3
                      - link "Carte de Shenzhen ↗" [ref=e343] [cursor=pointer]:
                        - /url: https://www.google.com/maps/search/?api=1&query=%E6%B7%B1%E5%9C%B3
              - generic [ref=e344]:
                - heading "Le petit pense-bête" [level=3] [ref=e349]
                - paragraph [ref=e350]: "Séjour prévu : 3 jours et 2 nuits. Dates et hôtel à compléter."
                - paragraph [ref=e351]: "À réserver : entrée du musée et train pour Guangzhou. Aucune réservation confirmée dans le document."
                - paragraph [ref=e352]: "Le musée d’histoire naturelle est indiqué à Pingshan dans le planning : vérifier le nom exact, l’adresse, l’ouverture et la billetterie avant de fixer le trajet."
                - paragraph [ref=e353]: Si Huaqiangbei prend plus de temps que prévu, supprimer Qianhai Stone Park.
                - generic [ref=e354]: Ma note pour Shenzhen
                - textbox "Ma note pour Shenzhen" [ref=e355]:
                  - /placeholder: Une idée, une adresse, un rappel…
                - generic [ref=e356]: Note personnelle · sauvegarde locale
              - generic [ref=e359]:
                - heading "Et s’il reste un peu de temps ?" [level=3] [ref=e363]
                - paragraph [ref=e364]: 25 idées de restaurants, balades et jolis détours t’attendent à Shenzhen.
                - button "Explorer les bonus" [ref=e365] [cursor=pointer]
        - generic [ref=e368]:
          - generic [ref=e369]: Le monde, au gré des envies.
          - generic [ref=e371]: Ton voyage évolue. Ton carnet aussi.
    - navigation "Navigation rapide" [ref=e374]:
      - button "Planning" [ref=e375] [cursor=pointer]
      - button "Carte" [ref=e379] [cursor=pointer]
      - button "Bonus" [ref=e383] [cursor=pointer]
      - button "Outils" [ref=e387] [cursor=pointer]
      - button "Menu" [ref=e392] [cursor=pointer]
  - button "Ouvrir les raccourcis de la mascotte" [ref=e395]
```

# Test source

```ts
  1  | import { test, expect } from './fixtures';
  2  | 
  3  | for (const width of [320, 390]) {
  4  |   test(`mobile glass dock stays compact, centred and touchable at ${width}px`, async ({ page }) => {
  5  |     await page.setViewportSize({ width, height: 844 });
  6  |     await page.goto('/');
  7  |     const dock = page.getByRole('navigation', { name: 'Navigation rapide', exact: true });
  8  |     await expect(dock).toBeVisible();
  9  |     const layout = await dock.evaluate(el => {
  10 |       const rect = el.getBoundingClientRect(), viewport = document.documentElement.clientWidth;
  11 |       return { width: rect.width, height: rect.height, left: rect.left, right: viewport - rect.right, centre: Math.abs(rect.left + rect.width / 2 - viewport / 2), targets: [...el.querySelectorAll('button')].map(button => ({ width: button.getBoundingClientRect().width, height: button.getBoundingClientRect().height })) };
  12 |     });
  13 |     expect(layout.width).toBeLessThanOrEqual(340);
  14 |     expect(layout.height).toBeLessThanOrEqual(58);
  15 |     expect(layout.left).toBeGreaterThanOrEqual(16);
  16 |     expect(layout.right).toBeGreaterThanOrEqual(16);
  17 |     expect(layout.centre).toBeLessThan(1);
  18 |     for (const target of layout.targets) { expect(target.width).toBeGreaterThanOrEqual(44); expect(target.height).toBeGreaterThanOrEqual(44); }
  19 |     await page.locator('.day-panel').scrollIntoViewIfNeeded();
  20 |     await expect(page.locator('html')).toHaveAttribute('data-scrolled', 'true');
> 21 |     await expect.poll(() => dock.evaluate(el => getComputedStyle(el).backgroundColor)).toMatch(/, 0\.96\)$/);
     |                                                                                        ^ Error: expect(received).toMatch(expected)
  22 |     await dock.getByRole('button', { name: 'Carte', exact: true }).click();
  23 |     await expect(page.getByRole('heading', { name: 'Les petits points d’un grand voyage', exact: true })).toBeVisible();
  24 |     await expect(page.locator('html')).toHaveAttribute('data-scrolled', 'false');
  25 |   });
  26 | }
  27 | 
  28 | test('scroll glass changes its material without changing dock position or travel data', async ({ page }) => {
  29 |   await page.setViewportSize({ width: 390, height: 844 });
  30 |   await page.goto('/');
  31 |   const dock = page.locator('.mobile-bottom-nav');
  32 |   const initial = await dock.boundingBox();
  33 |   const before = await page.evaluate(() => localStorage.getItem('a-l-est-trip-v2:china-legacy'));
  34 |   await page.locator('.day-panel').scrollIntoViewIfNeeded();
  35 |   await expect(page.locator('html')).toHaveAttribute('data-scrolled', 'true');
  36 |   const scrolled = await dock.boundingBox();
  37 |   expect(scrolled?.x).toBe(initial?.x);
  38 |   expect(scrolled?.y).toBe(initial?.y);
  39 |   expect(await page.evaluate(() => localStorage.getItem('a-l-est-trip-v2:china-legacy'))).toBe(before);
  40 | });
  41 | 
  42 | test('increased contrast gives glass chrome a solid background', async ({ page }) => {
  43 |   await page.setViewportSize({ width: 390, height: 844 });
  44 |   await page.emulateMedia({ contrast: 'more', colorScheme: 'dark' });
  45 |   await page.goto('/');
  46 |   const material = await page.locator('.mobile-bottom-nav').evaluate(el => ({ background: getComputedStyle(el).backgroundColor, blur: getComputedStyle(el).backdropFilter }));
  47 |   expect(material.background).toMatch(/^rgb\(/);
  48 |   expect(material.blur).toBe('none');
  49 | });
  50 | 
```