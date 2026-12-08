# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: journey.spec.ts >> naviguer entre villes et journées puis rechercher un lieu chinois
- Location: tests\e2e\journey.spec.ts:12:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.getAttribute: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('article').filter({ has: getByRole('heading', { name: 'Jardin de l’Humble Administrateur', exact: true }) }).getByRole('link', { name: 'Ouvrir dans Amap' })

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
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
        - button "Mon planning" [ref=e25] [cursor=pointer]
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
            - button "01 Shenzhen 3 jours · 2 nuits" [ref=e203] [cursor=pointer]:
              - generic [ref=e204]: "01"
              - generic [ref=e205]:
                - strong [ref=e206]: Shenzhen
                - generic [ref=e207]: 3 jours · 2 nuits
            - button "02 Guangzhou 3 jours · 2 nuits" [ref=e208] [cursor=pointer]:
              - generic [ref=e209]: "02"
              - generic [ref=e210]:
                - strong [ref=e211]: Guangzhou
                - generic [ref=e212]: 3 jours · 2 nuits
            - button "03 Yangshuo 3 jours · 2 nuits" [ref=e213] [cursor=pointer]:
              - generic [ref=e214]: "03"
              - generic [ref=e215]:
                - strong [ref=e216]: Yangshuo
                - generic [ref=e217]: 3 jours · 2 nuits
            - button "04 Chongqing & Wulong 4 jours · 3 nuits" [ref=e218] [cursor=pointer]:
              - generic [ref=e219]: "04"
              - generic [ref=e220]:
                - strong [ref=e221]: Chongqing & Wulong
                - generic [ref=e222]: 4 jours · 3 nuits
            - button "05 Chengdu 3 jours · 2 nuits" [ref=e223] [cursor=pointer]:
              - generic [ref=e224]: "05"
              - generic [ref=e225]:
                - strong [ref=e226]: Chengdu
                - generic [ref=e227]: 3 jours · 2 nuits
            - button "06 Shanghai À compléter" [ref=e228] [cursor=pointer]:
              - generic [ref=e229]: "06"
              - generic [ref=e230]:
                - strong [ref=e231]: Shanghai
                - generic [ref=e232]: À compléter
            - button "07 Suzhou 1 jour · excursion" [pressed] [ref=e233] [cursor=pointer]:
              - generic [ref=e234]: "07"
              - generic [ref=e235]:
                - strong [ref=e236]: Suzhou
                - generic [ref=e237]: 1 jour · excursion
            - button "Ajouter une ville" [ref=e239] [cursor=pointer]
        - generic [ref=e241]:
          - generic [ref=e242]:
            - generic [ref=e243]:
              - generic [ref=e244]: ÉTAPE 07
              - heading "Suzhou 苏州 Modifier Suzhou" [level=2] [ref=e246]:
                - text: Suzhou
                - generic [ref=e247]: 苏州
                - button "Modifier Suzhou" [ref=e248] [cursor=pointer]
              - paragraph [ref=e252]: Une excursion entre jardins, canaux et skyline
            - generic [ref=e253]: 0 / 9 étapes vécues
          - generic [ref=e257]:
            - generic [ref=e258]:
              - generic "Choisir une journée" [ref=e259]:
                - button "Jour 1" [pressed] [ref=e260] [cursor=pointer]
                - button "Ajouter un jour" [ref=e263] [cursor=pointer]
              - generic [ref=e266]:
                - generic [ref=e267]:
                  - generic [ref=e268]:
                    - paragraph [ref=e269]:
                      - text: JOUR 01
                      - generic [ref=e270]: · 9 étapes
                    - heading "Jardins, vieille ville et lac Jinji" [level=3] [ref=e271]
                  - generic [ref=e272]:
                    - button "Modifier le titre de la journée" [ref=e273] [cursor=pointer]
                    - button "Supprimer cette journée" [ref=e277] [cursor=pointer]
                - group [ref=e281]:
                  - generic "Préparer cette journée Plan initial" [ref=e282] [cursor=pointer]:
                    - text: Préparer cette journée
                    - generic [ref=e283]: Plan initial
                - group [ref=e284]:
                  - generic "Souvenir personnel" [ref=e285] [cursor=pointer]
                - generic [ref=e286]:
                  - article [ref=e287]:
                    - 'button "Marquer comme visité : Suzhou Station" [ref=e289] [cursor=pointer]': "1"
                    - generic [ref=e291]:
                      - generic [ref=e292]: Transport
                      - heading "Suzhou Station" [level=4] [ref=e301]
                      - paragraph [ref=e302]:
                        - text: 苏州站
                        - button "Copier 苏州站" [ref=e303] [cursor=pointer]
                      - paragraph [ref=e307]: Début de l’excursion à la gare de Suzhou.
                      - button "Compléter ce lieu" [ref=e309] [cursor=pointer]
                      - generic [ref=e310]:
                        - group [ref=e311]:
                          - generic "Actions pour 苏州站" [ref=e312] [cursor=pointer]: 苏州站
                        - button "Copier l’adresse" [ref=e319] [cursor=pointer]
                        - status [ref=e323]
                      - generic [ref=e325]:
                        - button "Monter Suzhou Station" [disabled] [ref=e326]
                        - button "Descendre Suzhou Station" [ref=e329] [cursor=pointer]
                        - button "Modifier Suzhou Station" [ref=e332] [cursor=pointer]
                        - button "Supprimer Suzhou Station" [ref=e336] [cursor=pointer]
                  - article [ref=e340]:
                    - 'button "Marquer comme visité : Tiger Hill" [ref=e342] [cursor=pointer]': "2"
                    - generic [ref=e344]:
                      - generic [ref=e345]: Visite
                      - heading "Tiger Hill" [level=4] [ref=e350]
                      - paragraph [ref=e351]:
                        - text: 虎丘
                        - button "Copier 虎丘" [ref=e352] [cursor=pointer]
                      - paragraph [ref=e356]: Première visite de la journée à la colline du Tigre.
                      - button "Compléter ce lieu" [ref=e358] [cursor=pointer]
                      - generic [ref=e359]:
                        - group [ref=e360]:
                          - generic "Actions pour 虎丘" [ref=e361] [cursor=pointer]: 虎丘
                        - button "Copier l’adresse" [ref=e368] [cursor=pointer]
                        - status [ref=e372]
                      - generic [ref=e374]:
                        - button "Monter Tiger Hill" [ref=e375] [cursor=pointer]
                        - button "Descendre Tiger Hill" [ref=e378] [cursor=pointer]
                        - button "Modifier Tiger Hill" [ref=e381] [cursor=pointer]
                        - button "Supprimer Tiger Hill" [ref=e385] [cursor=pointer]
                  - article [ref=e389]:
                    - 'button "Marquer comme visité : Shantang Street" [ref=e391] [cursor=pointer]': "3"
                    - generic [ref=e393]:
                      - generic [ref=e394]: Balade
                      - heading "Shantang Street" [level=4] [ref=e399]
                      - paragraph [ref=e400]:
                        - text: 山塘街
                        - button "Copier 山塘街" [ref=e401] [cursor=pointer]
                      - paragraph [ref=e405]: Promenade dans le quartier historique et le long du canal.
                      - button "Compléter ce lieu" [ref=e407] [cursor=pointer]
                      - generic [ref=e408]:
                        - group [ref=e409]:
                          - generic "Actions pour 山塘街" [ref=e410] [cursor=pointer]: 山塘街
                        - button "Copier l’adresse" [ref=e417] [cursor=pointer]
                        - status [ref=e421]
                      - generic [ref=e423]:
                        - button "Monter Shantang Street" [ref=e424] [cursor=pointer]
                        - button "Descendre Shantang Street" [ref=e427] [cursor=pointer]
                        - button "Modifier Shantang Street" [ref=e430] [cursor=pointer]
                        - button "Supprimer Shantang Street" [ref=e434] [cursor=pointer]
                  - article [ref=e438]:
                    - 'button "Marquer comme visité : Pagode Beisi" [ref=e440] [cursor=pointer]': "4"
                    - generic [ref=e442]:
                      - generic [ref=e443]: Visite
                      - heading "Pagode Beisi" [level=4] [ref=e448]
                      - paragraph [ref=e449]:
                        - text: 北寺塔
                        - button "Copier 北寺塔" [ref=e450] [cursor=pointer]
                      - paragraph [ref=e454]: Poursuivre vers la pagode du temple du Nord.
                      - button "Compléter ce lieu" [ref=e456] [cursor=pointer]
                      - generic [ref=e457]:
                        - group [ref=e458]:
                          - generic "Actions pour 北寺塔" [ref=e459] [cursor=pointer]: 北寺塔
                        - button "Copier l’adresse" [ref=e466] [cursor=pointer]
                        - status [ref=e470]
                      - generic [ref=e472]:
                        - button "Monter Pagode Beisi" [ref=e473] [cursor=pointer]
                        - button "Descendre Pagode Beisi" [ref=e476] [cursor=pointer]
                        - button "Modifier Pagode Beisi" [ref=e479] [cursor=pointer]
                        - button "Supprimer Pagode Beisi" [ref=e483] [cursor=pointer]
                  - article [ref=e487]:
                    - 'button "Marquer comme visité : Jardin de l’Humble Administrateur" [ref=e489] [cursor=pointer]': "5"
                    - generic [ref=e491]:
                      - generic [ref=e492]: Visite
                      - heading "Jardin de l’Humble Administrateur" [level=4] [ref=e497]
                      - paragraph [ref=e498]:
                        - text: 拙政园
                        - button "Copier 拙政园" [ref=e499] [cursor=pointer]
                      - paragraph [ref=e503]: Découvrir l’un des grands jardins classiques de Suzhou.
                      - button "Compléter ce lieu" [ref=e505] [cursor=pointer]
                      - generic [ref=e506]:
                        - group [ref=e507]:
                          - generic "Actions pour 拙政园" [ref=e508] [cursor=pointer]: 拙政园
                        - button "Copier l’adresse" [ref=e515] [cursor=pointer]
                        - status [ref=e519]
                      - generic [ref=e521]:
                        - button "Monter Jardin de l’Humble Administrateur" [ref=e522] [cursor=pointer]
                        - button "Descendre Jardin de l’Humble Administrateur" [ref=e525] [cursor=pointer]
                        - button "Modifier Jardin de l’Humble Administrateur" [ref=e528] [cursor=pointer]
                        - button "Supprimer Jardin de l’Humble Administrateur" [ref=e532] [cursor=pointer]
                  - article [ref=e536]:
                    - 'button "Marquer comme visité : Pingjiang Road" [ref=e538] [cursor=pointer]': "6"
                    - generic [ref=e540]:
                      - generic [ref=e541]: Balade
                      - heading "Pingjiang Road" [level=4] [ref=e546]
                      - paragraph [ref=e547]:
                        - text: 平江路
                        - button "Copier 平江路" [ref=e548] [cursor=pointer]
                      - paragraph [ref=e552]: Marcher le long des canaux de Pingjiang Road.
                      - button "Compléter ce lieu" [ref=e554] [cursor=pointer]
                      - generic [ref=e555]:
                        - group [ref=e556]:
                          - generic "Actions pour 平江路" [ref=e557] [cursor=pointer]: 平江路
                        - button "Copier l’adresse" [ref=e564] [cursor=pointer]
                        - status [ref=e568]
                      - generic [ref=e570]:
                        - button "Monter Pingjiang Road" [ref=e571] [cursor=pointer]
                        - button "Descendre Pingjiang Road" [ref=e574] [cursor=pointer]
                        - button "Modifier Pingjiang Road" [ref=e577] [cursor=pointer]
                        - button "Supprimer Pingjiang Road" [ref=e581] [cursor=pointer]
                  - article [ref=e585]:
                    - 'button "Marquer comme visité : Jinji Yi 09 · lac Jinji" [ref=e587] [cursor=pointer]': "7"
                    - generic [ref=e589]:
                      - generic [ref=e590]: Visite
                      - heading "Jinji Yi 09 · lac Jinji" [level=4] [ref=e595]
                      - paragraph [ref=e596]: Point de vue sur la skyline au lac Jinji, selon le planning. Confirmer le lieu exact avant le déplacement.
                      - button "Compléter ce lieu" [ref=e598] [cursor=pointer]
                      - generic [ref=e599]:
                        - group [ref=e600]:
                          - generic "Actions pour Jinji Yi 09 · lac Jinji" [ref=e601] [cursor=pointer]: Jinji Yi 09 · lac Jinji
                        - button "Copier l’adresse" [ref=e608] [cursor=pointer]
                        - status [ref=e612]
                      - generic [ref=e614]:
                        - button "Monter Jinji Yi 09 · lac Jinji" [ref=e615] [cursor=pointer]
                        - button "Descendre Jinji Yi 09 · lac Jinji" [ref=e618] [cursor=pointer]
                        - button "Modifier Jinji Yi 09 · lac Jinji" [ref=e621] [cursor=pointer]
                        - button "Supprimer Jinji Yi 09 · lac Jinji" [ref=e625] [cursor=pointer]
                  - article [ref=e629]:
                    - 'button "Marquer comme visité : Gate of the Orient" [ref=e631] [cursor=pointer]': "8"
                    - generic [ref=e633]:
                      - generic [ref=e634]: Visite
                      - heading "Gate of the Orient" [level=4] [ref=e639]
                      - paragraph [ref=e640]:
                        - text: 东方之门
                        - button "Copier 东方之门" [ref=e641] [cursor=pointer]
                      - paragraph [ref=e645]: Dernière étape près de l’emblématique porte de l’Orient.
                      - button "Compléter ce lieu" [ref=e647] [cursor=pointer]
                      - generic [ref=e648]:
                        - group [ref=e649]:
                          - generic "Actions pour 东方之门" [ref=e650] [cursor=pointer]: 东方之门
                        - button "Copier l’adresse" [ref=e657] [cursor=pointer]
                        - status [ref=e661]
                      - generic [ref=e663]:
                        - button "Monter Gate of the Orient" [ref=e664] [cursor=pointer]
                        - button "Descendre Gate of the Orient" [ref=e667] [cursor=pointer]
                        - button "Modifier Gate of the Orient" [ref=e670] [cursor=pointer]
                        - button "Supprimer Gate of the Orient" [ref=e674] [cursor=pointer]
                  - article [ref=e678]:
                    - 'button "Marquer comme visité : Retour en gare" [ref=e680] [cursor=pointer]': "9"
                    - generic [ref=e682]:
                      - generic [ref=e683]: Transport
                      - heading "Retour en gare" [level=4] [ref=e692]
                      - paragraph [ref=e693]: Rejoindre la gare pour le retour. Gare et train à confirmer.
                      - button "Compléter ce lieu" [ref=e695] [cursor=pointer]
                      - button "Adresse à compléter" [ref=e696] [cursor=pointer]
                      - generic [ref=e698]:
                        - button "Monter Retour en gare" [ref=e699] [cursor=pointer]
                        - button "Descendre Retour en gare" [disabled] [ref=e702]
                        - button "Modifier Retour en gare" [ref=e705] [cursor=pointer]
                        - button "Supprimer Retour en gare" [ref=e709] [cursor=pointer]
                - button "Ajouter une étape à cette journée" [ref=e713] [cursor=pointer]
                - generic [ref=e715]:
                  - generic [ref=e716]: Pas d’horaires imposés. Profite à ton rythme.
                  - generic [ref=e717]:
                    - button "Jour précédent" [disabled] [ref=e718]
                    - button "Jour suivant" [disabled] [ref=e721]
            - complementary [ref=e724]:
              - generic [ref=e725]:
                - generic [ref=e726]:
                  - heading "Les repères du jour" [level=3] [ref=e727]
                  - button "Agrandir" [ref=e731] [cursor=pointer]
                - region "Carte des étapes à Suzhou" [ref=e736]:
                  - generic [ref=e738]:
                    - generic:
                      - generic:
                        - button "1" [ref=e739] [cursor=pointer]
                        - button "2" [ref=e741] [cursor=pointer]
                        - button "4" [ref=e743] [cursor=pointer]
                        - button "5" [ref=e745] [cursor=pointer]
                        - button "8" [ref=e747] [cursor=pointer]
                      - generic [ref=e749]:
                        - generic [ref=e752]:
                          - strong [ref=e753]: Jardin de l’Humble Administrateur
                          - generic [ref=e754]: 拙政园
                          - link "Ouvrir la carte ↗" [ref=e755] [cursor=pointer]:
                            - /url: https://www.google.com/maps/search/?api=1&query=%E6%8B%99%E6%94%BF%E5%9B%AD+%E8%8B%8F%E5%B7%9E
                        - button "Close popup" [ref=e757] [cursor=pointer]: ×
                    - generic:
                      - generic:
                        - generic [ref=e758]:
                          - button "Zoomer sur la carte" [ref=e759] [cursor=pointer]: +
                          - button "Dézoomer sur la carte" [ref=e760] [cursor=pointer]: −
                        - generic [ref=e761]:
                          - link "Leaflet" [ref=e762] [cursor=pointer]:
                            - /url: https://leafletjs.com
                          - text: "| ©"
                          - link "OpenStreetMap" [ref=e767] [cursor=pointer]:
                            - /url: https://www.openstreetmap.org/copyright
                          - text: ","
                          - link "Natural Earth" [ref=e768] [cursor=pointer]:
                            - /url: https://www.naturalearthdata.com/
                          - text: · domaine public
                  - generic [ref=e769]:
                    - generic [ref=e771]: Repères indicatifs · itinéraires par liens externes
                    - generic [ref=e772]: 5 / 9 étapes repérées · autres adresses dans le planning
                  - status [ref=e773]:
                    - paragraph [ref=e774]: Fond détaillé indisponible · repères indicatifs, sans rues.
                    - generic [ref=e775]:
                      - link "Suzhou Station ↗" [ref=e776] [cursor=pointer]:
                        - /url: https://www.google.com/maps/search/?api=1&query=%E8%8B%8F%E5%B7%9E%E7%AB%99+%E8%8B%8F%E5%B7%9E
                      - link "Tiger Hill ↗" [ref=e777] [cursor=pointer]:
                        - /url: https://www.google.com/maps/search/?api=1&query=%E8%99%8E%E4%B8%98+%E8%8B%8F%E5%B7%9E
                      - link "Shantang Street ↗" [ref=e778] [cursor=pointer]:
                        - /url: https://www.google.com/maps/search/?api=1&query=%E5%B1%B1%E5%A1%98%E8%A1%97+%E8%8B%8F%E5%B7%9E
                      - link "Pagode Beisi ↗" [ref=e779] [cursor=pointer]:
                        - /url: https://www.google.com/maps/search/?api=1&query=%E5%8C%97%E5%AF%BA%E5%A1%94+%E8%8B%8F%E5%B7%9E
                      - link "Carte de Suzhou ↗" [ref=e780] [cursor=pointer]:
                        - /url: https://www.google.com/maps/search/?api=1&query=%E8%8B%8F%E5%B7%9E
              - generic [ref=e781]:
                - heading "Le petit pense-bête" [level=3] [ref=e786]
                - paragraph [ref=e787]: Excursion d’une journée, placée après Shanghai dans le document. Date et trajets aller-retour à préciser.
                - paragraph [ref=e788]: « Jinji Yi 09 » est le nom fourni pour le point de vue au lac Jinji ; confirmer le lieu exact sur Amap.
                - generic [ref=e789]: Ma note pour Suzhou
                - textbox "Ma note pour Suzhou" [ref=e790]:
                  - /placeholder: Une idée, une adresse, un rappel…
                - generic [ref=e791]: Note personnelle · sauvegarde locale
              - generic [ref=e794]:
                - heading "Et s’il reste un peu de temps ?" [level=3] [ref=e798]
                - paragraph [ref=e799]: 21 idées de restaurants, balades et jolis détours t’attendent à Suzhou.
                - button "Explorer les bonus" [ref=e800] [cursor=pointer]
        - generic [ref=e803]:
          - generic [ref=e804]: Le monde, au gré des envies.
          - generic [ref=e806]: Ton voyage évolue. Ton carnet aussi.
  - button "Ouvrir les raccourcis de la mascotte" [ref=e809]
```

# Test source

```ts
  1   | import { test, expect, type Page } from './fixtures';
  2   | import { readFile } from 'node:fs/promises';
  3   | 
  4   | const notebook = (page: Page) => page.getByRole('button', { name: 'Mon carnet pratique', exact: true }).click();
  5   | const planning = (page: Page) => page.getByRole('button', { name: 'Mon planning', exact: true }).click();
  6   | 
  7   | test.beforeEach(async ({ page }) => {
  8   |   await page.goto('/');
  9   |   await expect(page.getByRole('heading', { name: 'Un grand voyage, de beaux détours.' })).toBeVisible();
  10  | });
  11  | 
  12  | test('naviguer entre villes et journées puis rechercher un lieu chinois', async ({ page }) => {
  13  |   await page.getByRole('button', { name: 'Jour 2', exact: true }).click();
  14  |   await expect(page.getByRole('heading', { name: 'Musée et panorama', exact: true })).toBeVisible();
  15  |   await expect(page.getByRole('heading', { name: 'Shenzhen Natural History Museum', exact: true })).toBeVisible();
  16  |   await page.locator('.city-tabs').getByRole('button', { name: /Guangzhou/ }).click();
  17  |   await expect(page.getByRole('heading', { name: 'Arrivée en soirée', exact: true })).toBeVisible();
  18  |   await page.getByRole('button', { name: 'Jour 2', exact: true }).click();
  19  |   await expect(page.getByRole('heading', { name: 'Visites et Canton Tower', exact: true })).toBeVisible();
  20  |   await page.getByRole('textbox', { name: 'Rechercher dans le carnet' }).fill('拙政园');
  21  |   await page.getByRole('button', { name: /Jardin de l’Humble Administrateur.*Suzhou/ }).click();
  22  |   await expect(page.getByRole('heading', { name: 'Jardins, vieille ville et lac Jinji', exact: true })).toBeVisible();
  23  |   const place = page.locator('article').filter({ has: page.getByRole('heading', { name: 'Jardin de l’Humble Administrateur', exact: true }) });
  24  |   await expect(place).toHaveClass(/highlighted/);
> 25  |   const destination = await place.getByRole('link', { name: 'Ouvrir dans Amap' }).getAttribute('href');
      |                                                                                   ^ Error: locator.getAttribute: Test timeout of 30000ms exceeded.
  26  |   expect(new URL(destination!).hostname).toBe('uri.amap.com');
  27  |   expect(new URL(destination!).searchParams.get('keyword')).toContain('拙政园');
  28  | });
  29  | 
  30  | test('modifier une étape, la marquer visitée et retrouver les changements après rechargement', async ({ page }) => {
  31  |   await page.getByRole('button', { name: 'Modifier Arrivée à Shenzhen', exact: true }).click();
  32  |   const dialog = page.getByRole('dialog');
  33  |   await dialog.getByRole('textbox', { name: 'Lieu ou activité', exact: true }).fill('Arrivée à Shenzhen à 16 h');
  34  |   await dialog.getByRole('textbox', { name: 'Détails et informations', exact: true }).fill('Prendre le métro avec les bagages.');
  35  |   await dialog.getByRole('button', { name: 'Enregistrer l’étape', exact: true }).click();
  36  |   await page.getByRole('button', { name: 'Marquer comme visité : Arrivée à Shenzhen à 16 h', exact: true }).click();
  37  |   await page.reload();
  38  |   await expect(page.getByRole('heading', { name: 'Arrivée à Shenzhen à 16 h', exact: true })).toBeVisible();
  39  |   await expect(page.getByText('Prendre le métro avec les bagages.', { exact: true })).toBeVisible();
  40  |   await expect(page.getByRole('button', { name: 'Marquer à faire : Arrivée à Shenzhen à 16 h', exact: true })).toHaveAttribute('aria-pressed', 'true');
  41  | });
  42  | 
  43  | test('ajouter une ville, une journée et une étape avec son repère', async ({ page }) => {
  44  |   await page.locator('main').getByRole('button', { name: 'Ajouter une ville', exact: true }).click();
  45  |   let dialog = page.getByRole('dialog');
  46  |   await dialog.getByRole('textbox', { name: 'Ville, région ou lieu de séjour', exact: true }).fill('Pékin');
  47  |   await dialog.getByRole('textbox', { name: 'Nom local (facultatif)', exact: true }).fill('北京');
  48  |   await dialog.getByRole('spinbutton', { name: 'Latitude', exact: true }).fill('39.9042');
  49  |   await dialog.getByRole('spinbutton', { name: 'Longitude', exact: true }).fill('116.4074');
  50  |   await dialog.getByRole('button', { name: 'Enregistrer la ville', exact: true }).click();
  51  |   await page.getByRole('button', { name: 'Créer ma première journée', exact: true }).click();
  52  |   dialog = page.getByRole('dialog');
  53  |   await dialog.getByRole('textbox', { name: 'Le thème de cette journée', exact: true }).fill('Palais et jardins');
  54  |   await dialog.getByRole('button', { name: 'Enregistrer la journée', exact: true }).click();
  55  |   await page.getByRole('button', { name: 'Ajouter une étape à cette journée', exact: true }).click();
  56  |   dialog = page.getByRole('dialog');
  57  |   await dialog.getByRole('textbox', { name: 'Lieu ou activité', exact: true }).fill('Cité interdite');
  58  |   await dialog.getByRole('textbox', { name: 'Nom local (facultatif)', exact: true }).fill('故宫博物院');
  59  |   await dialog.getByRole('checkbox', { name: 'À réserver', exact: true }).check();
  60  |   await dialog.getByText('Placer un repère sur la carte (facultatif)', { exact: true }).click();
  61  |   await dialog.getByRole('spinbutton', { name: 'Latitude', exact: true }).fill('39.9163');
  62  |   await dialog.getByRole('spinbutton', { name: 'Longitude', exact: true }).fill('116.3972');
  63  |   await dialog.getByRole('button', { name: 'Enregistrer l’étape', exact: true }).click();
  64  |   await expect(page.getByRole('heading', { name: 'Cité interdite', exact: true })).toBeVisible();
  65  |   await expect(page.locator('.leaflet-marker-icon[title="1. Cité interdite"]')).toBeVisible();
  66  |   await page.reload();
  67  |   await page.locator('.city-tabs').getByRole('button', { name: /Pékin/ }).click();
  68  |   await expect(page.getByRole('heading', { name: 'Palais et jardins', exact: true })).toBeVisible();
  69  |   await expect(page.getByRole('heading', { name: 'Cité interdite', exact: true })).toBeVisible();
  70  | });
  71  | 
  72  | test('garder un bonus favori puis l’ajouter au bon jour', async ({ page }) => {
  73  |   await page.locator('.city-tabs').getByRole('button', { name: /Chengdu/ }).click();
  74  |   await page.getByRole('button', { name: /Mes envies & bonus/ }).click();
  75  |   await page.getByRole('button', { name: 'Ajouter aux favoris : Yue Bai Wei · U Fun', exact: true }).click();
  76  |   await page.getByRole('button', { name: 'Mes favoris', exact: true }).click();
  77  |   await expect(page.locator('.bonus-card')).toHaveCount(1);
  78  |   await page.getByRole('button', { name: 'Yue Bai Wei · U Fun', exact: true }).click();
  79  |   const dialog = page.getByRole('dialog');
  80  |   await dialog.getByRole('combobox', { name: 'Journée pour ce bonus', exact: true }).selectOption('chengdu-2');
  81  |   await dialog.getByRole('button', { name: 'Ajouter', exact: true }).click();
  82  |   await planning(page);
  83  |   await expect(page.getByRole('heading', { name: 'Pandas, Wuhou et soirée au bord de l’eau', exact: true })).toBeVisible();
  84  |   await expect(page.getByRole('heading', { name: 'Yue Bai Wei · U Fun', exact: true })).toBeVisible();
  85  |   await page.reload();
  86  |   await page.locator('.city-tabs').getByRole('button', { name: /Chengdu/ }).click();
  87  |   await page.getByRole('button', { name: /Mes envies & bonus/ }).click();
  88  |   await expect(page.getByRole('button', { name: 'Retirer des favoris : Yue Bai Wei · U Fun', exact: true })).toHaveAttribute('aria-pressed', 'true');
  89  | });
  90  | 
  91  | test('enregistrer réservations, date et notes personnelles', async ({ page }) => {
  92  |   await notebook(page);
  93  |   await page.getByRole('checkbox', { name: /Shenzhen Natural History Museum/ }).check();
  94  |   await page.getByLabel(/Date de départ/).fill('2027-05-02');
  95  |   await page.getByRole('textbox', { name: 'Notes personnelles', exact: true }).fill('Prévoir une batterie externe et vérifier les gares.');
  96  |   await page.reload();
  97  |   await notebook(page);
  98  |   await expect(page.getByRole('checkbox', { name: /Shenzhen Natural History Museum/ })).toBeChecked();
  99  |   await expect(page.getByLabel(/Date de départ/)).toHaveValue('2027-05-02');
  100 |   await expect(page.getByRole('textbox', { name: 'Notes personnelles', exact: true })).toHaveValue('Prévoir une batterie externe et vérifier les gares.');
  101 |   await planning(page);
  102 |   await page.getByRole('button', { name: 'Jour 2', exact: true }).click();
  103 |   await expect(page.locator('#step-sz-2-museum').getByText('Réservé', { exact: true })).toBeVisible();
  104 | });
  105 | 
  106 | test('exporter puis importer une copie indépendante sans remplacer le carnet courant', async ({ page }) => {
  107 |   await notebook(page);
  108 |   await page.getByRole('textbox', { name: 'Notes personnelles', exact: true }).fill('Copie à conserver');
  109 |   const downloaded = page.waitForEvent('download');
  110 |   await page.getByRole('button', { name: 'Exporter ma sauvegarde', exact: true }).click();
  111 |   const file = await downloaded;
  112 |   expect(file.suggestedFilename()).toBe('a-l-est-china-legacy.json');
  113 |   const path = (await file.path())!;
  114 |   const backup = JSON.parse(await readFile(path, 'utf8'));
  115 |   expect(backup.scope).toBe('trip');expect(backup.version).toBe(2);
  116 |   expect(backup.state.notes.general).toBe('Copie à conserver');expect(backup.state.cities).toHaveLength(7);
  117 |   await page.getByRole('textbox', { name: 'Notes personnelles', exact: true }).fill('Modification conservée dans l’original');
  118 |   await page.getByLabel('Choisir une sauvegarde JSON').setInputFiles(path);
  119 |   await expect.poll(() => page.evaluate(() => sessionStorage.getItem('a-l-est-open-trip-v2'))).not.toBe('china-legacy');
  120 |   await notebook(page);
  121 |   await expect(page.getByRole('textbox', {name:'Notes personnelles',exact:true})).toHaveValue('Copie à conserver');
  122 |   expect(await page.evaluate(() => JSON.parse(localStorage.getItem('a-l-est-trip-v2:china-legacy')!).state.notes.general)).toBe('Modification conservée dans l’original');
  123 |   await page.getByLabel('Choisir une sauvegarde JSON').setInputFiles({name:'invalid.json',mimeType:'application/json',buffer:Buffer.from('{"version":999}')});
  124 |   await page.getByRole('button',{name:'Mes voyages',exact:true}).click();
  125 |   await expect(page.getByRole('alert')).toContainText('Format inconnu');
```