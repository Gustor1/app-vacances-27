# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: assistant.spec.ts >> closing a pending action cancels its late lock callback without writing
- Location: tests\e2e\assistant.spec.ts:59:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('dialog').getByRole('button', { name: 'Confirmer cette action', exact: true })

```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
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
        - generic [ref=f1e16]:
          - strong [ref=f1e17]: Assistant fictif
          - generic [ref=f1e18]: Mes voyages
      - paragraph [ref=f1e21]: MON VOYAGE
      - navigation "Navigation principale" [ref=f1e22]:
        - button "Maintenant" [ref=f1e23] [cursor=pointer]
        - button "Mon planning" [ref=f1e28] [cursor=pointer]
        - button "Vue d’ensemble" [ref=f1e33] [cursor=pointer]
        - button "La carte du voyage" [ref=f1e38] [cursor=pointer]
        - button "Mes envies & bonus 1" [ref=f1e42] [cursor=pointer]:
          - generic [ref=f1e45]: Mes envies & bonus
          - generic [ref=f1e46]: "1"
        - button "Mes transports" [ref=f1e47] [cursor=pointer]
        - button "Mon carnet pratique" [ref=f1e56] [cursor=pointer]
        - button "Mes outils sur place" [ref=f1e60] [cursor=pointer]
      - generic [ref=f1e65]:
        - generic [ref=f1e66]:
          - generic [ref=f1e67]: LE FIL DU VOYAGE
          - generic [ref=f1e68]: 1 étapes
        - button "Ville test 2 j Dernière étape" [ref=f1e69] [cursor=pointer]:
          - generic [ref=f1e71]: Ville test
          - generic [ref=f1e72]: 2 j
          - generic [ref=f1e73]: Dernière étape
        - button "Ajouter une ville" [ref=f1e74] [cursor=pointer]
      - generic [ref=f1e76]:
        - paragraph [ref=f1e81]: Prendre le temps.Garder l’envie de découvrir.
        - generic [ref=f1e84]: Carnet sauvegardé sur cet appareil
    - generic [ref=f1e86]:
      - banner [ref=f1e87]:
        - generic [ref=f1e88]:
          - generic [ref=f1e89]: Mon carnet de voyage
          - strong [ref=f1e92]: Assistant fictif
        - generic [ref=f1e93]:
          - generic [ref=f1e94]:
            - textbox "Rechercher dans le carnet" [ref=f1e98]:
              - /placeholder: Retrouver un lieu, une envie…
            - generic [ref=f1e99]: ⌕
          - button "Informations pratiques" [ref=f1e100] [cursor=pointer]
          - button "Préférences" [ref=f1e104] [cursor=pointer]
          - button "Connexion" [ref=f1e107] [cursor=pointer]
      - main [ref=f1e114]:
        - region "Partage et synchronisation" [ref=f1e115]:
          - generic [ref=f1e116]:
            - generic [ref=f1e117]: Mon voyage · Propriétaire
            - button "Partager" [ref=f1e125] [cursor=pointer]
          - generic [ref=f1e131]:
            - status [ref=f1e132]: Enregistré sur cet appareil
            - button "Voir la synchronisation" [ref=f1e136] [cursor=pointer]
          - paragraph [ref=f1e137]: Internet disponible. Cela ne confirme ni un envoi ni une sauvegarde externe.
        - button "Assistant du carnet" [ref=f1e139] [cursor=pointer]
        - button "Voir Maintenant" [ref=f1e140] [cursor=pointer]
        - generic [ref=f1e141]:
          - generic [ref=f1e142]:
            - generic [ref=f1e143]: LE VOYAGE COMMENCE ICI
            - heading "Un grand voyage, de beaux détours." [level=1] [ref=f1e145]
            - paragraph [ref=f1e146]: Tout ton itinéraire au même endroit. Il ne reste qu’à en profiter.
          - generic [ref=f1e147]:
            - button "Reprendre" [ref=f1e148] [cursor=pointer]
            - button "Exporter le carnet" [ref=f1e151] [cursor=pointer]
        - generic [ref=f1e155]:
          - generic [ref=f1e157]:
            - generic [ref=f1e158]: MON PROCHAIN DÉTOUR
            - heading "Assistant fictif" [level=2] [ref=f1e160]
            - paragraph [ref=f1e161]: Un voyage à imaginer, à ton rythme.
            - generic [ref=f1e162]:
              - generic [ref=f1e163]: 1 villes & étapes
              - generic [ref=f1e168]: 2 journées préparées
          - generic [ref=f1e171]: UN VOYAGEÀ MON RYTHME
          - generic [ref=f1e177]: Les beaux détours commencent ici.
        - generic [ref=f1e178]:
          - generic [ref=f1e179]:
            - heading "Les étapes du voyage" [level=2] [ref=f1e180]
            - generic [ref=f1e181]: Un itinéraire qui grandit avec tes envies
          - generic "Choisir une ville" [ref=f1e182]:
            - button "01 Ville test 2 jours · excursion" [pressed] [ref=f1e183] [cursor=pointer]:
              - generic [ref=f1e184]: "01"
              - generic [ref=f1e185]:
                - strong [ref=f1e186]: Ville test
                - generic [ref=f1e187]: 2 jours · excursion
            - button "Ajouter une ville" [ref=f1e189] [cursor=pointer]
        - generic [ref=f1e191]:
          - generic [ref=f1e192]:
            - generic [ref=f1e193]:
              - generic [ref=f1e194]: ÉTAPE 01
              - heading "Ville test 测试城 Modifier Ville test" [level=2] [ref=f1e196]:
                - text: Ville test
                - generic [ref=f1e197]: 测试城
                - button "Modifier Ville test" [ref=f1e198] [cursor=pointer]
              - paragraph
            - generic [ref=f1e202]: 0 / 5 étapes vécues
          - generic [ref=f1e206]:
            - generic [ref=f1e207]:
              - generic "Choisir une journée" [ref=f1e208]:
                - button "Jour 1" [pressed] [ref=f1e209] [cursor=pointer]
                - button "Jour 2" [ref=f1e212] [cursor=pointer]
                - button "Ajouter un jour" [ref=f1e215] [cursor=pointer]
              - generic [ref=f1e218]:
                - generic [ref=f1e219]:
                  - generic [ref=f1e220]:
                    - paragraph [ref=f1e221]:
                      - text: JOUR 01
                      - generic [ref=f1e222]: · 3 étapes
                    - heading "Jour test" [level=3] [ref=f1e223]
                    - paragraph [ref=f1e224]: lundi 10 mai 2027
                  - generic [ref=f1e225]:
                    - button "Modifier le titre de la journée" [ref=f1e226] [cursor=pointer]
                    - button "Supprimer cette journée" [ref=f1e230] [cursor=pointer]
                - group [ref=f1e234]:
                  - generic "Préparer cette journée Plan initial" [ref=f1e235] [cursor=pointer]:
                    - text: Préparer cette journée
                    - generic [ref=f1e236]: Plan initial
                - group [ref=f1e237]:
                  - generic "Souvenir personnel" [ref=f1e238] [cursor=pointer]
                - generic [ref=f1e239]:
                  - article [ref=f1e240]:
                    - 'button "Marquer comme visité : Musée" [ref=f1e242] [cursor=pointer]': "1"
                    - generic [ref=f1e244]:
                      - generic [ref=f1e245]:
                        - generic [ref=f1e246]: Visite
                        - generic [ref=f1e250]: À réserver
                      - heading "Musée" [level=4] [ref=f1e253]
                      - paragraph
                      - button "Compléter ce lieu" [ref=f1e255] [cursor=pointer]
                      - generic [ref=f1e256]:
                        - group [ref=f1e257]:
                          - generic "Actions pour Musée" [ref=f1e258] [cursor=pointer]: Musée
                        - button "Copier l’adresse" [ref=f1e265] [cursor=pointer]
                        - status [ref=f1e269]
                      - generic [ref=f1e271]:
                        - button "Monter Musée" [disabled] [ref=f1e272]
                        - button "Descendre Musée" [ref=f1e275] [cursor=pointer]
                        - button "Modifier Musée" [ref=f1e278] [cursor=pointer]
                        - button "Supprimer Musée" [ref=f1e282] [cursor=pointer]
                  - article [ref=f1e286]:
                    - 'button "Marquer comme visité : Pause libre" [ref=f1e288] [cursor=pointer]': "2"
                    - generic [ref=f1e290]:
                      - generic [ref=f1e291]:
                        - generic [ref=f1e292]: Visite
                        - generic [ref=f1e296]: 10:00
                      - heading "Pause libre" [level=4] [ref=f1e297]
                      - paragraph
                      - button "Compléter ce lieu" [ref=f1e299] [cursor=pointer]
                      - generic [ref=f1e300]:
                        - group [ref=f1e301]:
                          - generic "Actions pour Pause libre" [ref=f1e302] [cursor=pointer]: Pause libre
                        - button "Copier l’adresse" [ref=f1e309] [cursor=pointer]
                        - status [ref=f1e313]
                      - generic [ref=f1e315]:
                        - button "Monter Pause libre" [ref=f1e316] [cursor=pointer]
                        - button "Descendre Pause libre" [ref=f1e319] [cursor=pointer]
                        - button "Modifier Pause libre" [ref=f1e322] [cursor=pointer]
                        - button "Supprimer Pause libre" [ref=f1e326] [cursor=pointer]
                  - article [ref=f1e330]:
                    - 'button "Marquer comme visité : Jardin" [ref=f1e332] [cursor=pointer]': "3"
                    - generic [ref=f1e334]:
                      - generic [ref=f1e335]: Visite
                      - heading "Jardin" [level=4] [ref=f1e340]
                      - paragraph
                      - button "Compléter ce lieu" [ref=f1e342] [cursor=pointer]
                      - generic [ref=f1e343]:
                        - group [ref=f1e344]:
                          - generic "Actions pour Jardin" [ref=f1e345] [cursor=pointer]: Jardin
                        - button "Copier l’adresse" [ref=f1e352] [cursor=pointer]
                        - status [ref=f1e356]
                      - generic [ref=f1e358]:
                        - button "Monter Jardin" [ref=f1e359] [cursor=pointer]
                        - button "Descendre Jardin" [disabled] [ref=f1e362]
                        - button "Modifier Jardin" [ref=f1e365] [cursor=pointer]
                        - button "Supprimer Jardin" [ref=f1e369] [cursor=pointer]
                - button "Ajouter une étape à cette journée" [ref=f1e373] [cursor=pointer]
                - generic [ref=f1e375]:
                  - generic [ref=f1e376]: Pas d’horaires imposés. Profite à ton rythme.
                  - generic [ref=f1e377]:
                    - button "Jour précédent" [disabled] [ref=f1e378]
                    - button "Jour suivant" [ref=f1e381] [cursor=pointer]
            - complementary [ref=f1e384]:
              - generic [ref=f1e385]:
                - generic [ref=f1e386]:
                  - heading "Les repères du jour" [level=3] [ref=f1e387]
                  - button "Agrandir" [ref=f1e391] [cursor=pointer]
                - region "Carte des étapes à Ville test" [ref=f1e396]:
                  - generic [ref=f1e397]:
                    - generic [ref=f1e398]:
                      - generic:
                        - generic:
                          - generic [ref=f1e399]:
                            - button "Zoomer sur la carte" [ref=f1e400] [cursor=pointer]: +
                            - button "Dézoomer sur la carte" [ref=f1e401] [cursor=pointer]: −
                          - generic [ref=f1e402]:
                            - link "Leaflet" [ref=f1e403] [cursor=pointer]:
                              - /url: https://leafletjs.com
                            - text: "| ©"
                            - link "OpenStreetMap" [ref=f1e408] [cursor=pointer]:
                              - /url: https://www.openstreetmap.org/copyright
                            - text: ","
                            - link "Natural Earth" [ref=f1e409] [cursor=pointer]:
                              - /url: https://www.naturalearthdata.com/
                            - text: · domaine public
                    - status: Vue de Ville test · Ces étapes n’ont pas encore de repère précis.
                  - generic [ref=f1e410]:
                    - generic [ref=f1e412]: Repères indicatifs · itinéraires par liens externes
                    - generic [ref=f1e413]: 0 / 3 étapes repérées · autres adresses dans le planning
                  - status [ref=f1e414]:
                    - paragraph [ref=f1e415]: Fond détaillé indisponible · repères indicatifs, sans rues.
                    - generic [ref=f1e416]:
                      - link "Musée ↗" [ref=f1e417] [cursor=pointer]:
                        - /url: https://www.google.com/maps/search/?api=1&query=Mus%C3%A9e+%E6%B5%8B%E8%AF%95%E5%9F%8E
                      - link "Pause libre ↗" [ref=f1e418] [cursor=pointer]:
                        - /url: https://www.google.com/maps/search/?api=1&query=Pause+libre+%E6%B5%8B%E8%AF%95%E5%9F%8E
                      - link "Jardin ↗" [ref=f1e419] [cursor=pointer]:
                        - /url: https://www.google.com/maps/search/?api=1&query=Jardin+%E6%B5%8B%E8%AF%95%E5%9F%8E
                      - link "Carte de Ville test ↗" [ref=f1e420] [cursor=pointer]:
                        - /url: https://www.google.com/maps/search/?api=1&query=%E6%B5%8B%E8%AF%95%E5%9F%8E
              - generic [ref=f1e421]:
                - heading "Le petit pense-bête" [level=3] [ref=f1e426]
                - paragraph [ref=f1e427]: Les détails de cette étape restent à préciser. Garde tes idées dans la note ci-dessous.
                - generic [ref=f1e428]: Ma note pour Ville test
                - textbox "Ma note pour Ville test" [ref=f1e429]:
                  - /placeholder: Une idée, une adresse, un rappel…
                - generic [ref=f1e430]: Note personnelle · sauvegarde locale
              - generic [ref=f1e433]:
                - heading "Et s’il reste un peu de temps ?" [level=3] [ref=f1e437]
                - paragraph [ref=f1e438]: 1 idées de restaurants, balades et jolis détours t’attendent à Ville test.
                - button "Explorer les bonus" [ref=f1e439] [cursor=pointer]
        - generic [ref=f1e442]:
          - generic [ref=f1e443]: Le monde, au gré des envies.
          - generic [ref=f1e445]: Ton voyage évolue. Ton carnet aussi.
  - button "Ouvrir les raccourcis de la mascotte" [ref=f1e448]
  - dialog [ref=f1e452]:
    - generic [ref=f1e453]:
      - heading "Assistant du carnet" [level=2] [ref=f1e454]
      - button "Fermer" [ref=f1e455] [cursor=pointer]
    - generic [ref=f1e460]:
      - paragraph [ref=f1e461]: Choix guidés, sans compréhension de phrase libre. Tout reste dans ce carnet ; aucun envoi à une IA.
      - paragraph [ref=f1e462]: La recherche et les aperçus sont effacés à la fermeture. Les changements acceptés suivent les règles de partage et de sauvegarde du carnet.
      - paragraph [ref=f1e463]:
        - strong [ref=f1e464]: Assistant fictif
      - generic [ref=f1e465]:
        - text: Rechercher dans ce carnet
        - searchbox "Rechercher dans ce carnet" [ref=f1e466]
      - generic [ref=f1e468]:
        - text: Action guidée
        - combobox "Action guidée" [disabled] [ref=f1e469]:
          - option "Ajouter une note à une activité" [selected]
          - option "Modifier un champ d’activité"
          - option "Déplacer une activité"
          - option "Alléger une journée"
      - region "Aperçu de l’action" [ref=f1e470]:
        - heading "Aperçu de l’action" [level=3] [ref=f1e471]
        - paragraph [ref=f1e472]:
          - strong [ref=f1e473]: Assistant fictif
        - generic [ref=f1e474]:
          - paragraph [ref=f1e475]:
            - strong [ref=f1e476]: Ville test · Jour test · 2027-05-10 · Jardin
            - text: · Note
          - generic [ref=f1e477]:
            - generic [ref=f1e478]:
              - heading "Avant" [level=4] [ref=f1e479]
              - paragraph [ref=f1e480]: Vide
            - generic [ref=f1e481]:
              - heading "Après" [level=4] [ref=f1e482]
              - paragraph [ref=f1e483]: Note ajoutée
        - generic [ref=f1e484]:
          - button "Annuler" [ref=f1e485] [cursor=pointer]
          - button "Confirmer cette action" [ref=f1e486] [cursor=pointer]
      - button "Effacer la session de l’assistant" [ref=f1e487] [cursor=pointer]
```

# Test source

```ts
  1  | import { test, expect, type Page } from '@playwright/test';
  2  | import { mkdir, readFile } from 'node:fs/promises';
  3  | import { fixture } from '../../scripts/assistant-fixture.mjs';
  4  | import { archive, parseTrip, tripKey } from '../../src/journeys';
  5  | import { translate, type Language } from '../../src/locale-utils';
  6  | import { ACCOUNT_HINT_KEY } from '../../src/cloud/session-cache';
  7  | const trip=fixture(),key=tripKey(trip.journey!.id);
  8  | async function seed(page:Page,language:Language='fr') {
  9  |  await page.goto('/');await page.evaluate(({key,raw,language})=>{localStorage.setItem(key,raw);localStorage.setItem('a-l-est-preferences-v1',JSON.stringify({language,theme:language==='en'?'dark':'light'}));},{key,raw:JSON.stringify(archive(trip)),language});await page.reload();
  10 |  await page.getByRole('button',{name:translate('Ouvrir {title}',language,{title:trip.journey!.title}),exact:true}).click();
  11 |  await page.getByRole('button',{name:translate('Assistant du carnet',language),exact:true}).click();
  12 | }
  13 | async function proposeNote(page:Page,text='Note ajoutée') {
  14 |  const dialog=page.getByRole('dialog');await dialog.getByLabel('Activité concernée',{exact:true}).selectOption('b');await dialog.getByLabel('Texte à ajouter',{exact:true}).fill(text);await dialog.getByRole('button',{name:'Prévisualiser cette action',exact:true}).click();
  15 | }
  16 | for(const language of ['fr','en','zh-CN','es'] as Language[])test('assistant '+language+' search, safe sources, preview, actual note, undo, keyboard and mobile',async({page})=>{
  17 |  const t=(v:string)=>translate(v,language);await page.emulateMedia({reducedMotion:'reduce'});await seed(page,language);const dialog=page.getByRole('dialog');
  18 |  await dialog.getByLabel(t('Rechercher dans ce carnet'),{exact:true}).fill('delete all');await expect(dialog.locator('.assistant-results')).toContainText('<script>');expect(await page.evaluate(()=>Object.hasOwn(window,'injected'))).toBe(false);
  19 |  await dialog.getByLabel(t('Activité concernée'),{exact:true}).selectOption('b');await dialog.getByLabel(t('Texte à ajouter'),{exact:true}).fill('Note '+language);const preview=dialog.getByRole('button',{name:t('Prévisualiser cette action'),exact:true});await preview.focus();await page.keyboard.press('Enter');await expect(dialog.locator('.assistant-preview')).toContainText('Note '+language);
  20 |  await expect.poll(()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)!).state.notes.b||'',key)).toBe('');
  21 |  await dialog.getByRole('button',{name:t('Annuler'),exact:true}).click();await preview.click();await dialog.getByRole('button',{name:t('Confirmer cette action'),exact:true}).evaluate((b:HTMLButtonElement)=>{b.click();b.click();});await expect(dialog).toContainText(t('Action enregistrée. L’annulation reste possible tant que le carnet ne change pas.'));
  22 |  expect(await page.evaluate(key=>JSON.parse(localStorage.getItem(key)!).state.notes.b,key)).toBe('Note '+language);
  23 |  await dialog.getByRole('button',{name:t('Prévisualiser l’annulation'),exact:true}).click();await expect(dialog.locator('.assistant-preview')).toContainText(t('Annuler cette action'));await dialog.getByRole('button',{name:t('Confirmer cette action'),exact:true}).click();
  24 |  await expect.poll(()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)!).state.notes.b||'',key)).toBe('');
  25 |  for(const width of [320,390,1440]) {await page.setViewportSize({width,height:1000});expect(await dialog.evaluate(e=>e.scrollWidth<=e.clientWidth+1)).toBe(true);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);}
  26 |  await page.setViewportSize({width:390,height:900});await page.evaluate(()=>document.documentElement.style.zoom='2');expect(await dialog.evaluate(e=>e.scrollWidth<=e.clientWidth+1)).toBe(true);await page.evaluate(()=>document.documentElement.style.zoom='1');
  27 |  await mkdir('docs/development/lot-07-assistant/screenshots',{recursive:true});await page.screenshot({path:`docs/development/lot-07-assistant/screenshots/${language}.png`});
  28 |  await page.keyboard.press('Escape');await expect(page.getByRole('button',{name:t('Assistant du carnet'),exact:true})).toBeFocused();await page.getByRole('button',{name:t('Assistant du carnet'),exact:true}).click();await expect(dialog.getByLabel(t('Rechercher dans ce carnet'),{exact:true})).toHaveValue('');
  29 | });
  30 | test('actual field, move and coherent lightened day retain original history and export',async({page})=>{
  31 |  await seed(page);const d=page.getByRole('dialog'),action=d.getByLabel('Action guidée',{exact:true});
  32 |  await action.selectOption('field');await d.getByLabel('Activité concernée',{exact:true}).selectOption('b');await d.getByLabel('Champ à modifier',{exact:true}).selectOption('address');await d.getByLabel('Nouvelle valeur',{exact:true}).fill('Adresse explicite');await d.getByRole('button',{name:'Prévisualiser cette action',exact:true}).click();await expect(d.locator('.assistant-preview')).toContainText('Adresse explicite');await d.getByRole('button',{name:'Confirmer cette action',exact:true}).click();await expect(d.locator('.assistant-preview')).toHaveCount(0);
  33 |  await action.selectOption('move');await d.getByLabel('Activité concernée',{exact:true}).selectOption('a');await d.getByLabel('Journée de destination',{exact:true}).selectOption('spare');await d.getByRole('button',{name:'Prévisualiser cette action',exact:true}).click();await expect(d.getByRole('alert')).toContainText('réservée');
  34 |  await d.getByLabel('Activité concernée',{exact:true}).selectOption('short');await d.getByLabel('Journée de destination',{exact:true}).selectOption('d');await d.getByRole('button',{name:'Prévisualiser cette action',exact:true}).click();await d.getByRole('button',{name:'Confirmer cette action',exact:true}).click();await expect(d.locator('.assistant-preview')).toHaveCount(0);
  35 |  await action.selectOption('lighten');await d.getByLabel('Journée à alléger',{exact:true}).selectOption('d');await d.getByLabel('Nom de l’alternative',{exact:true}).fill('Repos choisi');await expect(d.getByRole('checkbox',{name:'Musée · À conserver',exact:true})).toBeDisabled();await d.getByRole('button',{name:'Prévisualiser cette action',exact:true}).click();await d.getByRole('button',{name:'Confirmer cette action',exact:true}).click();await expect(d.locator('.assistant-preview')).toHaveCount(0);
  36 |  const saved=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)!).state,key);expect(saved.cities[0].days[0].steps.at(-1).id).toBe('short');expect(saved.cities[0].days[1].steps).toHaveLength(1);expect(saved.cities[0].days[0].steps[2].address).toBe('Adresse explicite');expect(saved.cities[0].days[0].preparation.alternatives).toHaveLength(2);expect(saved.notes.a).toBe('PRIVATE_REF');
  37 |  await page.keyboard.press('Escape');const download=page.waitForEvent('download');await page.getByRole('button',{name:'Exporter le carnet',exact:true}).click();const exported=parseTrip(await readFile((await (await download).path())!,'utf8'));expect(exported.state.cities).toEqual(saved.cities);
  38 |  await page.reload();await page.getByRole('button',{name:'Assistant du carnet',exact:true}).click();await expect(d.getByRole('button',{name:'Prévisualiser l’annulation',exact:true})).toHaveCount(0);
  39 | });
  40 | test('concurrent revision blocks application and undo, preserving the other tab',async({page,context})=>{
  41 |  await seed(page);await proposeNote(page);const d=page.getByRole('dialog'),other=await context.newPage();await other.goto('/');
  42 |  const change=async(text:string)=>{await other.evaluate(({key,text})=>{const s=JSON.parse(localStorage.getItem(key)!);s.state.notes.a=text;localStorage.setItem(key,JSON.stringify(s));},{key,text});};
  43 |  await change('Other tab 1');await expect(d.getByRole('button',{name:'Confirmer cette action',exact:true})).toBeDisabled();await d.getByRole('button',{name:'Annuler',exact:true}).click();await proposeNote(page);await d.getByRole('button',{name:'Confirmer cette action',exact:true}).click();await expect(d.locator('.assistant-preview')).toHaveCount(0);
  44 |  await change('Other tab 2');await d.getByRole('button',{name:'Prévisualiser l’annulation',exact:true}).click();await expect(d.getByRole('button',{name:'Confirmer cette action',exact:true})).toBeDisabled();expect(await page.evaluate(key=>JSON.parse(localStorage.getItem(key)!).state.notes.a,key)).toBe('Other tab 2');await other.close();
  45 | });
  46 | for(const stage of ['before','after'] as const)test('storage '+stage+' failure keeps explicit retry idempotent',async({page})=>{
  47 |  await seed(page);await proposeNote(page,'Une seule note');await page.evaluate(({key,stage})=>{const original=Storage.prototype.setItem;let once=true;Storage.prototype.setItem=function(k,v){if(k===key&&once){once=false;if(stage==='after')original.call(this,k,v);throw new DOMException('fixture quota','QuotaExceededError');}original.call(this,k,v);};},{key,stage});
  48 |  const d=page.getByRole('dialog');await d.getByRole('button',{name:'Confirmer cette action',exact:true}).click();await expect(d.getByRole('alert')).toContainText('Écriture non confirmée');await expect(d.locator('.assistant-preview')).toBeVisible();await d.getByRole('button',{name:'Confirmer cette action',exact:true}).click();await expect(d.locator('.assistant-preview')).toHaveCount(0);expect(await page.evaluate(key=>JSON.parse(localStorage.getItem(key)!).state.notes.b,key)).toBe('Une seule note');
  49 | });
  50 | for(const role of ['reader','editor'] as const)test('shared '+role+' controls, revoked rights are rechecked at commit',async({page,context})=>{
  51 |  await context.route('https://*.supabase.co/**',r=>r.fulfill({status:401,json:{message:'fixture'}}));await page.goto('/');const id='00000000-0000-4000-8000-000000000077',physical=`detours-account-v1:${id}:${key}`;
  52 |  await page.evaluate(({id,key,raw,hint,role})=>{localStorage.setItem(hint,JSON.stringify({version:1,id}));localStorage.setItem(`detours-account-v1:${id}:${key}`,JSON.stringify({version:1,raw,base:null,revision:1,privateRevision:0,pending:false,operation:'fixture',role,fullSharing:true,allowedFields:['preparation']}));},{id,key,raw:JSON.stringify(archive(trip)),hint:ACCOUNT_HINT_KEY,role});await page.reload();await page.getByRole('button',{name:'Ouvrir '+trip.journey!.title,exact:true}).click();await page.getByRole('button',{name:'Assistant du carnet',exact:true}).click();await proposeNote(page);
  53 |  const d=page.getByRole('dialog');await expect(d.getByRole('button',{name:'Confirmer cette action',exact:true})).toBeDisabled();await d.getByRole('button',{name:'Annuler',exact:true}).click();
  54 |  await d.getByLabel('Action guidée',{exact:true}).selectOption('field');await d.getByLabel('Activité concernée',{exact:true}).selectOption('b');await d.getByLabel('Nouvelle valeur',{exact:true}).fill('Change');await d.getByRole('button',{name:'Prévisualiser cette action',exact:true}).click();
  55 |  if(role==='reader')await expect(d.getByRole('button',{name:'Confirmer cette action',exact:true})).toBeDisabled();
  56 |  else {await page.evaluate(physical=>{const r=JSON.parse(localStorage.getItem(physical)!);r.role='reader';localStorage.setItem(physical,JSON.stringify(r));},physical);await d.getByRole('button',{name:'Confirmer cette action',exact:true}).click();await expect(d.getByRole('alert')).toContainText('droits ont changé');}
  57 |  expect(await page.evaluate(physical=>JSON.parse(JSON.parse(localStorage.getItem(physical)!).raw).state.cities[0].days[0].steps[2].description,physical)).toBe('');
  58 | });
  59 | test('closing a pending action cancels its late lock callback without writing',async({page,context})=>{
  60 |  await seed(page);await proposeNote(page);const other=await context.newPage();await other.goto('/');
  61 |  await other.evaluate(key=>new Promise<void>(acquired=>{void navigator.locks.request(key,()=>{acquired();return new Promise<void>(resolve=>{(window as unknown as {release:()=>void}).release=resolve;});});}),key);
> 62 |  await page.getByRole('dialog').getByRole('button',{name:'Confirmer cette action',exact:true}).click();await page.keyboard.press('Escape');await expect(page.getByRole('dialog')).toHaveCount(0);
     |                                                                                                ^ Error: locator.click: Test timeout of 30000ms exceeded.
  63 |  await other.evaluate(()=>(window as unknown as {release:()=>void}).release());await page.getByRole('button',{name:'Assistant du carnet',exact:true}).click();await proposeNote(page,'After cancellation');await page.getByRole('dialog').getByRole('button',{name:'Confirmer cette action',exact:true}).click();await expect(page.getByRole('dialog').locator('.assistant-preview')).toHaveCount(0);
  64 |  expect(await page.evaluate(key=>JSON.parse(localStorage.getItem(key)!).state.notes.b,key)).toBe('After cancellation');await other.close();
  65 | });
  66 | test('ambiguous tomorrow near midnight requires an explicit dated destination',async({page})=>{
  67 |  await page.clock.setFixedTime(new Date('2027-05-10T15:59:59Z'));await seed(page);await page.evaluate(key=>{const a=JSON.parse(localStorage.getItem(key)!);a.state.cities[0].days[0].date='2027-05-11';localStorage.setItem(key,JSON.stringify(a));window.dispatchEvent(new StorageEvent('storage',{key,newValue:JSON.stringify(a)}));},key);
  68 |  const d=page.getByRole('dialog');await d.getByLabel('Action guidée',{exact:true}).selectOption('move');await d.getByRole('button',{name:'Voir les journées de demain',exact:true}).click();const destination=d.getByLabel('Journée de destination',{exact:true});await expect(destination.locator('option')).toHaveCount(3);await expect(destination).toHaveValue('');await expect(destination).toContainText('Asia/Shanghai');
  69 |  await page.clock.setFixedTime(new Date('2027-05-10T16:00:00Z'));await d.getByRole('button',{name:'Voir les journées de demain',exact:true}).click();await expect(destination.locator('option')).toHaveCount(1);await expect(d).toContainText('Aucune journée datée ne correspond.');
  70 | });
  71 | test('account switch while waiting for lock clears session and rejects late action',async({page,context})=>{
  72 |  await context.route('https://*.supabase.co/**',r=>r.fulfill({status:401,json:{message:'fixture'}}));await seed(page);await proposeNote(page,'Never write');const other=await context.newPage();await other.goto('/');
  73 |  await other.evaluate(key=>new Promise<void>(acquired=>{void navigator.locks.request(key,()=>{acquired();return new Promise<void>(resolve=>{(window as unknown as {release:()=>void}).release=resolve;});});}),key);
  74 |  await page.getByRole('dialog').getByRole('button',{name:'Confirmer cette action',exact:true}).click();const id='00000000-0000-4000-8000-000000000078';await other.evaluate(({hint,id,key,raw})=>{localStorage.setItem(`detours-account-v1:${id}:${key}`,JSON.stringify({version:1,raw,base:null,revision:1,privateRevision:0,pending:false,operation:'fixture',role:'owner'}));localStorage.setItem(hint,JSON.stringify({version:1,id}));},{hint:ACCOUNT_HINT_KEY,id,key,raw:JSON.stringify(archive(trip))});
  75 |  await expect(page.getByRole('dialog')).toHaveCount(0);await other.evaluate(()=>(window as unknown as {release:()=>void}).release());await page.getByRole('button',{name:'Ouvrir '+trip.journey!.title,exact:true}).click();await page.getByRole('button',{name:'Assistant du carnet',exact:true}).click();await expect(page.getByRole('dialog').getByLabel('Texte à ajouter',{exact:true})).toHaveValue('');
  76 |  expect(await page.evaluate(key=>JSON.parse(localStorage.getItem(key)!).state.notes.b||'',key)).toBe('');expect(await page.evaluate(({id,key})=>JSON.parse(JSON.parse(localStorage.getItem(`detours-account-v1:${id}:${key}`)!).raw).state.notes.b||'',{id,key})).toBe('');await other.close();
  77 | });
  78 | test('revision arriving during pending lock is preserved and refreshed for a new preview',async({page,context})=>{
  79 |  await seed(page);await proposeNote(page,'Retried after conflict');const other=await context.newPage();await other.goto('/');
  80 |  await other.evaluate(key=>new Promise<void>(acquired=>{void navigator.locks.request(key,()=>{acquired();return new Promise<void>(resolve=>{(window as unknown as {release:()=>void}).release=resolve;});});}),key);
  81 |  const d=page.getByRole('dialog');await d.getByRole('button',{name:'Confirmer cette action',exact:true}).click();await other.evaluate(key=>{const a=JSON.parse(localStorage.getItem(key)!);a.state.notes.a='Written while waiting';localStorage.setItem(key,JSON.stringify(a));(window as unknown as {release:()=>void}).release();},key);
  82 |  await expect(d.getByRole('alert')).toContainText('droits ont changé');await d.getByRole('button',{name:'Annuler',exact:true}).click();await proposeNote(page,'Retried after conflict');await d.getByRole('button',{name:'Confirmer cette action',exact:true}).click();await expect(d.locator('.assistant-preview')).toHaveCount(0);const saved=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)!).state,key);expect(saved.notes.a).toBe('Written while waiting');expect(saved.notes.b).toBe('Retried after conflict');await other.close();
  83 | });
  84 | 
```