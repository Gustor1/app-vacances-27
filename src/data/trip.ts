import type { City } from '../types'

// Carnet d’exemple entièrement fictif, fourni pour découvrir l’application.
// Les lieux sont publics et connus ; l’itinéraire, les notes et les choix ne
// proviennent du voyage de personne. Les coordonnées sont des repères WGS84
// indicatifs, pas des points d’entrée ou de navigation.
const amap = (query: string) => `https://uri.amap.com/search?keyword=${encodeURIComponent(query)}&callnative=1`

export const initialCities: City[] = [
  {
    id: 'beijing', name: 'Pékin', chineseName: '北京', subtitle: 'Palais impériaux et ruelles anciennes',
    color: '#648e76', coordinates: [39.9042, 116.4074], nights: 3,
    image: '/china-landscape.svg',
    notes: [
      'Exemple fictif : dates, hôtel et réservations à compléter.',
      'À réserver : entrée de la Cité interdite et train pour Xi’an.',
      'Si la Cité interdite prend plus de temps que prévu, garder les hutongs pour le lendemain.',
    ],
    days: [
      { id: 'beijing-1', title: 'Arrivée', steps: [
        { id: 'bj-1-arrival', title: 'Arrivée à Pékin', description: 'Rejoindre Pékin ; horaire et point d’arrivée à compléter.', category: 'transport' },
        { id: 'bj-1-hotel', title: 'Installation à Dongcheng', chineseName: '东城区', description: 'Rejoindre l’hôtel dans le quartier de Dongcheng. Établissement à préciser.', category: 'hotel', amapUrl: amap('北京 东城区') },
        { id: 'bj-1-dinner', title: 'Dîner dans le quartier', description: 'Première soirée et dîner près de l’hôtel.', category: 'food', period: 'Soir' },
      ] },
      { id: 'beijing-2', title: 'Cité interdite et Jingshan', steps: [
        { id: 'bj-2-palace', title: 'Cité interdite', chineseName: '故宫博物院', description: 'Visite du palais. Billet nominatif à réserver à l’avance ; passeport demandé à l’entrée.', category: 'visit', booking: true, coordinates: [39.916, 116.397], amapUrl: amap('故宫博物院') },
        { id: 'bj-2-lunch', title: 'Déjeuner', description: 'Pause déjeuner après la visite.', category: 'food' },
        { id: 'bj-2-jingshan', title: 'Parc Jingshan', chineseName: '景山公园', description: 'Monter au pavillon pour la vue sur les toits du palais.', category: 'walk', period: 'Fin d’après-midi', coordinates: [39.925, 116.397], amapUrl: amap('北京 景山公园') },
        { id: 'bj-2-hutong', title: 'Hutongs de Shichahai', chineseName: '什刹海', description: 'Promenade facultative autour des lacs si l’énergie le permet.', category: 'walk', optional: true, amapUrl: amap('北京 什刹海') },
      ] },
      { id: 'beijing-3', title: 'Temple du Ciel et départ', steps: [
        { id: 'bj-3-temple', title: 'Temple du Ciel', chineseName: '天坛公园', description: 'Arriver tôt pour voir le parc s’animer.', category: 'visit', period: 'Matinée', coordinates: [39.882, 116.406], amapUrl: amap('北京 天坛公园') },
        { id: 'bj-3-market', title: 'Marché de Panjiayuan', chineseName: '潘家园旧货市场', description: 'Étape facultative pour flâner entre les stands.', category: 'shopping', optional: true, amapUrl: amap('北京 潘家园旧货市场') },
        { id: 'bj-3-station', title: 'Gare de Pékin Ouest', chineseName: '北京西站', description: 'Rejoindre la gare avec une marge adaptée au départ du train.', category: 'transport', coordinates: [39.894, 116.322], amapUrl: amap('北京西站') },
        { id: 'bj-3-train', title: 'Train pour Xi’an', description: 'Trajet Pékin → Xi’an. Train, horaire et gare d’arrivée à préciser.', category: 'transport', booking: true },
      ] },
    ],
  },
  {
    id: 'xian', name: 'Xi’an', chineseName: '西安', subtitle: 'Remparts, saveurs et guerriers de terre cuite',
    color: '#b58c51', coordinates: [34.3416, 108.9398], nights: 2,
    image: '/china-landscape.svg',
    notes: ['Exemple fictif : dates et hôtel à compléter.', 'Prévoir une demi-journée pour l’armée de terre cuite.'],
    days: [
      { id: 'xian-1', title: 'Remparts et quartier musulman', steps: [
        { id: 'xa-1-hotel', title: 'Installation à l’hôtel', description: 'Arrivée à Xi’an et dépôt des bagages.', category: 'hotel' },
        { id: 'xa-1-walls', title: 'Remparts à vélo', chineseName: '西安城墙', description: 'Faire le tour des remparts à vélo, compter environ deux heures.', category: 'visit', coordinates: [34.26, 108.94], amapUrl: amap('西安城墙 南门') },
        { id: 'xa-1-muslim', title: 'Quartier musulman', chineseName: '回民街', description: 'Dîner de rue dans les allées animées.', category: 'food', period: 'Soir', coordinates: [34.264, 108.94], amapUrl: amap('西安 回民街') },
      ] },
      { id: 'xian-2', title: 'Lintong et la grande pagode', steps: [
        { id: 'xa-2-bus', title: 'Bus pour Lintong', description: 'Rejoindre le site en bus ou en métro, horaires à vérifier.', category: 'transport' },
        { id: 'xa-2-army', title: 'Armée de terre cuite', chineseName: '秦始皇帝陵博物院', description: 'Visite des fosses. Billet à réserver ; prévoir une demi-journée.', category: 'visit', booking: true, period: 'Matinée · une demi-journée', coordinates: [34.385, 109.278], amapUrl: amap('秦始皇帝陵博物院') },
        { id: 'xa-2-pagoda', title: 'Grande pagode de l’oie sauvage', chineseName: '大雁塔', description: 'Fin de journée sur l’esplanade et ses fontaines.', category: 'visit', period: 'Coucher du soleil', coordinates: [34.219, 108.964], amapUrl: amap('西安 大雁塔') },
      ] },
    ],
  },
  {
    id: 'hangzhou', name: 'Hangzhou', chineseName: '杭州', subtitle: 'La suite du voyage reste à imaginer',
    color: '#69849a', coordinates: [30.2741, 120.1551],
    image: '/china-landscape.svg',
    notes: ['Exemple fictif : arrivée prévue depuis Xi’an en avion.', 'Planning, durée du séjour, hôtel et dates à compléter.', 'Une excursion à Wuzhen figure déjà dans le carnet.'], days: [],
  },
  {
    id: 'wuzhen', name: 'Wuzhen', chineseName: '乌镇', subtitle: 'Une excursion entre canaux et maisons de bois',
    color: '#788e7a', coordinates: [30.7457, 120.4876],
    image: '/china-landscape.svg',
    notes: ['Exemple fictif : excursion d’une journée depuis Hangzhou. Date et trajets aller-retour à préciser.'],
    days: [
      { id: 'wuzhen-1', title: 'Canaux et ruelles', steps: [
        { id: 'wz-1-bus', title: 'Bus pour Wuzhen', description: 'Départ de Hangzhou. Gare routière et horaire à confirmer.', category: 'transport' },
        { id: 'wz-1-east', title: 'Dongzha', chineseName: '乌镇东栅', description: 'Promenade dans la partie est, plus calme le matin.', category: 'walk', coordinates: [30.744, 120.497], amapUrl: amap('乌镇东栅') },
        { id: 'wz-1-west', title: 'Xizha de nuit', chineseName: '乌镇西栅', description: 'Rester pour les canaux illuminés. Billet séparé à prévoir.', category: 'walk', booking: true, period: 'Soir', coordinates: [30.749, 120.478], amapUrl: amap('乌镇西栅') },
        { id: 'wz-1-return', title: 'Retour à Hangzhou', description: 'Dernier bus ou voiture à confirmer.', category: 'transport' },
      ] },
    ],
  },
]
